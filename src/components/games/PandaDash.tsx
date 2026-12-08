"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * 🐼 판다 대시 — 크롬 공룡 게임 스타일의 오프라인 점프 러너.
 *
 * - 캔버스는 항상 월드 좌표(1000×420)로 그린 뒤 화면 폭에 맞춰 균등 스케일한다.
 *   (기기 해상도·창 크기가 달라도 물리 값이 동일해진다)
 * - 스페이스/↑/W 또는 화면 터치로 점프, 공중에서 한 번 더 누르면 더블 점프.
 * - 최고 점수는 localStorage(`cp_panda_best_v1`)에 저장한다.
 */

const WORLD_W = 1000;
const WORLD_H = 420;
const GROUND_Y = 340;

const PANDA_W = 62;
const PANDA_H = 64;
const PANDA_X = 148;

const GRAVITY = 3000;
const JUMP_V = 1030;
const JUMP_V2 = 890;

const SPEED_START = 430;
const SPEED_MAX = 1000;
const SPEED_ACCEL = 14;

const BEST_KEY = "cp_panda_best_v1";

type Phase = "ready" | "running" | "paused" | "over";
type ObstacleKind = "bamboo" | "lantern";
type PickupKind = "coin" | "dimsum";

interface Obstacle {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: ObstacleKind;
}

interface Pickup {
  x: number;
  y: number;
  r: number;
  kind: PickupKind;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  color: string;
  size: number;
}

interface Cloud {
  x: number;
  y: number;
  s: number;
  v: number;
}

interface GameState {
  phase: Phase;
  /** 지면 위로 떠 있는 높이(px) */
  height: number;
  vy: number;
  jumps: number;
  speed: number;
  distance: number;
  score: number;
  obstacles: Obstacle[];
  pickups: Pickup[];
  nextSpawn: number;
  run: number;
  particles: Particle[];
  clouds: Cloud[];
  shake: number;
  scroll: number;
}

function makeClouds(): Cloud[] {
  return Array.from({ length: 5 }, (_, i) => ({
    x: 120 + i * 210 + Math.random() * 70,
    y: 34 + Math.random() * 96,
    s: 0.7 + Math.random() * 0.6,
    v: 6 + Math.random() * 8,
  }));
}

function createState(): GameState {
  return {
    phase: "ready",
    height: 0,
    vy: 0,
    jumps: 0,
    speed: SPEED_START,
    distance: 0,
    score: 0,
    obstacles: [],
    pickups: [],
    nextSpawn: 620,
    run: 0,
    particles: [],
    clouds: makeClouds(),
    shake: 0,
    scroll: 0,
  };
}

function burst(g: GameState, x: number, y: number, color: string, count: number, power: number) {
  for (let i = 0; i < count; i += 1) {
    const angle = (Math.PI * 2 * i) / count + Math.random();
    const speed = power * (0.5 + Math.random());
    g.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - power * 0.4,
      life: 0.5 + Math.random() * 0.4,
      max: 0.9,
      color,
      size: 2 + Math.random() * 3,
    });
  }
}

function spawnObstacle(g: GameState) {
  const kind: ObstacleKind = Math.random() < 0.3 ? "lantern" : "bamboo";
  const startX = WORLD_W + 70;

  if (kind === "lantern") {
    // 매달린 등불: 뛰면 부딪히고, 그냥 달리면 머리 위로 지나간다.
    const bottom = GROUND_Y - 100 - Math.random() * 24;
    const w = 56;
    const h = 84;
    g.obstacles.push({ x: startX, y: bottom - h, w, h, kind });
    for (let i = 0; i < 3; i += 1) {
      g.pickups.push({ x: startX + w / 2 + (i - 1) * 56, y: GROUND_Y - 34, r: 11, kind: "coin" });
    }
  } else {
    const h = 52 + Math.random() * 72;
    const w = h > 92 ? 42 : 30;
    g.obstacles.push({ x: startX, y: GROUND_Y - h, w, h, kind });
    // 대나무를 넘은 뒤 이어지는 코인 아치
    const heights = [58, 112, 58];
    for (let i = 0; i < 3; i += 1) {
      const isDimsum = i === 1 && Math.random() < 0.3;
      g.pickups.push({
        x: startX + w + 96 + i * 54,
        y: GROUND_Y - heights[i],
        r: isDimsum ? 13 : 11,
        kind: isDimsum ? "dimsum" : "coin",
      });
    }
  }

  // 속도가 빨라질수록 간격을 조금씩 좁힌다.
  const base = Math.max(330, 620 - g.speed * 0.22);
  g.nextSpawn = g.distance + base + Math.random() * 150;
}

