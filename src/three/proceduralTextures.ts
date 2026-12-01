import * as THREE from 'three';
import type { HandbagProduct } from '../data/handbags';

export interface ProceduralTextureSet {
  bodyMap: THREE.CanvasTexture;
  collarMap: THREE.CanvasTexture | null;
  strapMap: THREE.CanvasTexture | null;
  fabricNormalBump: THREE.CanvasTexture;
  laceAlphaMap: THREE.CanvasTexture;
  woodMap: THREE.CanvasTexture;
  shadowMap: THREE.CanvasTexture;
  dispose: () => void;
}

function configureColorTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy: number,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function drawWovenGrain(ctx: CanvasRenderingContext2D, size: number, alpha = 0.05) {
  ctx.save();
  ctx.fillStyle = `rgba(0,0,0,${alpha})`;
  for (let y = 0; y < size; y += 4) {
    ctx.fillRect(0, y, size, 1);
  }
  for (let x = 0; x < size; x += 4) {
    ctx.fillRect(x, 0, 1, size);
  }
  ctx.restore();
}

function createGinghamCanvas(
  baseHex: string,
  stripeAHex: string,
  stripeBHex: string,
  accentLineHex?: string,
): HTMLCanvasElement {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  const cell = 64;
  ctx.globalAlpha = 0.45;
  ctx.fillStyle = stripeAHex;
  for (let i = 0; i < size; i += cell * 2) {
    ctx.fillRect(i, 0, cell, size);
    ctx.fillRect(0, i, size, cell);
  }

  ctx.globalAlpha = 0.55;
  ctx.fillStyle = stripeBHex;
  for (let i = cell; i < size; i += cell * 2) {
    ctx.fillRect(i, 0, cell * 0.45, size);
    ctx.fillRect(0, i, size, cell * 0.45);
  }

  if (accentLineHex) {
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = accentLineHex;
    for (let i = 0; i < size; i += cell) {
      ctx.fillRect(i + cell * 0.46, 0, 4, size);
      ctx.fillRect(0, i + cell * 0.46, size, 4);
    }
  }

  ctx.globalAlpha = 1;
  drawWovenGrain(ctx, size, 0.04);
  return canvas;
}

function createPlaidCanvas(
  palette: 'sky-plaid' | 'navy-tartan',
): HTMLCanvasElement {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  if (palette === 'sky-plaid') {
    // Matches the baby-blue, cream, and espresso-brown plaid bag
    ctx.fillStyle = '#F2EEE4';
    ctx.fillRect(0, 0, size, size);

    const step = 128;
    for (let x = 0; x < size; x += step) {
      // Baby blue bands
      ctx.fillStyle = 'rgba(130, 188, 212, 0.65)';
      ctx.fillRect(x, 0, 44, size);
      ctx.fillRect(0, x, size, 44);

      // Espresso bands
      ctx.fillStyle = 'rgba(42, 26, 22, 0.82)';
      ctx.fillRect(x + 56, 0, 26, size);
      ctx.fillRect(0, x + 56, size, 26);

      // Fine warm hairline
      ctx.fillStyle = 'rgba(42, 26, 22, 0.55)';
      ctx.fillRect(x + 96, 0, 6, size);
      ctx.fillRect(0, x + 96, size, 6);
    }
  } else {
    // Midnight navy & cream tartan
    ctx.fillStyle = '#1B253A';
    ctx.fillRect(0, 0, size, size);

    const step = 128;
    for (let x = 0; x < size; x += step) {
      ctx.fillStyle = 'rgba(235, 229, 214, 0.88)';
      ctx.fillRect(x + 20, 0, 12, size);
      ctx.fillRect(0, x + 20, size, 12);

      ctx.fillStyle = 'rgba(235, 229, 214, 0.72)';
      ctx.fillRect(x + 40, 0, 6, size);
      ctx.fillRect(0, x + 40, size, 6);

      ctx.fillStyle = 'rgba(14, 19, 32, 0.55)';
      ctx.fillRect(x + 68, 0, 32, size);
      ctx.fillRect(0, x + 68, size, 32);

      ctx.fillStyle = 'rgba(220, 212, 194, 0.6)';
      ctx.fillRect(x + 108, 0, 5, size);
      ctx.fillRect(0, x + 108, size, 5);
    }
  }

  drawWovenGrain(ctx, size, 0.05);
  return canvas;
}

function createPolkaCanvas(
  bgHex: string,
  dotHex: string,
  dotRadius: number,
  spacing: number,
): HTMLCanvasElement {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = dotHex;
  const cols = Math.ceil(size / spacing) + 1;
  const rows = Math.ceil(size / spacing) + 1;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const offsetX = row % 2 === 0 ? 0 : spacing * 0.5;
      const cx = (col * spacing + offsetX) % size;
      const cy = row * spacing;
      // Draw wrapped circles for seamless tiling
      for (const dx of [-size, 0, size]) {
        for (const dy of [-size, 0, size]) {
          ctx.beginPath();
          ctx.arc(cx + dx, cy + dy, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  drawWovenGrain(ctx, size, 0.03);
  return canvas;
}

function createBumpCanvas(): HTMLCanvasElement {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? '#969696' : '#6c6c6c';
    ctx.fillRect(0, y, size, 2);
  }
  for (let x = 0; x < size; x += 4) {
    ctx.fillStyle = x % 8 === 0 ? 'rgba(170,170,170,0.45)' : 'rgba(90,90,90,0.45)';
    ctx.fillRect(x, 0, 2, size);
  }
  return canvas;
}

function createLaceAlphaCanvas(): HTMLCanvasElement {
  const w = 512;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, w, h);

  // Top solid band
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, 46);

  // Scalloped eyelet arches
  const scallops = 16;
  const step = w / scallops;
  for (let i = 0; i < scallops; i++) {
    const cx = i * step + step / 2;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, 56, step * 0.48, 0, Math.PI, false);
    ctx.fill();

    // Eyelet holes
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(cx, 62, step * 0.16, 0, Math.PI * 2);
    ctx.fill();
  }

  return canvas;
}

