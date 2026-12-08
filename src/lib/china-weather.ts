/**
 * 중국 주요 도시의 현지 시각·날씨.
 *
 * · 시각: 중국 표준시(Asia/Shanghai, UTC+8) — 한국(UTC+9)보다 1시간 느리다.
 * · 날씨: Open-Meteo 무료 공개 API (API 키 불필요, 비상업 이용 약관).
 *   서버에서만 호출하고 30분(1800초) 캐시한다. 실패해도 페이지는 그대로 뜨고 시계만 보인다.
 */

export interface ChinaCity {
  id: string;
  name: string;
  nameZh: string;
  lat: number;
  lon: number;
}

export const CHINA_CITIES: ChinaCity[] = [
  { id: "beijing", name: "베이징", nameZh: "北京", lat: 39.9042, lon: 116.4074 },
  { id: "shanghai", name: "상하이", nameZh: "上海", lat: 31.2304, lon: 121.4737 },
  { id: "guangzhou", name: "광저우", nameZh: "广州", lat: 23.1291, lon: 113.2644 },
  { id: "shenzhen", name: "선전", nameZh: "深圳", lat: 22.5431, lon: 114.0579 },
  { id: "chengdu", name: "청두", nameZh: "成都", lat: 30.5728, lon: 104.0668 },
  { id: "hefei", name: "허페이", nameZh: "合肥", lat: 31.8206, lon: 117.2272 },
];

export interface CityWeather {
  city: ChinaCity;
  /** 섭씨 기온 (조회 실패 시 null) */
  temperature: number | null;
  feelsLike: number | null;
  humidity: number | null;
  isDay: boolean | null;
  label: string;
  icon: string;
}

export interface ChinaWeatherData {
  ok: boolean;
  cities: CityWeather[];
  /** 조회 시각(ISO). 위젯 하단 "30분마다 갱신" 안내에 쓴다. */
  fetchedAt: string;
}

/** WMO 날씨 코드 → 한국어 설명 + 아이콘 */
export function weatherInfo(code: number | null | undefined): { label: string; icon: string } {
  if (code === null || code === undefined) return { label: "정보 없음", icon: "❔" };
  if (code === 0) return { label: "맑음", icon: "☀️" };
  if (code === 1) return { label: "대체로 맑음", icon: "🌤️" };
  if (code === 2) return { label: "구름 조금", icon: "⛅" };
  if (code === 3) return { label: "흐림", icon: "☁️" };
  if (code === 45 || code === 48) return { label: "안개", icon: "🌫️" };
  if (code >= 51 && code <= 57) return { label: "이슬비", icon: "🌦️" };
  if (code >= 61 && code <= 67) return { label: "비", icon: "🌧️" };
  if (code >= 71 && code <= 77) return { label: "눈", icon: "🌨️" };
  if (code >= 80 && code <= 82) return { label: "소나기", icon: "🌦️" };
  if (code >= 85 && code <= 86) return { label: "눈 소나기", icon: "🌨️" };
  if (code >= 95) return { label: "천둥번개", icon: "⛈️" };
  return { label: "흐림", icon: "☁️" };
}

interface OpenMeteoCurrent {
  temperature_2m?: number;
  apparent_temperature?: number;
  relative_humidity_2m?: number;
  weather_code?: number;
  is_day?: number;
}

interface OpenMeteoResponse {
  current?: OpenMeteoCurrent;
}

function emptyCities(): CityWeather[] {
  return CHINA_CITIES.map((city) => ({
    city,
    temperature: null,
    feelsLike: null,
    humidity: null,
    isDay: null,
    label: "정보 없음",
    icon: "❔",
  }));
}

function buildUrl(): string {
  const lat = CHINA_CITIES.map((city) => city.lat).join(",");
  const lon = CHINA_CITIES.map((city) => city.lon).join(",");
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,is_day",
    timezone: "Asia/Shanghai",
    forecast_days: "1",
  });
  return `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
}

/**
 * 도시 6곳을 한 번의 요청으로 받아 온다(좌표를 쉼표로 여러 개 넘기면 배열로 응답).
 * 30분 캐시 — 날씨는 그보다 자주 바뀌지 않고, 무료 API 예절에도 맞다.
 */
export async function getChinaWeather(): Promise<ChinaWeatherData> {
  const fetchedAt = new Date().toISOString();

  try {
    const response = await fetch(buildUrl(), {
      next: { revalidate: 1800 },
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`Open-Meteo ${response.status}`);

    const payload = (await response.json()) as OpenMeteoResponse | OpenMeteoResponse[];
    const list = Array.isArray(payload) ? payload : [payload];

    const cities = CHINA_CITIES.map((city, index) => {
      const current = list[index]?.current ?? {};
      const info = weatherInfo(current.weather_code);
      return {
        city,
        temperature: typeof current.temperature_2m === "number" ? Math.round(current.temperature_2m) : null,
        feelsLike:
          typeof current.apparent_temperature === "number" ? Math.round(current.apparent_temperature) : null,
        humidity: typeof current.relative_humidity_2m === "number" ? current.relative_humidity_2m : null,
        isDay: typeof current.is_day === "number" ? current.is_day === 1 : null,
        label: info.label,
        icon: info.icon,
      } satisfies CityWeather;
    });

    const ok = cities.some((city) => city.temperature !== null);
    return { ok, cities, fetchedAt };
  } catch (error) {
    console.error("[china-weather] 날씨 조회 실패", error);
    return { ok: false, cities: emptyCities(), fetchedAt };
  }
}