function handleOver(g: GameState, onOver: (score: number) => void) {
  g.phase = "over";
  g.shake = 1;
  const px = PANDA_X + PANDA_W / 2;
  const py = GROUND_Y - g.height - PANDA_H / 2;
  burst(g, px, py, "#ff8a65", 14, 320);
  onOver(Math.floor(g.score));
}

function update(g: GameState, dt: number, onOver: (score: number) => void) {
  // 배경 구름은 멈춰 있어도 흐르게
  for (const c of g.clouds) {
    c.x -= (c.v + g.speed * 0.02) * dt;
    if (c.x < -180) {
      c.x = WORLD_W + 140 + Math.random() * 120;
      c.y = 30 + Math.random() * 100;
    }
  }

  for (const p of g.particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 900 * dt;
    p.life -= dt;
  }
  g.particles = g.particles.filter((p) => p.life > 0);
  g.shake = Math.max(0, g.shake - dt * 2.4);

  if (g.phase !== "running") return;

  g.speed = Math.min(SPEED_MAX, g.speed + SPEED_ACCEL * dt);
  const dx = g.speed * dt;
  g.distance += dx;
  g.scroll += dx;
  g.score += dx * 0.06;
  g.run += dt * (g.speed / 44);

  // 점프 물리
  if (g.height > 0 || g.vy > 0) {
    g.height += g.vy * dt;
    g.vy -= GRAVITY * dt;
    if (g.height <= 0) {
      g.height = 0;
      g.vy = 0;
      g.jumps = 0;
    }
  }

  for (const o of g.obstacles) o.x -= dx;
  for (const p of g.pickups) p.x -= dx;
  g.obstacles = g.obstacles.filter((o) => o.x + o.w > -60);
  g.pickups = g.pickups.filter((p) => p.x + p.r > -60);

  if (g.distance >= g.nextSpawn) spawnObstacle(g);

  // 충돌 판정 — 판다 쪽은 살짝 관대하게
  const px = PANDA_X + 10;
  const py = GROUND_Y - g.height - PANDA_H + 8;
  const pw = PANDA_W - 20;
  const ph = PANDA_H - 12;

  for (const o of g.obstacles) {
    if (px < o.x + o.w - 6 && px + pw > o.x + 6 && py < o.y + o.h - 4 && py + ph > o.y + 4) {
      handleOver(g, onOver);
      return;
    }
  }

  const pcx = px + pw / 2;
  const pcy = py + ph / 2;
  const keep: Pickup[] = [];
  for (const p of g.pickups) {
    const dist = Math.hypot(pcx - p.x, pcy - p.y);
    if (dist < p.r + 26) {
      g.score += p.kind === "dimsum" ? 18 : 5;
      burst(g, p.x, p.y, p.kind === "dimsum" ? "#ffd166" : "#ffcf3f", 7, 150);
      continue;
    }
    keep.push(p);
  }
  g.pickups = keep;
}

/* ───────────────────────────── 렌더링 ───────────────────────────── */

