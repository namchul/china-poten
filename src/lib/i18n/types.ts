/** 번역 글 한 편의 형태. key는 한국어 원문 글의 UUID다. */
export interface PostTranslation {
  /** 번역 제목 (60자 이내) */
  title: string;
  /** 목록·메타 설명에 쓰는 2문장 요약 */
  summary: string;
  /** 문단을 \n\n 으로 구분한 일반 텍스트 본문 */
  body: string;
}
