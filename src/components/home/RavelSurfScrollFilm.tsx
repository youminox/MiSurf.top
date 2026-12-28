"use client";

import { useEffect, useRef } from "react";
import { scrollToCalculator } from "@/lib/chat-constants";

/**
 * Exact 361-frame sky hex palette from the Ravel rebuild specification
 * (6 hex digits per frame, frame 0..360) for seamless non-cropped mobile sky continuity.
 */
const SKY_HEX_361 =
  "e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf";

const TIME_CURVE: [number, number][] = [
  [0, 0],
  [0.5, 0.9],
  [1.4, 4.75],
  [2.1, 5.2],
  [2.9, 6.95],
  [3.6, 7.9],
  [4.2, 10.7],
  [4.6, 11.25],
  [5.25, 14.2],
  [6, 15],
];

const ZOOM_CURVE: [number, number][] = [
  [0, 0.62],
  [8.6, 0.62],
  [10.2, 0.3],
  [11.4, 0.3],
  [13.6, 0.7],
  [15, 0.7],
];

const PAN_CURVE: [number, number][] = [
  [0, 0.6],
  [2, 0.58],
  [4.2, 0.4],
  [5.6, 0.36],
  [7, 0.66],
  [8.6, 0.68],
  [10.2, 0.56],
  [11.4, 0.56],
  [13.6, 0.5],
  [15, 0.5],
];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function seg(s: number, a: number, b: number): number {
  if (b === a) return s >= b ? 1 : 0;
  return clamp((s - a) / (b - a), 0, 1);
}

function easeOutCubic(k: number): number {
  const r = 1 - k;
  return 1 - r * r * r;
}

function makeMonotoneHermite(pts: [number, number][]) {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    }
  }

  return (x: number): number => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1];
  };
}

const evalFilmTime = makeMonotoneHermite(TIME_CURVE);
const evalZoom = makeMonotoneHermite(ZOOM_CURVE);
const evalPan = makeMonotoneHermite(PAN_CURVE);

function getSkyColor(frameIdx: number): string {
  const idx = clamp(Math.round(frameIdx), 0, 360);
  return `#${SKY_HEX_361.slice(idx * 6, idx * 6 + 6)}`;
}

/**
 * Draws a single 16:9 frame (1600x900 virtual coordinates) of the MiSurf.top scroll film
 * faithfully adapted from Ravel's 5-act tactile choreography:
 * 0-3.5s: Warm cream coastal dunes & red surf-buoy sphere tracing an unbroken red leash line
 * 3.5-6.2s: Deep cobalt Atlantic/Pacific swell wave (#0a2a9c) with curling lip & spray ("Cobalto.")
 * 6.2-9.2s: Warm ochre coastal sandbars & twin/thruster fin carving arc (#7a4a00) ("Volumen.")
 * 9.2-11.4s: Macro pull-back revealing fiberglass weave, wood stringer & neoprene seam ("Espera.")
 * 11.4-15.0s: Full editorial surf quiver reveal: surfboard, wetsuit, fins & red leash ("Una línea.")
 */
