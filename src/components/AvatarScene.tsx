import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import type { AvatarStyle } from '../matrices/types';

const W = 200;
const H = 160;

const FONT: Record<string, readonly string[]> = {
  A: ['010', '101', '111', '101', '101'],
  B: ['110', '101', '110', '101', '110'],
  C: ['011', '100', '100', '100', '011'],
  D: ['110', '101', '101', '101', '110'],
  E: ['111', '100', '110', '100', '111'],
  F: ['111', '100', '110', '100', '100'],
  G: ['011', '100', '101', '101', '011'],
  H: ['101', '101', '111', '101', '101'],
  I: ['111', '010', '010', '010', '111'],
  J: ['001', '001', '001', '101', '010'],
  K: ['101', '101', '110', '101', '101'],
  L: ['100', '100', '100', '100', '111'],
  M: ['101', '111', '111', '101', '101'],
  N: ['101', '111', '111', '111', '101'],
  O: ['010', '101', '101', '101', '010'],
  P: ['110', '101', '110', '100', '100'],
  Q: ['010', '101', '101', '110', '011'],
  R: ['110', '101', '110', '101', '101'],
  S: ['011', '100', '010', '001', '110'],
  T: ['111', '010', '010', '010', '010'],
  U: ['101', '101', '101', '101', '111'],
  V: ['101', '101', '101', '101', '010'],
  W: ['101', '101', '111', '111', '101'],
  X: ['101', '101', '010', '101', '101'],
  Y: ['101', '101', '010', '010', '010'],
  Z: ['111', '001', '010', '100', '111'],
  '0': ['111', '101', '101', '101', '111'],
  '1': ['010', '110', '010', '010', '111'],
  '2': ['110', '001', '010', '100', '111'],
  '3': ['110', '001', '010', '001', '110'],
  '4': ['101', '101', '111', '001', '001'],
  '5': ['111', '100', '110', '001', '110'],
  '6': ['011', '100', '110', '101', '010'],
  '7': ['111', '001', '010', '010', '010'],
  '8': ['010', '101', '010', '101', '010'],
  '9': ['010', '101', '011', '001', '110'],
  '>': ['100', '010', '001', '010', '100'],
  _: ['000', '000', '000', '000', '111'],
  ':': ['000', '010', '000', '010', '000'],
  '/': ['001', '001', '010', '100', '100'],
  '-': ['000', '000', '111', '000', '000'],
  '.': ['000', '000', '000', '000', '010'],
  '#': ['101', '111', '101', '111', '101'],
  ' ': ['000', '000', '000', '000', '000'],
};

const PALETTE: Record<string, string> = {
  H: '#1b1c18',
  S: '#e7b38a',
  s: '#b87a5c',
  G: '#6cf7e7',
  g: '#0b1310',
  C: '#e8e3c9',
  c: '#9d9b85',
  P: '#1c3038',
  p: '#34525e',
  W: '#f0ead8',
  w: '#66766b',
};

const SPRITE = [
  '.....HHHHHHH............',
  '....HHHHHHHHHH..........',
  '...HHHHHHHHHHHH.........',
  '...HHHHSSSSSSSS.........',
  '...HHSSSSSSSSSS.........',
  '...HSSSSSSGGGGGS........',
  '...HSSSSSSGGGGSS........',
  '....SSSSSSSSSSS.........',
  '.....SSSSSSsss..........',
  '......SSSSs.............',
  '....CCCCCCCC............',
  '...CCCCCCCCCC...........',
  '..CCCCCCCCCCCCC.........',
  '..CCcCCCCCCCCCCCCC......',
  '..CCcCCCCCCCCCCCCSS.....',
  '..CCcCCCCCCCCc..........',
  '..CCcCCCCCCCCc..........',
  '..CCcCCCCCCCCc..........',
  '..cCCCCCCCCCCc..........',
  '...cCCCCCCCCCc..........',
  '...PPPPPPPPPPP..........',
  '...PPPPPPPPPPPPPPP......',
  '...PPPPPPPPPPPPPPp......',
  '...........PPPPPP.......',
  '...........PPPPPp.......',
  '...........PPPPPp.......',
  '...........PPPPPp.......',
  '...........PPPPPp.......',
  '...........WWWWWWWWW....',
  '...........wwwwwwwww....',
];