function createWoodCanvas(baseHex: string): HTMLCanvasElement {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(20, 10, 6, 0.28)';
  for (let i = 0; i < 42; i++) {
    const y = (i / 42) * size;
    ctx.lineWidth = 1.5 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(
      size * 0.33,
      y + Math.sin(i * 0.7) * 8,
      size * 0.66,
      y - Math.cos(i * 0.5) * 8,
      size,
      y,
    );
    ctx.stroke();
  }
  return canvas;
}

function createShadowCanvas(): HTMLCanvasElement {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.06,
    size / 2,
    size / 2,
    size * 0.48,
  );
  grad.addColorStop(0, 'rgba(62, 0, 12, 0.48)');
  grad.addColorStop(0.55, 'rgba(62, 0, 12, 0.16)');
  grad.addColorStop(1, 'rgba(62, 0, 12, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

export function createTexturesForHandbag(
  bag: HandbagProduct,
  maxAnisotropy: number,
): ProceduralTextureSet {
  const { modelConfig } = bag;

  let bodyCanvas: HTMLCanvasElement;
  let repeatX = 2.4;
  let repeatY = 1.6;

  switch (modelConfig.patternType) {
    case 'butter-gingham':
      bodyCanvas = createGinghamCanvas('#F6F1E2', '#DFC98B', '#D3B773', '#FFFFFF');
      repeatX = 2.8;
      repeatY = 1.8;
      break;
    case 'espresso-polka':
      bodyCanvas = createPolkaCanvas('#F5F2EA', '#3C2119', 15, 74);
      repeatX = 2.2;
      repeatY = 1.4;
      break;
    case 'sky-plaid':
      bodyCanvas = createPlaidCanvas('sky-plaid');
      repeatX = 2.6;
      repeatY = 1.7;
      break;
    case 'navy-tartan':
      bodyCanvas = createPlaidCanvas('navy-tartan');
      repeatX = 2.6;
      repeatY = 1.7;
      break;
    case 'ivory-polka':
      bodyCanvas = createPolkaCanvas('#F9FAFC', '#251C19', 9, 88);
      repeatX = 2.1;
      repeatY = 1.3;
      break;
  }

  const bodyMap = configureColorTexture(bodyCanvas, maxAnisotropy, repeatX, repeatY);

  let collarMap: THREE.CanvasTexture | null = null;
  if (modelConfig.collarPattern) {
    const collarCanvas = createPlaidCanvas(modelConfig.collarPattern);
    collarMap = configureColorTexture(collarCanvas, maxAnisotropy, 3.0, 0.65);
  }

  let strapMap: THREE.CanvasTexture | null = null;
  if (modelConfig.strapType === 'pattern') {
    strapMap = configureColorTexture(bodyCanvas, maxAnisotropy, 4.5, 0.35);
  }

  const bumpCanvas = createBumpCanvas();
  const fabricNormalBump = new THREE.CanvasTexture(bumpCanvas);
  fabricNormalBump.wrapS = THREE.RepeatWrapping;
  fabricNormalBump.wrapT = THREE.RepeatWrapping;
  fabricNormalBump.repeat.set(10, 8);
  fabricNormalBump.anisotropy = maxAnisotropy;
  fabricNormalBump.needsUpdate = true;

  const laceAlphaMap = new THREE.CanvasTexture(createLaceAlphaCanvas());
  laceAlphaMap.wrapS = THREE.RepeatWrapping;
  laceAlphaMap.wrapT = THREE.ClampToEdgeWrapping;
  laceAlphaMap.repeat.set(4, 1);
  laceAlphaMap.needsUpdate = true;

  const woodMap = configureColorTexture(
    createWoodCanvas(modelConfig.hardwareColor),
    maxAnisotropy,
    1,
    1,
  );

  const shadowMap = new THREE.CanvasTexture(createShadowCanvas());
  shadowMap.colorSpace = THREE.SRGBColorSpace;
  shadowMap.needsUpdate = true;

  return {
    bodyMap,
    collarMap,
    strapMap,
    fabricNormalBump,
    laceAlphaMap,
    woodMap,
    shadowMap,
    dispose: () => {
      bodyMap.dispose();
      collarMap?.dispose();
      strapMap?.dispose();
      fabricNormalBump.dispose();
      laceAlphaMap.dispose();
      woodMap.dispose();
      shadowMap.dispose();
    },
  };
}