function renderSurfSceneToVirtual(ctx: CanvasRenderingContext2D, t: number) {
  const W = 1600;
  const H = 900;
  const frameIdx = clamp(Math.round(t * 24), 0, 360);
  const sky = getSkyColor(frameIdx);

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const pCobalt = seg(t, 2.2, 4.9) * (1 - seg(t, 5.8, 7.6));
  const pOchre = seg(t, 5.4, 7.2) * (1 - seg(t, 8.6, 10.6));
  const pPullback = seg(t, 8.2, 11.4);
  const pQuiver = seg(t, 11.1, 14.3);

  // Act 1: Cream coastal shore dunes & shorebreak lines (0..5s)
  const dunesAlpha = 1 - seg(t, 4.6, 7.0) * 0.85;
  if (dunesAlpha > 0.02 && pQuiver < 0.95) {
    ctx.save();
    ctx.globalAlpha = dunesAlpha * (1 - pQuiver * 0.85);
    const shiftX = -t * 145;

    ctx.fillStyle = "#dfd2c9";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 24) {
      const y = 515 + Math.sin((x - shiftX * 0.35) * 0.0042) * 64 + Math.cos(x * 0.0085) * 24;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#f3e8e0";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 620 + Math.sin((x - shiftX * 0.65) * 0.0052 + 1.0) * 76;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Subtle swell period contour lines
    ctx.strokeStyle = "rgba(16, 13, 12, 0.09)";
    ctx.lineWidth = 2;
    for (let row = 0; row < 5; row++) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 30) {
        const y = 675 + row * 42 + Math.sin((x - shiftX * 0.65) * 0.0052 + 1.0 + row * 0.25) * 32;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Distant silhouette surfboard fin emerging on horizon
    const finX = 1120 - t * 55;
    const finY = 588 + Math.sin((finX - shiftX * 0.65) * 0.0052 + 1.0) * 40;
    ctx.fillStyle = "#100d0c";
    ctx.beginPath();
    ctx.moveTo(finX - 36, finY + 25);
    ctx.quadraticCurveTo(finX + 10, finY - 58, finX + 54, finY - 46);
    ctx.quadraticCurveTo(finX + 24, finY + 4, finX + 34, finY + 25);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Act 2: Deep Cobalt Swell Wave (3.5..6.8s)
  if (pCobalt > 0.01) {
    ctx.save();
    ctx.globalAlpha = pCobalt;
    const waveShift = (t - 3.5) * 175;

    // Back deep swell wall
    ctx.fillStyle = "#082078";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 18) {
      const y = 415 + Math.sin((x + waveShift) * 0.0046) * 95 + Math.cos((x - waveShift * 0.4) * 0.008) * 32;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Main cobalt crest
    ctx.fillStyle = "#0a2a9c";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 16) {
      const crest = Math.exp(-Math.pow((x - 560) / 310, 2)) * 185;
      const y = 555 - crest + Math.sin((x + waveShift * 1.2) * 0.0062) * 46;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Crisp white foam lip curl
    ctx.strokeStyle = "rgba(236, 224, 216, 0.85)";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let x = 220; x <= 900; x += 14) {
      const crest = Math.exp(-Math.pow((x - 560) / 310, 2)) * 185;
      const y = 555 - crest + Math.sin((x + waveShift * 1.2) * 0.0062) * 46;
      if (x === 220) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Flowing water texture lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
    ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 28) {
        const y = 635 + i * 44 + Math.sin((x + waveShift * 0.9) * 0.007 + i) * 18;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // Act 3: Golden Ochre Sandbar Dunes & Volume Lines (5.6..10.4s)
  if (pOchre > 0.01) {
    ctx.save();
    ctx.globalAlpha = pOchre;
    const dShift = (t - 6.0) * 140;

    ctx.fillStyle = "#c99642";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 470 + Math.sin((x + dShift * 0.5) * 0.0044) * 84;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#e0b566";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 605 + Math.cos((x + dShift * 0.85) * 0.0051) * 78;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Surfboard outline silhouette & volume caliper arc
    ctx.save();
    ctx.translate(1060, 560);
    ctx.rotate(-0.22);
    ctx.fillStyle = "#7a4a00";
    ctx.beginPath();
    ctx.ellipse(0, 0, 290, 74, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#f4e6d8";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-285, 0);
    ctx.lineTo(285, 0);
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  // Act 4: Macro Pull-Back — Stacked Landscape Bands & Fiberglass Weave ("Espera.") (8.2..11.6s)
  if (pPullback > 0.01 && pQuiver < 0.98) {
    ctx.save();
    ctx.globalAlpha = pPullback * (1 - pQuiver * 0.85);
    const scale = 1.65 - pPullback * 0.65;
    ctx.translate(W / 2, H / 2);
    ctx.scale(scale, scale);
    ctx.translate(-W / 2, -H / 2);

    const bands = [
      { y: 120, h: 220, col: "#e9ddd5" },
      { y: 340, h: 230, col: "#0a2a9c" },
      { y: 570, h: 240, col: "#c99642" },
    ];
    for (const b of bands) {
      ctx.fillStyle = b.col;
      ctx.fillRect(0, b.y, W, b.h);
    }

    // Subtle fiberglass cloth & neoprene texture weave
    ctx.strokeStyle = "rgba(16, 13, 12, 0.14)";
    ctx.lineWidth = 2;
    for (let x = 0; x <= W; x += 26) {
      ctx.beginPath();
      ctx.moveTo(x, 120);
      ctx.lineTo(x, 810);
      ctx.stroke();
    }
    for (let y = 120; y <= 810; y += 26) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Dark neoprene sleeve edge at left for Ravel-style reveal cue
    ctx.fillStyle = "#141110";
    ctx.beginPath();
    ctx.roundRect(-60, 200, 280, 620, 70);
    ctx.fill();
    ctx.strokeStyle = "#0a2a9c";
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.restore();
  }

  // Act 5: Full Editorial Surf Quiver Reveal ("Una línea.") (11.1..15s)
  if (pQuiver > 0.01) {
    ctx.save();
    ctx.globalAlpha = pQuiver;
    const rise = (1 - pQuiver) * 140;
    ctx.translate(0, rise);

    // Warm sunlit coastal backdrop
    ctx.fillStyle = "#e7d7cf";
    ctx.fillRect(0, 0, W, H);

    // Subtle deck horizon shadow
    ctx.fillStyle = "rgba(16, 13, 12, 0.07)";
    ctx.beginPath();
    ctx.ellipse(W / 2, 790, 560, 44, 0, 0, Math.PI * 2);
    ctx.fill();

    // Left Board: Cobalt Mid-Length
    ctx.save();
    ctx.translate(520, 485);
    ctx.rotate(-0.14);
    ctx.fillStyle = "#0a2a9c";
    ctx.beginPath();
    ctx.ellipse(0, 0, 96, 310, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ece0d8";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -305);
    ctx.lineTo(0, 305);
    ctx.stroke();
    ctx.restore();

    // Right Board: Ochre Fish / Twin Fin
    ctx.save();
    ctx.translate(1080, 495);
    ctx.rotate(0.14);
    ctx.fillStyle = "#d9a955";
    ctx.beginPath();
    ctx.ellipse(0, 0, 102, 290, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#7a4a00";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -285);
    ctx.lineTo(0, 285);
    ctx.stroke();
    ctx.restore();

    // Center Hero Board: Patterned Landscape Surfboard (Cream + Cobalt + Ochre + Red Stringer)
    ctx.save();
    ctx.translate(W / 2, 465);
    ctx.beginPath();
    ctx.ellipse(0, 0, 118, 355, 0, 0, Math.PI * 2);
    ctx.save();
    ctx.clip();
    ctx.fillStyle = "#f4ebe4";
    ctx.fillRect(-130, -360, 260, 250);
    ctx.fillStyle = "#0a2a9c";
    ctx.fillRect(-130, -110, 260, 220);
    ctx.fillStyle = "#d9a955";
    ctx.fillRect(-130, 110, 260, 260);
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-120, -40);
    ctx.bezierCurveTo(-40, -130, 40, 130, 120, 40);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = "#100d0c";
    ctx.lineWidth = 6;
    ctx.stroke();
    // Wood stringer
    ctx.strokeStyle = "rgba(16, 13, 12, 0.35)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -352);
    ctx.lineTo(0, 352);
    ctx.stroke();
    // Tail traction pad
    ctx.fillStyle = "#100d0c";
    ctx.beginPath();
    ctx.roundRect(-52, 225, 104, 86, 16);
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  // Continuous Red Leash Thread & Rolling Red Buoy Sphere across Acts 1..5
  const prog = clamp(t / 15, 0, 1);
  const ballX =
    prog < 0.72
      ? 240 + prog * 1650 * 0.85
      : 1230 - ((prog - 0.72) / 0.28) * 430;
  const ballY =
    prog < 0.28
      ? 545 - Math.sin(prog * 9) * 85
      : prog < 0.56
        ? 455 + Math.sin((prog - 0.28) * 10) * 115
        : prog < 0.78
          ? 520 - (prog - 0.56) * 290
          : 465 + Math.sin((prog - 0.78) * 8) * 20;

  ctx.save();
  ctx.strokeStyle = "#c8101a";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-40, 640);
  ctx.bezierCurveTo(
    ballX * 0.32,
    720 - prog * 180,
    ballX * 0.68,
    380 + prog * 120,
    ballX,
    ballY
  );
  ctx.stroke();

  // Red surf wax/leash buoy sphere
  const radius = prog > 0.76 ? 28 : 42;
  ctx.translate(ballX, ballY);
  ctx.rotate(prog * Math.PI * 6);
  ctx.fillStyle = "#c8101a";
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#7d070d";
  ctx.lineWidth = 2.6;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.arc(i * 6, 0, radius * 0.75, -0.9, 0.9);
    ctx.stroke();
  }
  ctx.restore();
}

const OVERLAY_TIMINGS = {
  s0: [-1, -0.5, 0.3, 0.55] as const,
  s1: [1.4, 1.65, 2.05, 2.25] as const,
  s2: [2.85, 3.1, 3.55, 3.75] as const,
  s3: [4.2, 4.32, 4.55, 4.68] as const,
  s4: [5.15, 5.5, 9, 10] as const,
};

export default function RavelSurfScrollFilm() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const railDiscRef = useRef<HTMLDivElement | null>(null);
  const s0Ref = useRef<HTMLDivElement | null>(null);
  const s1Ref = useRef<HTMLDivElement | null>(null);
  const s2Ref = useRef<HTMLDivElement | null>(null);
  const s3Ref = useRef<HTMLDivElement | null>(null);
  const s4Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const virtualCanvas = document.createElement("canvas");
    virtualCanvas.width = 1600;
    virtualCanvas.height = 900;
    const vctx = virtualCanvas.getContext("2d");
    if (!vctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stageHeight = Math.max(1, window.innerHeight);
    let railHeight = Math.max(1, (railRef.current?.clientHeight || 220) - 22);
    let canvasCssW = window.innerWidth;
    let canvasCssH = window.innerHeight;
    let isMobile = window.innerWidth <= 760 || window.innerHeight > window.innerWidth;
    let sCurrent = -1;
    let lastTime = performance.now();
    let rafId = 0;

    function layout() {
      if (!canvas) return;
      stageHeight = Math.max(1, window.innerHeight);
      canvasCssW = window.innerWidth;
      canvasCssH = window.innerHeight;
      isMobile = canvasCssW <= 760 || canvasCssH > canvasCssW;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 2 : 1.5);
      canvas.width = Math.round(canvasCssW * dpr);
      canvas.height = Math.round(canvasCssH * dpr);
      if (railRef.current) {
        railHeight = Math.max(1, railRef.current.clientHeight - 22);
      }
      sCurrent = -1;
    }

    function updateOverlay(
      el: HTMLDivElement | null,
      s: number,
      timings: readonly [number, number, number, number]
    ) {
      if (!el) return;
      const [inFrom, inTo, outFrom, outTo] = timings;
      const visible = s >= inFrom - 0.05 && s <= outTo + 0.05;
      el.style.visibility = visible ? "visible" : "hidden";
      if (!visible) return;

      const lines = el.querySelectorAll<HTMLElement>(".ln > span");
      lines.forEach((span, n) => {
        const gap = (inTo - inFrom) * 0.18 * n;
        const a = easeOutCubic(seg(s, inFrom + gap, inTo + gap));
        const b = seg(s, outFrom, outTo);
        const yPct = (1 - a - b * b) * 112;
        span.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0)`;
      });

      const fadeNodes = el.querySelectorAll<HTMLElement>("[data-fade]");
      fadeNodes.forEach((node) => {
        const a = easeOutCubic(seg(s, inFrom + 0.12, inTo + 0.12));
        const b = seg(s, outFrom, outTo);
        node.style.opacity = `${clamp(a * (1 - b), 0, 1).toFixed(3)}`;
      });
    }

    function drawFrame(s: number) {
      if (!ctx || !vctx || !canvas) return;
      let filmTime = evalFilmTime(clamp(s, 0, 6));
      if (reducedMotion) {
        if (s < 0.9) filmTime = 0;
        else if (s < 2.5) filmTime = 5.04;
        else if (s < 4.0) filmTime = 7.62;
        else if (s < 5.0) filmTime = 11.0;
        else filmTime = 15.0;
      }

      const frameIdx = clamp(Math.round(filmTime * 24), 0, 360);
      renderSurfSceneToVirtual(vctx, filmTime);

      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);

      if (isMobile) {
        const sky = getSkyColor(frameIdx);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, cw, ch);

        const zoom = evalZoom(filmTime);
        const pan = evalPan(filmTime);
        const drawW = cw / zoom;
        const drawH = (drawW * 9) / 16;
        const drawX = clamp(cw / 2 - pan * drawW, cw - drawW, 0);
        const drawY = ch - drawH;
        ctx.drawImage(virtualCanvas, drawX, drawY, drawW, drawH);

        const gradH = drawH * 0.13;
        const g = ctx.createLinearGradient(0, drawY, 0, drawY + gradH);
        g.addColorStop(0, sky);
        g.addColorStop(1, "rgba(236, 224, 216, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, drawY, cw, gradH);
      } else {
        const scale = Math.max(cw / 1600, ch / 900);
        const drawW = 1600 * scale;
        const drawH = 900 * scale;
        const drawX = (cw - drawW) / 2;
        const drawY = (ch - drawH) / 2;
        ctx.drawImage(virtualCanvas, drawX, drawY, drawW, drawH);
      }
    }

    function tick(now: number) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const goal = window.scrollY / stageHeight;
      if (sCurrent < 0 || reducedMotion) {
        sCurrent = goal;
      } else {
        const diff = goal - sCurrent;
        if (Math.abs(diff) < 0.0003) {
          sCurrent = goal;
        } else {
          sCurrent += diff * (1 - Math.exp(-dt / 0.1));
        }
      }

      window.dispatchEvent(new CustomEvent("misurf-film-scroll", { detail: { s: sCurrent } }));

      if (railRef.current && railDiscRef.current) {
        const p = clamp(sCurrent / 6, 0, 1);
        railDiscRef.current.style.transform = `translate3d(0, ${(p * railHeight).toFixed(1)}px, 0) rotate(${(p * 900).toFixed(1)}deg)`;
        railRef.current.style.opacity = sCurrent > 6.3 ? "0" : "1";
      }

      if (sCurrent <= 7.1) {
        drawFrame(sCurrent);
        updateOverlay(s0Ref.current, sCurrent, OVERLAY_TIMINGS.s0);
        updateOverlay(s1Ref.current, sCurrent, OVERLAY_TIMINGS.s1);
        updateOverlay(s2Ref.current, sCurrent, OVERLAY_TIMINGS.s2);
        updateOverlay(s3Ref.current, sCurrent, OVERLAY_TIMINGS.s3);
        updateOverlay(s4Ref.current, sCurrent, OVERLAY_TIMINGS.s4);
      }

      rafId = requestAnimationFrame(tick);
    }

    layout();
    rafId = requestAnimationFrame(tick);
    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", layout, { passive: true });
    document.fonts?.ready.then(layout).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
    };
  }, []);

  return (
    <>
      {/* Fixed Right-Edge Leash & Wax Sphere Progress Rail */}
      <div ref={railRef} className="ravel-rail" aria-hidden="true">
        <div className="ravel-rail-line" />
        <div ref={railDiscRef} className="ravel-rail-disc">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <circle cx="12" cy="12" r="10.5" fill="#c8101a" />
            <path d="M5 7 C9 9, 15 9, 19 7" fill="none" stroke="#7d070d" strokeWidth="1.3" />
            <path d="M3.5 11.5 C9 13.5, 15 13.5, 20.5 11.5" fill="none" stroke="#7d070d" strokeWidth="1.3" />
            <path d="M5 16.5 C9 18, 15 18, 19 16.5" fill="none" stroke="#7d070d" strokeWidth="1.3" />
            <path d="M8.5 3.5 C6.5 9, 6.5 15, 8.5 20.5" fill="none" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M15.5 3.5 C17.5 9, 17.5 15, 15.5 20.5" fill="none" stroke="#7d070d" strokeWidth="1.2" />
          </svg>
        </div>
      </div>

      {/* Pinned 700svh Scroll-Scrubbed Surf Film */}
      <div id="top" ref={wrapRef} className="ravel-film-wrap">
        <div className="ravel-stage">
          <canvas
            id="film"
            ref={canvasRef}
            role="img"
            aria-label="Una boya roja recorre dunas costeras, una ola azul cobalto y bancos de arena dorada trazando la línea del invento hasta revelar el equipo completo de surf"
          />

          {/* s0 */}
          <div
            id="s0"
            ref={s0Ref}
            className="ravel-say"
            style={{ visibility: "visible" }}
          >
            <div
              className="ravel-say-s0 absolute"
              style={{ left: "var(--pad)", top: "14%" }}
            >
              <h1
                className="ravel-h"
                style={{ fontSize: "clamp(48px, 7.2vw, 132px)" }}
              >
                <span className="ln">
                  <span>Todo empieza</span>
                </span>
                <span className="ln">
                  <span>con una ola.</span>
                </span>
              </h1>
              <p className="sub" style={{ marginTop: "0.9em", maxWidth: "24em" }}>
                <span className="ln">
                  <span>Guía de surf, volumen exacto y equipo real para España y Latam.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s1 */}
          <div id="s1" ref={s1Ref} className="ravel-say">
            <div
              className="ravel-say-s1 absolute"
              style={{ left: "45%", top: "34%" }}
            >
              <h2 className="big" style={{ color: "var(--cobalt)" }}>
                <span className="ln">
                  <span>Cobalto.</span>
                </span>
              </h2>
              <p className="sub text-[#ece0d8] drop-shadow-sm">
                <span className="ln">
                  <span>Neopreno cálido y elástico en agua fría.</span>
                </span>
              </p>
              <div data-fade="">
                <a href="#el-neopreno" className="more text-[#ece0d8]">
                  Ver el neopreno
                </a>
              </div>
            </div>
          </div>

          {/* s2 */}
          <div id="s2" ref={s2Ref} className="ravel-say">
            <div
              className="ravel-say-s2 absolute"
              style={{ left: "var(--pad)", top: "13%" }}
            >
              <h2 className="big" style={{ color: "var(--ochre)" }}>
                <span className="ln">
                  <span>Volumen.</span>
                </span>
              </h2>
              <p className="sub text-[#100d0c]">
                <span className="ln">
                  <span>Los litros exactos para remar sin agotarte.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s3 */}
          <div id="s3" ref={s3Ref} className="ravel-say">
            <div
              className="ravel-say-s3 absolute font-black tracking-[-0.055em] text-white"
              style={{
                left: "62%",
                top: "60%",
                fontSize: "clamp(34px, 4.6vw, 84px)",
                lineHeight: 0.88,
              }}
            >
              <span className="ln">
                <span>Espera.</span>
              </span>
            </div>
          </div>

          {/* s4 */}
          <div id="s4" ref={s4Ref} className="ravel-say">
            <h2
              className="ravel-say-s4-h2 ravel-h absolute flex items-center justify-between"
              style={{
                left: "var(--pad)",
                right: "calc(var(--pad) + 36px)",
                top: "11%",
                fontSize: "clamp(54px, 11vw, 200px)",
              }}
            >
              <span className="ln">
                <span>Una</span>
              </span>
              <span className="ln">
                <span>línea.</span>
              </span>
            </h2>

            <p
              className="ravel-say-s4-sub sub absolute text-[#100d0c]"
              style={{
                left: "var(--pad)",
                bottom: "36px",
                maxWidth: "14em",
              }}
            >
              <span className="ln">
                <span>Tu tabla, tus litros y todo el mar en equilibrio.</span>
              </span>
            </p>

            <div
              data-fade=""
              className="ravel-say-s4-btn absolute"
              style={{
                right: "calc(var(--pad) + 36px)",
                bottom: "32px",
              }}
            >
              <button
                type="button"
                onClick={scrollToCalculator}
                className="btn"
              >
                Calcular mis litros
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