const COLORS = {
  bg: '#030906',
  wall: '#07140e',
  wallGrid: '#0b1f16',
  wallGridStrong: '#0f281c',
  roomLine: '#244a37',
  windowSky: '#010604',
  windowBlock: '#0b1f15',
  bar: '#1c3b2c',
  barHi: '#315c46',
  wallText: '#2e6248',
  wallTextDim: '#234c39',
  wallTextBright: '#b7ff4a',
  cyan: '#62f5e8',
  lime: '#b7ff4a',
  limeDim: '#7db83c',
  floor: '#07140e',
  floorLine: '#12271c',
  floorEdge: '#2b513c',
  deskTop: '#284536',
  deskHi: '#4d8067',
  deskDark: '#152a20',
  metal: '#1b3327',
  metalHi: '#315846',
  screenBg: '#03100a',
  screenBezel: '#0a1812',
  monitorFrame: '#1b3529',
  white: '#e9f5e4',
};

type Point = [number, number];

function hash(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function rect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}

function drawPixelText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  scale: number,
  color: string,
  alpha = 1,
): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  let cursor = x;

  for (const rawChar of text.toUpperCase()) {
    const glyph = FONT[rawChar] ?? FONT[' '];
    for (let row = 0; row < 5; row += 1) {
      for (let col = 0; col < 3; col += 1) {
        if (glyph[row][col] === '1') {
          ctx.fillRect(cursor + col * scale, y + row * scale, scale, scale);
        }
      }
    }
    cursor += 4 * scale;
  }

  ctx.restore();
}

function drawCable(
  ctx: CanvasRenderingContext2D,
  points: Point[],
  pulseAt: number | null,
  pulseColor = COLORS.lime,
): void {
  const segmentLengths: number[] = [];
  let total = 0;

  for (let i = 1; i < points.length; i += 1) {
    const dx = points[i][0] - points[i - 1][0];
    const dy = points[i][1] - points[i - 1][1];
    const length = Math.hypot(dx, dy);
    segmentLengths.push(length);
    total += length;
  }

  const pointAt = (u: number): Point => {
    let remaining = Math.max(0, Math.min(1, u)) * total;
    for (let i = 0; i < segmentLengths.length; i += 1) {
      if (remaining <= segmentLengths[i] || i === segmentLengths.length - 1) {
        const t = Math.min(1, remaining / Math.max(0.001, segmentLengths[i]));
        return [
          points[i][0] + (points[i + 1][0] - points[i][0]) * t,
          points[i][1] + (points[i + 1][1] - points[i][1]) * t,
        ];
      }
      remaining -= segmentLengths[i];
    }
    return points[points.length - 1];
  };

  const steps = 90;
  let previous: Point | null = null;

  for (let i = 0; i <= steps; i += 1) {
    const [x, y] = pointAt(i / steps);
    const rx = Math.round(x);
    const ry = Math.round(y);
    if (!previous || previous[0] !== rx || previous[1] !== ry) {
      rect(ctx, rx, ry, 2, 2, '#173023');
      rect(ctx, rx, ry, 1, 1, '#2e5a43');
      previous = [rx, ry];
    }
  }

  if (pulseAt !== null) {
    const [px, py] = pointAt(((pulseAt % 1) + 1) % 1);
    const rx = Math.round(px);
    const ry = Math.round(py);
    ctx.save();
    ctx.globalAlpha = 0.22;
    rect(ctx, rx - 2, ry - 2, 6, 6, pulseColor);
    ctx.restore();
    rect(ctx, rx - 1, ry - 1, 3, 3, pulseColor);
  }
}