function drawHills(ctx: CanvasRenderingContext2D, offset: number, color: string, baseY: number, amp: number) {
  ctx.beginPath();
  ctx.moveTo(-30, GROUND_Y);
  for (let x = -30; x <= WORLD_W + 30; x += 18) {
    const t = (x + offset) / 240;
    const y = baseY - Math.sin(t) * amp - Math.sin(t * 0.47 + 1.3) * amp * 0.65;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(WORLD_W + 30, GROUND_Y);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawCloud(ctx: CanvasRenderingContext2D, c: Cloud) {
  ctx.save();
  ctx.translate(c.x, c.y);
  ctx.scale(c.s, c.s);
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.beginPath();
  ctx.ellipse(0, 0, 52, 22, 0, 0, Math.PI * 2);
  ctx.ellipse(-34, 6, 30, 16, 0, 0, Math.PI * 2);
  ctx.ellipse(34, 6, 32, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBamboo(ctx: CanvasRenderingContext2D, o: Obstacle) {
  // 대나무 2~3대를 묶어 그려 장애물이 대나무 숲처럼 보이게 한다.
  const stalks = o.w > 36 ? 3 : 2;
  const gap = o.w / stalks;

  for (let i = 0; i < stalks; i += 1) {
    const x = o.x + i * gap + 1;
    const w = Math.max(9, gap - 4);
    const top = o.y + (i % 2) * 8;
    const grad = ctx.createLinearGradient(x, 0, x + w, 0);
    grad.addColorStop(0, "#2c7a48");
    grad.addColorStop(0.42, "#63c07f");
    grad.addColorStop(1, "#24693c");
    ctx.fillStyle = grad;
    ctx.fillRect(x, top, w, o.y + o.h - top);

    ctx.strokeStyle = "rgba(20,64,38,0.4)";
    ctx.lineWidth = 1.6;
    for (let y = top + 18; y < o.y + o.h - 3; y += 22) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y);
      ctx.stroke();
    }

    // 잎
    ctx.fillStyle = "#3f9d5a";
    for (const dir of [-1, 1]) {
      for (let k = 0; k < 2; k += 1) {
        const ly = top + 4 + k * 22;
        ctx.beginPath();
        ctx.moveTo(x + w / 2, ly);
        ctx.quadraticCurveTo(x + w / 2 + dir * 20, ly - 14, x + w / 2 + dir * 30, ly - 2);
        ctx.quadraticCurveTo(x + w / 2 + dir * 16, ly + 3, x + w / 2, ly);
        ctx.fill();
      }
    }
  }
}

function drawLantern(ctx: CanvasRenderingContext2D, o: Obstacle) {
  const cx = o.x + o.w / 2;
  ctx.strokeStyle = "rgba(88,60,38,0.7)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, 0);
  ctx.lineTo(cx, o.y + 8);
  ctx.stroke();

  const grad = ctx.createRadialGradient(cx - 6, o.y + 26, 4, cx, o.y + 34, o.w);
  grad.addColorStop(0, "#ff8a7a");
  grad.addColorStop(0.6, "#e5352f");
  grad.addColorStop(1, "#a81c1c");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(cx, o.y + 40, o.w / 2, o.h / 2 - 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f6c453";
  ctx.fillRect(o.x + 6, o.y + 6, o.w - 12, 7);
  ctx.fillRect(o.x + 6, o.y + o.h - 14, o.w - 12, 7);

  ctx.fillStyle = "rgba(255,255,255,0.35)";
  for (let i = -2; i <= 2; i += 1) {
    ctx.fillRect(cx + i * 10 - 1, o.y + 16, 2, o.h - 32);
  }

  // 술(장식)
  ctx.strokeStyle = "#f6c453";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, o.y + o.h - 6);
  ctx.lineTo(cx, o.y + o.h + 10);
  ctx.stroke();
}

function drawCoin(ctx: CanvasRenderingContext2D, p: Pickup, t: number) {
  const bob = Math.sin(t * 4 + p.x * 0.05) * 2.5;
  const y = p.y + bob;
  const grad = ctx.createRadialGradient(p.x - 3, y - 3, 1, p.x, y, p.r + 2);
  grad.addColorStop(0, "#fff3b0");
  grad.addColorStop(0.55, "#ffcf3f");
  grad.addColorStop(1, "#d99a16");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(p.x, y, p.r, 0, Math.PI * 2);
  ctx.fill();
  // 중국 동전의 네모 구멍
  ctx.fillStyle = "rgba(120,78,10,0.85)";
  ctx.fillRect(p.x - 3, y - 3, 6, 6);
}

function drawDimsum(ctx: CanvasRenderingContext2D, p: Pickup, t: number) {
  const bob = Math.sin(t * 4 + p.x * 0.05) * 2.5;
  const y = p.y + bob;
  ctx.fillStyle = "#fffaf0";
  ctx.beginPath();
  ctx.arc(p.x, y + 2, p.r, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#f3e3c8";
  ctx.beginPath();
  ctx.ellipse(p.x, y + 6, p.r + 3, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#d9c3a0";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(p.x - p.r + 2, y + 2);
  ctx.quadraticCurveTo(p.x, y - p.r - 2, p.x + p.r - 2, y + 2);
  ctx.stroke();
  ctx.fillStyle = "#e2543f";
  ctx.beginPath();
  ctx.arc(p.x, y - 1, 2.2, 0, Math.PI * 2);
  ctx.fill();
}

function drawPanda(ctx: CanvasRenderingContext2D, cx: number, footY: number, run: number, airborne: boolean) {
  const w = PANDA_W;
  const h = PANDA_H;
  const swing = airborne ? -0.35 : Math.sin(run) * 0.9;
  const bob = airborne ? 0 : Math.abs(Math.sin(run)) * 2;

  ctx.save();
  ctx.translate(cx, footY);

  // 그림자
  ctx.fillStyle = "rgba(96,64,32,0.18)";
  ctx.beginPath();
  ctx.ellipse(0, 2, w * 0.42, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // 다리
  ctx.fillStyle = "#1f2328";
  for (const side of [-1, 1]) {
    const lift = airborne ? 4 : Math.max(0, Math.sin(run + (side > 0 ? 0 : Math.PI)) * 5);
    ctx.beginPath();
    ctx.ellipse(side * 9, -7 - lift, 9, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 몸통
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(0, -h * 0.42 + bob, w * 0.4, h * 0.33, 0, 0, Math.PI * 2);
  ctx.fill();

  // 팔
  ctx.fillStyle = "#1f2328";
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * w * 0.36, -h * 0.46 + bob);
    ctx.rotate(side * swing * 0.5);
    ctx.beginPath();
    ctx.ellipse(0, 0, 8, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 귀
  ctx.fillStyle = "#1f2328";
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(side * w * 0.26, -h * 1.0 + bob, w * 0.13, 0, Math.PI * 2);
    ctx.fill();
  }

  // 머리
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(0, -h * 0.79 + bob, w * 0.35, 0, Math.PI * 2);
  ctx.fill();

  // 눈밭
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * w * 0.14, -h * 0.82 + bob);
    ctx.rotate(side * 0.38);
    ctx.fillStyle = "#1f2328";
    ctx.beginPath();
    ctx.ellipse(0, 0, 9.5, 11.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 눈동자
  ctx.fillStyle = "#ffffff";
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(side * w * 0.13, -h * 0.83 + bob, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // 코
  ctx.fillStyle = "#1f2328";
  ctx.beginPath();
  ctx.ellipse(0, -h * 0.71 + bob, 4.4, 3.4, 0, 0, Math.PI * 2);
  ctx.fill();

  // 입
  ctx.strokeStyle = "#1f2328";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(-3.5, -h * 0.66 + bob, 3.6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(3.5, -h * 0.66 + bob, 3.6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // 빨간 스카프 (중국풍 포인트)
  ctx.fillStyle = "#e5352f";
  ctx.beginPath();
  ctx.ellipse(0, -h * 0.58 + bob, w * 0.26, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  const flap = Math.sin(run * 1.4) * 5;
  ctx.beginPath();
  ctx.moveTo(-w * 0.2, -h * 0.58 + bob);
  ctx.quadraticCurveTo(-w * 0.52, -h * 0.5 + bob + flap, -w * 0.62, -h * 0.36 + bob + flap);
  ctx.quadraticCurveTo(-w * 0.42, -h * 0.46 + bob, -w * 0.18, -h * 0.52 + bob);
  ctx.fill();

  ctx.restore();
}

function render(ctx: CanvasRenderingContext2D, g: GameState, best: number, t: number) {
  const k = ctx.canvas.width / WORLD_W;
  ctx.setTransform(k, 0, 0, k, 0, 0);
  ctx.clearRect(0, 0, WORLD_W, WORLD_H);

  ctx.save();
  if (g.shake > 0) {
    const power = g.shake * 9;
    ctx.translate((Math.random() - 0.5) * power, (Math.random() - 0.5) * power);
  }

  // 하늘
  const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  sky.addColorStop(0, "#a9dcf0");
  sky.addColorStop(0.55, "#ffe7c0");
  sky.addColorStop(1, "#ffd6a3");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WORLD_W, GROUND_Y + 2);

  // 해
  const sun = ctx.createRadialGradient(800, 84, 8, 800, 84, 78);
  sun.addColorStop(0, "rgba(255,240,180,0.95)");
  sun.addColorStop(1, "rgba(255,220,140,0)");
  ctx.fillStyle = sun;
  ctx.beginPath();
  ctx.arc(800, 84, 78, 0, Math.PI * 2);
  ctx.fill();

  for (const c of g.clouds) drawCloud(ctx, c);

  // 원경 산맥 (중국 계림 느낌)
  drawHills(ctx, g.scroll * 0.06, "rgba(126,167,160,0.45)", GROUND_Y - 62, 58);
  drawHills(ctx, g.scroll * 0.13, "rgba(74,124,116,0.5)", GROUND_Y - 24, 44);

  // 대나무 숲 실루엣
  ctx.fillStyle = "rgba(38,92,66,0.16)";
  for (let i = 0; i < 14; i += 1) {
    const baseX = ((i * 96 - g.scroll * 0.35) % (WORLD_W + 200) + WORLD_W + 200) % (WORLD_W + 200) - 100;
    const hh = 150 + ((i * 47) % 90);
    ctx.fillRect(baseX, GROUND_Y - hh, 8, hh);
    for (let k = 0; k < 3; k += 1) {
      const ly = GROUND_Y - hh + 22 + k * 30;
      const dir = k % 2 === 0 ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(baseX + 4, ly);
      ctx.quadraticCurveTo(baseX + 4 + dir * 16, ly - 12, baseX + 4 + dir * 26, ly - 1);
      ctx.quadraticCurveTo(baseX + 4 + dir * 14, ly + 4, baseX + 4, ly);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(baseX + 4, ly + 6);
      ctx.quadraticCurveTo(baseX + 4 - dir * 14, ly - 4, baseX + 4 - dir * 22, ly + 7);
      ctx.quadraticCurveTo(baseX + 4 - dir * 12, ly + 11, baseX + 4, ly + 6);
      ctx.fill();
    }
  }

  // 땅
  ctx.fillStyle = "#f2cd97";
  ctx.fillRect(0, GROUND_Y, WORLD_W, WORLD_H - GROUND_Y);
  ctx.fillStyle = "#e0b279";
  ctx.fillRect(0, GROUND_Y, WORLD_W, 7);
  ctx.fillStyle = "rgba(168,120,68,0.35)";
  for (let i = 0; i < 26; i += 1) {
    const baseX = ((i * 68 - g.scroll) % (WORLD_W + 80) + WORLD_W + 80) % (WORLD_W + 80) - 40;
    ctx.fillRect(baseX, GROUND_Y + 20 + ((i * 13) % 40), 16, 3);
  }

  for (const o of g.obstacles) {
    if (o.kind === "bamboo") drawBamboo(ctx, o);
    else drawLantern(ctx, o);
  }

  for (const p of g.pickups) {
    if (p.kind === "coin") drawCoin(ctx, p, t);
    else drawDimsum(ctx, p, t);
  }

  drawPanda(ctx, PANDA_X + PANDA_W / 2, GROUND_Y - g.height, g.run, g.height > 0.5);

  for (const p of g.particles) {
    ctx.globalAlpha = Math.max(0, p.life / p.max);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  ctx.restore();

  // HUD (일시정지 버튼과 겹치지 않도록 점수는 조금 아래에 그린다)
  ctx.font = "900 40px -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "alphabetic";
  ctx.lineWidth = 6;
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  const scoreText = String(Math.floor(g.score));
  ctx.strokeText(scoreText, WORLD_W - 30, 96);
  ctx.fillStyle = "#243b6b";
  ctx.fillText(scoreText, WORLD_W - 30, 96);

  ctx.textAlign = "left";
  ctx.font = "700 18px -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif";
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 4;
  const bestText = `최고 ${best.toLocaleString("ko-KR")}`;
  ctx.strokeText(bestText, 26, 44);
  ctx.fillStyle = "#4a5568";
  ctx.fillText(bestText, 26, 44);
}

/* ───────────────────────────── 컴포넌트 ───────────────────────────── */

export default function PandaDash({ active }: { active: boolean }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gameRef = useRef<GameState>(createState());
  const bestRef = useRef(0);
  const activeRef = useRef(active);
  const overAtRef = useRef(0);

  const [phase, setPhase] = useState<Phase>("ready");
  const [best, setBest] = useState(0);
  const [lastScore, setLastScore] = useState(0);
  const [newRecord, setNewRecord] = useState(false);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    try {
      const stored = Number(window.localStorage.getItem(BEST_KEY));
      if (Number.isFinite(stored) && stored > 0) {
        bestRef.current = stored;
        setBest(stored);
      }
    } catch {
      /* 저장소를 쓸 수 없어도 게임은 동작한다 */
    }
  }, []);

  const handleOver = useCallback((score: number) => {
    setLastScore(score);
    setPhase("over");
    overAtRef.current = Date.now();
    if (score > bestRef.current) {
      bestRef.current = score;
      setBest(score);
      setNewRecord(true);
      try {
        window.localStorage.setItem(BEST_KEY, String(score));
      } catch {
        /* 무시 */
      }
    } else {
      setNewRecord(false);
    }
  }, []);

  const start = useCallback(() => {
    const g = createState();
    g.phase = "running";
    gameRef.current = g;
    setNewRecord(false);
    setLastScore(0);
    setPhase("running");
  }, []);

  const onJump = useCallback(() => {
    const g = gameRef.current;
    if (g.phase === "ready") {
      start();
      return;
    }
    if (g.phase === "over") {
      if (Date.now() - overAtRef.current < 650) return;
      start();
      return;
    }
    if (g.phase === "paused") {
      g.phase = "running";
      setPhase("running");
      return;
    }
    if (g.height <= 0.5 && g.jumps === 0) {
      g.vy = JUMP_V;
      g.jumps = 1;
      burst(g, PANDA_X + PANDA_W / 2, GROUND_Y - 2, "#e6d3b0", 5, 90);
    } else if (g.jumps < 2) {
      g.vy = JUMP_V2;
      g.jumps = 2;
      burst(g, PANDA_X + PANDA_W / 2, GROUND_Y - g.height, "#ffffff", 6, 110);
    }
  }, [start]);

  const togglePause = useCallback(() => {
    const g = gameRef.current;
    if (g.phase === "running") {
      g.phase = "paused";
      setPhase("paused");
    } else if (g.phase === "paused") {
      g.phase = "running";
      setPhase("running");
    }
  }, []);

  // 메인 루프
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const cssW = wrap.clientWidth;
      if (!cssW) return;
      const cssH = Math.max(170, Math.min(380, Math.round(cssW * (WORLD_H / WORLD_W))));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.height = `${cssH}px`;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(wrap);

    let raf = 0;
    let stopped = false;
    let last = 0;

    const loop = (ts: number) => {
      if (stopped) return;
      const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0;
      last = ts;
      const g = gameRef.current;
      update(g, dt, handleOver);
      render(ctx, g, bestRef.current, ts / 1000);
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);

    return () => {
      stopped = true;
      window.cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [handleOver]);

  // 다른 탭으로 이동하면 자동 일시정지 (점수 도용 방지)
  useEffect(() => {
    if (!active && gameRef.current.phase === "running") {
      gameRef.current.phase = "paused";
      setPhase("paused");
    }
  }, [active]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && gameRef.current.phase === "running") {
        gameRef.current.phase = "paused";
        setPhase("paused");
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!activeRef.current) return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (event.code === "Space" || event.code === "ArrowUp" || event.code === "KeyW") {
        event.preventDefault();
        onJump();
      } else if (event.code === "KeyP" || event.code === "Escape") {
        event.preventDefault();
        togglePause();
      } else if (event.code === "Enter" && gameRef.current.phase !== "running") {
        event.preventDefault();
        start();
      }
    };
    window.addEventListener("keydown", onKey, { passive: false });
    return () => window.removeEventListener("keydown", onKey);
  }, [onJump, togglePause, start]);

  return (
    <div className="space-y-3">
      <div
        ref={wrapRef}
        className="relative w-full overflow-hidden rounded-lg border border-[#e4e7eb] bg-[#dff0f8] shadow-card dark:border-[#252b33]"
      >
        <canvas
          ref={canvasRef}
          className={[
            "block w-full select-none",
            // 플레이 중에만 터치 스크롤을 막는다 (대기/결과 화면에서는 페이지 스크롤이 되도록)
            phase === "running" ? "touch-none" : "touch-pan-y",
          ].join(" ")}
          onPointerDown={(event) => {
            event.preventDefault();
            onJump();
          }}
          aria-label="판다 대시 게임 화면. 스페이스 키 또는 화면 터치로 점프합니다."
        />

        {phase !== "running" ? (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center"
            onPointerDown={(event) => {
              if (phase === "ready" || phase === "over") {
                event.preventDefault();
                onJump();
              }
            }}
          >
            {phase === "ready" ? (
              <div className="rounded-xl bg-[#101b2e]/72 px-5 py-4 text-white shadow-lg backdrop-blur-[2px]">
                <p className="text-[15px] font-extrabold sm:text-lg">🐼 판다 대시</p>
                <p className="mt-1 text-[12px] leading-5 text-white/90 sm:text-[13px]">
                  스페이스·화면 터치로 점프 (공중에서 한 번 더 = 더블 점프)
                  <br />
                  대나무는 넘고, 매달린 등불은 <b>그냥 달려서</b> 통과하세요.
                </p>
                <p className="mt-2 text-[11px] text-white/70">딤섬·엽전을 먹으면 점수가 더 빨리 올라요</p>
                <button
                  type="button"
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={start}
                  className="mt-3 inline-flex h-10 items-center justify-center rounded-md bg-[#ff6b2c] px-5 text-sm font-extrabold text-white shadow transition hover:bg-[#e85c20]"
                >
                  시작하기
                </button>
              </div>
            ) : null}

            {phase === "paused" ? (
              <div className="rounded-xl bg-[#101b2e]/72 px-5 py-4 text-white shadow-lg backdrop-blur-[2px]">
                <p className="text-[15px] font-extrabold">⏸ 일시정지</p>
                <p className="mt-1 text-[12px] text-white/80">P 또는 아래 버튼으로 계속하기</p>
                <button
                  type="button"
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={togglePause}
                  className="mt-3 inline-flex h-10 items-center justify-center rounded-md bg-white px-5 text-sm font-extrabold text-navy"
                >
                  계속하기
                </button>
              </div>
            ) : null}

            {phase === "over" ? (
              <div className="rounded-xl bg-[#101b2e]/78 px-5 py-4 text-white shadow-lg backdrop-blur-[2px]">
                <p className="text-[15px] font-extrabold">💥 부딪혔어요!</p>
                <p className="mt-2 text-[26px] font-black leading-none">{lastScore.toLocaleString("ko-KR")}</p>
                <p className="mt-1 text-[12px] text-white/80">
                  최고 {best.toLocaleString("ko-KR")}점 {newRecord ? "· 🎉 신기록!" : ""}
                </p>
                <button
                  type="button"
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={start}
                  className="mt-3 inline-flex h-10 items-center justify-center rounded-md bg-[#ff6b2c] px-5 text-sm font-extrabold text-white shadow transition hover:bg-[#e85c20]"
                >
                  다시 하기
                </button>
                <p className="mt-2 text-[10.5px] text-white/60">화면을 탭하거나 Enter로도 다시 시작</p>
              </div>
            ) : null}
          </div>
        ) : null}

        {phase === "running" ? (
          <button
            type="button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={togglePause}
            className="absolute right-2 top-2 rounded-md bg-white/80 px-2.5 py-1 text-[11px] font-bold text-[#3d4450] shadow-sm backdrop-blur"
            aria-label="일시정지"
          >
            ⏸
          </button>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#6b7482] dark:text-[#9aa5b2]">
        <span>⌨️ 스페이스 / ↑ / W : 점프</span>
        <span>📱 화면 터치 : 점프</span>
        <span>⏸ P / Esc : 일시정지</span>
        <span className="font-semibold text-navy dark:text-[#8ab4ff]">최고 {best.toLocaleString("ko-KR")}점 저장됨</span>
      </div>
    </div>
  );
}