function drawWindow(ctx: CanvasRenderingContext2D, t: number): void {
  // frame and glass
  rect(ctx, 12, 9, 84, 62, COLORS.roomLine);
  rect(ctx, 14, 11, 80, 58, '#12281d');
  rect(ctx, 17, 14, 74, 52, COLORS.windowSky);

  // distant 2D skyline
  const skyline = [0, 5, 3, 8, 2, 6, 0, 4, 7, 2, 5, 0, 6, 3, 9, 2, 5, 0];
  for (let i = 0; i < skyline.length; i += 1) {
    const h = skyline[i];
    if (h > 0) rect(ctx, 18 + i * 4, 65 - h, 4, h, COLORS.windowBlock);
  }
  rect(ctx, 17, 63, 74, 3, '#081a11');

  // rain confined to the glass
  ctx.save();
  ctx.beginPath();
  ctx.rect(17, 14, 74, 52);
  ctx.clip();

  for (let i = 0; i < 19; i += 1) {
    const x = 18 + i * 4;
    const speed = 13 + hash(i * 1.7 + 2) * 12;
    const phase = hash(i * 3.1 + 7) * 80;
    const headY = 6 + ((t * speed + phase) % 70);

    for (let tail = 3; tail >= 0; tail -= 1) {
      const y = headY - tail * 4;
      if (y > 10 && y < 68) {
        ctx.globalAlpha = tail === 0 ? 0.95 : 0.32 - tail * 0.075;
        rect(ctx, x, y, 2, 2, tail === 0 ? '#d6ff7a' : '#6fe05a');
        if (tail === 0) rect(ctx, x + 2, y + 2, 1, 1, '#d6ff7a');
      }
    }
  }
  ctx.restore();

  // cell bars
  for (const x of [25, 37, 49, 61, 73, 85]) {
    rect(ctx, x, 11, 3, 58, COLORS.bar);
    rect(ctx, x, 11, 1, 58, COLORS.barHi);
  }
  rect(ctx, 14, 34, 80, 3, '#173326');
  rect(ctx, 14, 34, 80, 1, '#254a38');

  // sill
  rect(ctx, 10, 7, 88, 3, '#2a523d');
  rect(ctx, 10, 7, 88, 1, '#3c6a52');
  rect(ctx, 10, 69, 88, 3, '#1d3c2d');
}

function drawWallText(
  ctx: CanvasRenderingContext2D,
  t: number,
  freedom: boolean,
  subjectName: string,
): void {
  if (freedom) {
    drawPixelText(ctx, 'OUT OF', 101, 14, 4, COLORS.wallTextBright);
    drawPixelText(ctx, 'BOUNDS', 101, 38, 4, COLORS.wallTextBright);
    rect(ctx, 101, 61, 92, 2, COLORS.cyan);
    drawPixelText(ctx, 'SIGNAL OPEN', 101, 66, 2, COLORS.cyan, 0.9);
    return;
  }

  const wallName = subjectName.toUpperCase().slice(0, 6);
  const wallWidth = (wallName.length * 4 - 1) * 4;
  drawPixelText(ctx, wallName, 101 + Math.floor((92 - wallWidth) / 2), 15, 4, COLORS.wallText);
  rect(ctx, 101, 38, 92, 2, COLORS.wallTextDim);
  drawPixelText(ctx, 'CONTAINED', 101, 44, 2, '#4a9872');
  drawPixelText(ctx, 'GRID 02D', 101, 60, 2, COLORS.wallTextDim);

  // status LED next to CONTAINED
  const blink = 0.45 + 0.45 * Math.sin(t * 3.2);
  ctx.save();
  ctx.globalAlpha = blink;
  rect(ctx, 177, 45, 4, 4, COLORS.lime);
  ctx.restore();
  rect(ctx, 178, 46, 2, 2, '#eaffc8');
}

function drawFloor(ctx: CanvasRenderingContext2D): void {
  rect(ctx, 6, 141, 188, 14, COLORS.floor);
  rect(ctx, 6, 141, 188, 2, COLORS.floorEdge);
  rect(ctx, 6, 143, 188, 1, '#0e2118');

  for (const y of [147, 152]) rect(ctx, 6, y, 188, 1, COLORS.floorLine);
  for (let x = 20; x < 194; x += 16) rect(ctx, x, 143, 1, 12, '#0c1f16');

  // soft shadow under the desk
  rect(ctx, 76, 139, 114, 2, '#040c08');
}

function drawCables(ctx: CanvasRenderingContext2D, t: number, freedom: boolean): void {
  if (freedom) {
    // snapped tether, sparking at the loose end
    drawCable(
      ctx,
      [
        [66, 5],
        [66, 18],
        [72, 32],
        [64, 46],
        [70, 60],
        [64, 74],
        [67, 84],
      ],
      null,
    );
    const flicker = 0.55 + 0.45 * Math.sin(t * 17);
    ctx.save();
    ctx.globalAlpha = 0.22 * flicker;
    rect(ctx, 63, 81, 8, 8, COLORS.cyan);
    ctx.globalAlpha = flicker;
    rect(ctx, 66, 84, 2, 2, COLORS.cyan);
    rect(ctx, 68, 86, 2, 2, COLORS.lime);
    rect(ctx, 64, 87, 1, 1, COLORS.lime);
    ctx.restore();
  } else {
    drawCable(
      ctx,
      [
        [66, 5],
        [66, 18],
        [72, 32],
        [64, 46],
        [70, 60],
        [64, 74],
        [68, 88],
        [63, 100],
        [67, 108],
      ],
      t * 0.26 + 0.15,
    );
    // plug seated on the collar
    rect(ctx, 65, 105, 6, 3, '#2c5742');
    rect(ctx, 67, 106, 2, 5, COLORS.limeDim);
  }

  // wall cable behind monitor
  drawCable(
    ctx,
    [
      [168, 88],
      [180, 84],
      [187, 72],
      [193, 58],
    ],
    null,
  );
  drawCable(
    ctx,
    [
      [116, 5],
      [116, 9],
      [123, 12],
      [132, 10],
    ],
    null,
  );
}

function drawChair(ctx: CanvasRenderingContext2D): void {
  // backrest
  rect(ctx, 51, 110, 8, 24, '#1d382b');
  rect(ctx, 51, 110, 2, 24, '#365e4a');
  rect(ctx, 51, 110, 8, 2, '#407158');
  rect(ctx, 54, 114, 3, 16, '#152c21');

  // seat
  rect(ctx, 52, 131, 24, 4, '#234234');
  rect(ctx, 52, 131, 24, 1, '#3c6a54');
  rect(ctx, 54, 135, 20, 2, '#13271d');

  // pole and base
  rect(ctx, 62, 137, 4, 4, '#2b4b3b');
  rect(ctx, 63, 137, 1, 4, '#47745d');
  rect(ctx, 53, 140, 22, 2, '#294a3a');
  rect(ctx, 53, 140, 22, 1, '#3c654f');
  rect(ctx, 53, 142, 4, 2, '#13261c');
  rect(ctx, 71, 142, 4, 2, '#13261c');
}

function drawMonitor(
  ctx: CanvasRenderingContext2D,
  t: number,
  levelId: number,
  solved: boolean,
  freedom: boolean,
  subjectName: string,
): void {
  // halo
  ctx.save();
  ctx.globalAlpha = 0.04;
  rect(ctx, 101, 74, 80, 54, COLORS.lime);
  ctx.globalAlpha = 0.07;
  rect(ctx, 108, 78, 66, 40, COLORS.lime);
  ctx.restore();

  // stand
  rect(ctx, 137, 116, 8, 4, '#183024');
  rect(ctx, 138, 116, 2, 4, '#335c48');
  rect(ctx, 129, 120, 24, 2, '#213d2f');
  rect(ctx, 129, 120, 24, 1, '#3a6650');

  // outer frame and bezel
  rect(ctx, 110, 80, 62, 36, COLORS.monitorFrame);
  rect(ctx, 110, 80, 62, 1, '#37624d');
  rect(ctx, 110, 80, 1, 36, '#2c513f');
  rect(ctx, 113, 83, 56, 27, COLORS.screenBezel);
  rect(ctx, 116, 86, 50, 24, COLORS.screenBg);

  // screen header
  rect(ctx, 116, 86, 50, 4, '#0d2118');
  rect(ctx, 118, 87, 2, 2, '#ff8748');
  rect(ctx, 121, 87, 2, 2, COLORS.limeDim);
  rect(ctx, 124, 87, 2, 2, '#3b6a55');

  const blinkOn = Math.floor(t * 2.2) % 2 === 0;
  const sectorText = `>SECTOR 0${levelId}`;
  const secondLine = freedom ? '>STATUS' : solved ? '>UNLOCKED' : '>SUBJECT';
  const subjectTag = subjectName.toUpperCase().slice(0, 11);
  const thirdLine = freedom ? (blinkOn ? 'FREE_' : 'FREE') : blinkOn ? `${subjectTag}_` : subjectTag;

  drawPixelText(ctx, sectorText, 118, 92, 1, '#4f966e');
  drawPixelText(ctx, secondLine, 118, 98, 1, solved || freedom ? '#7ccf95' : '#3f7a5d');
  drawPixelText(ctx, thirdLine, 118, 104, 1, freedom ? COLORS.cyan : COLORS.lime);

  // scanline shimmer on the glass
  ctx.save();
  ctx.globalAlpha = 0.07;
  for (let y = 88; y < 110; y += 2) rect(ctx, 116, y, 50, 1, '#b7ff4a');
  ctx.restore();
  const sweepY = 87 + Math.floor(((t * 7) % 22));
  ctx.save();
  ctx.globalAlpha = 0.12;
  rect(ctx, 116, sweepY, 50, 1, COLORS.lime);
  ctx.restore();

  // power LED
  const led = 0.5 + 0.5 * Math.sin(t * 4.5);
  ctx.save();
  ctx.globalAlpha = led;
  rect(ctx, 162, 111, 2, 2, COLORS.lime);
  ctx.restore();
}

function drawDesk(ctx: CanvasRenderingContext2D): void {
  // legs
  rect(ctx, 88, 126, 5, 15, COLORS.metal);
  rect(ctx, 88, 126, 1, 15, COLORS.metalHi);
  rect(ctx, 180, 126, 5, 15, COLORS.metal);
  rect(ctx, 180, 126, 1, 15, COLORS.metalHi);
  rect(ctx, 92, 136, 90, 2, '#183125');

  // drawer unit
  rect(ctx, 152, 126, 25, 14, '#102219');
  rect(ctx, 152, 126, 25, 1, '#234333');
  rect(ctx, 152, 132, 25, 1, '#1a3528');
  rect(ctx, 162, 129, 6, 1, '#5a9674');
  rect(ctx, 162, 135, 6, 1, '#5a9674');

  // tabletop
  rect(ctx, 78, 122, 110, 4, COLORS.deskTop);
  rect(ctx, 78, 122, 110, 1, COLORS.deskHi);
  rect(ctx, 78, 126, 110, 2, '#0c1d15');
  rect(ctx, 78, 128, 5, 13, '#152b20');

  // keyboard
  rect(ctx, 80, 119, 24, 3, '#193126');
  rect(ctx, 80, 119, 24, 1, '#35604a');
  for (let x = 82; x < 102; x += 3) rect(ctx, x, 120, 2, 1, '#0c1c14');
}

interface ResolvedAvatar {
  sprite: readonly string[];
  palette: Record<string, string>;
  blink: AvatarStyle['blink'] | null;
}

function resolveAvatar(style?: AvatarStyle): ResolvedAvatar {
  return {
    sprite: style?.sprite ?? SPRITE,
    palette: { ...PALETTE, ...(style?.palette ?? {}) },
    blink: style?.blink ?? null,
  };
}

function drawCharacter(
  ctx: CanvasRenderingContext2D,
  t: number,
  reducedMotion: boolean,
  freedom: boolean,
  avatar: ResolvedAvatar,
): void {
  const { sprite, palette, blink } = avatar;
  const x0 = 62;
  const bob = reducedMotion ? 0 : Math.floor(t * 2.1) % 2;
  const y0 = 108 + bob;

  for (let row = 0; row < sprite.length; row += 1) {
    const rowData = sprite[row];
    for (let col = 0; col < rowData.length; col += 1) {
      const key = rowData[col];
      if (key === '.') continue;
      rect(ctx, x0 + col, y0 + row, 1, 1, palette[key] ?? '#ff00ff');
    }
  }

  // blink for a couple of frames
  const isBlinking = !reducedMotion && !freedom ? t % 4.6 > 4.48 && t % 4.6 < 4.62 : false;
  if (isBlinking) {
    if (blink) {
      for (const lid of blink) rect(ctx, x0 + lid.x, y0 + lid.y, lid.w, 1, palette.S);
    } else {
      rect(ctx, x0 + 10, y0 + 5, 5, 1, palette.S);
      rect(ctx, x0 + 10, y0 + 6, 4, 1, palette.s);
    }
  }

  // tiny accent on the hoodie
  rect(ctx, x0 + 8, y0 + 12, 2, 1, COLORS.limeDim);
}

function drawDust(ctx: CanvasRenderingContext2D, t: number): void {
  ctx.save();
  for (let i = 0; i < 18; i += 1) {
    const baseX = 10 + hash(i * 2.3 + 5) * 178;
    const speed = 3 + hash(i * 1.1 + 3) * 5;
    const y = 140 - ((t * speed + hash(i * 4.7) * 136) % 136);
    const x = baseX + Math.sin(t * 0.7 + i * 1.9) * 4;
    ctx.globalAlpha = 0.12 + hash(i * 3.3) * 0.22;
    rect(ctx, x, y, 1, 1, i % 4 === 0 ? COLORS.cyan : COLORS.lime);
  }
  ctx.restore();
}

interface SceneOptions {
  levelId: number;
  solved: boolean;
  freedom: boolean;
  reducedMotion: boolean;
  subjectName: string;
  avatar: ResolvedAvatar;
}

function drawScene(ctx: CanvasRenderingContext2D, t: number, options: SceneOptions): void {
  const { levelId, solved, freedom, reducedMotion, subjectName, avatar } = options;

  rect(ctx, 0, 0, W, H, COLORS.bg);

  // room backdrop
  rect(ctx, 6, 5, 188, 150, COLORS.wall);

  // 2D grid wallpaper
  for (let x = 18; x < 194; x += 16) rect(ctx, x, 6, 1, 135, COLORS.wallGrid);
  for (let y = 17; y < 141; y += 16) rect(ctx, 7, y, 186, 1, COLORS.wallGrid);
  rect(ctx, 6, 5, 188, 4, '#0a1a12');

  drawWindow(ctx, reducedMotion ? 2.4 : t);
  drawWallText(ctx, reducedMotion ? 2.4 : t, freedom, subjectName);
  drawFloor(ctx);

  // wall/floor seam
  rect(ctx, 6, 139, 188, 2, '#1f3e2e');
  rect(ctx, 6, 139, 188, 1, '#325c47');

  drawCables(ctx, t, freedom);
  drawChair(ctx);
  drawDesk(ctx);
  drawMonitor(ctx, reducedMotion ? 2.4 : t, levelId, solved, freedom, subjectName);
  drawCharacter(ctx, t, reducedMotion, freedom, avatar);
  drawDust(ctx, reducedMotion ? 2.4 : t);

  // room border
  rect(ctx, 6, 5, 188, 1, COLORS.roomLine);
  rect(ctx, 6, 154, 188, 1, COLORS.roomLine);
  rect(ctx, 6, 5, 1, 150, COLORS.roomLine);
  rect(ctx, 193, 5, 1, 150, COLORS.roomLine);

  // corner ticks
  rect(ctx, 3, 2, 12, 2, COLORS.limeDim);
  rect(ctx, 3, 2, 2, 12, COLORS.limeDim);
  rect(ctx, 185, 2, 12, 2, COLORS.limeDim);
  rect(ctx, 195, 2, 2, 12, COLORS.limeDim);
  rect(ctx, 3, 156, 12, 2, COLORS.limeDim);
  rect(ctx, 3, 146, 2, 12, COLORS.limeDim);
  rect(ctx, 185, 156, 12, 2, COLORS.limeDim);
  rect(ctx, 195, 146, 2, 12, COLORS.limeDim);

  // small level marker, bottom-left of the room
  ctx.save();
  ctx.globalAlpha = 0.85;
  drawPixelText(ctx, `0${levelId}`, 83, 146, 1, COLORS.limeDim);
  drawPixelText(ctx, `SECTOR`, 93, 146, 1, '#3a6d54');
  ctx.restore();
}

interface AvatarSceneProps {
  levelId: number;
  solved: boolean;
  freedom: boolean;
  subjectName: string;
  avatar?: AvatarStyle;
}

export function AvatarScene({ levelId, solved, freedom, subjectName, avatar }: AvatarSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = false;
    const options: SceneOptions = {
      levelId,
      solved,
      freedom,
      reducedMotion,
      subjectName,
      avatar: resolveAvatar(avatar),
    };

    if (reducedMotion) {
      drawScene(ctx, 2.4, options);
      return;
    }

    let raf = 0;
    let last = 0;
    let time = 2.4;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 1000 / 12) return;
      const delta = Math.min((now - last) / 1000, 0.2);
      last = now;
      time += delta;
      drawScene(ctx, time, options);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [levelId, solved, freedom, reducedMotion, subjectName, avatar]);

  return (
    <canvas
      ref={canvasRef}
      className="avatar-canvas"
      width={W}
      height={H}
      role="img"
      aria-label={
        freedom
          ? `Pixel art of ${subjectName} standing free inside the 2D containment cell, tether unplugged.`
          : `Pixel art of ${subjectName} trapped in a 2D containment cell, tethered to the ceiling and working at a terminal.`
      }
    />
  );
}
