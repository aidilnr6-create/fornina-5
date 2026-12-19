import * as THREE from 'three';
import { GIFT_CONFIG, SEMANTIC_ID } from '../../config/gift';

export const ATLAS_CHARS = ' abcdefghijklmnopqrstuvwxyz[]_0123456789.*+:-';
export const ATLAS_COLS = 8;
export const ATLAS_ROWS = 6;
const MAX_TOKEN_LEN = 24;
const SEMANTIC_COUNT = 12;

export interface GlyphAtlasBundle {
  atlasTexture: THREE.CanvasTexture;
  tokenTexture: THREE.DataTexture;
  tokenLengths: number[];
  dispose: () => void;
}

/**
 * Generates a crisp monospace bitmap glyph atlas and a lookup DataTexture
 * mapping each semantic object ID to its repeating word characters.
 */
export function createGlyphAtlas(): GlyphAtlasBundle {
  const cellW = 36;
  const cellH = 54;
  const canvas = document.createElement('canvas');
  canvas.width = ATLAS_COLS * cellW;
  canvas.height = ATLAS_ROWS * cellH;

  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 34px "JetBrains Mono", "Consolas", "Courier New", monospace';

    for (let i = 0; i < ATLAS_CHARS.length; i++) {
      const col = i % ATLAS_COLS;
      const row = Math.floor(i / ATLAS_COLS);
      const cx = col * cellW + cellW * 0.5;
      const cy = row * cellH + cellH * 0.52;
      ctx.fillText(ATLAS_CHARS[i], cx, cy);
    }
  }

  const atlasTexture = new THREE.CanvasTexture(canvas);
  atlasTexture.flipY = false;
  atlasTexture.minFilter = THREE.LinearFilter;
  atlasTexture.magFilter = THREE.LinearFilter;
  atlasTexture.generateMipmaps = false;
  atlasTexture.needsUpdate = true;

  // Map semantic IDs (0..11) to their configured lowercase mosaic token strings
  const tokenById: string[] = new Array(SEMANTIC_COUNT).fill(' ');
  tokenById[SEMANTIC_ID.PAPER] = GIFT_CONFIG.mosaicTokens.paper.toLowerCase();
  tokenById[SEMANTIC_ID.RIBBON] = GIFT_CONFIG.mosaicTokens.ribbon.toLowerCase();
  tokenById[SEMANTIC_ID.LILY] = GIFT_CONFIG.mosaicTokens.lily.toLowerCase();
  tokenById[SEMANTIC_ID.ROSE] = GIFT_CONFIG.mosaicTokens.rose.toLowerCase();
  tokenById[SEMANTIC_ID.SUNFLOWER] = GIFT_CONFIG.mosaicTokens.sunflower.toLowerCase();
  tokenById[SEMANTIC_ID.TULIP] = GIFT_CONFIG.mosaicTokens.tulip.toLowerCase();
  tokenById[SEMANTIC_ID.DAISY] = GIFT_CONFIG.mosaicTokens.daisy.toLowerCase();
  tokenById[SEMANTIC_ID.LAVENDER] = GIFT_CONFIG.mosaicTokens.lavender.toLowerCase();
  tokenById[SEMANTIC_ID.HYDRANGEA] = GIFT_CONFIG.mosaicTokens.hydrangea.toLowerCase();
  tokenById[SEMANTIC_ID.FOLIAGE] = GIFT_CONFIG.mosaicTokens.foliage.toLowerCase();
  tokenById[SEMANTIC_ID.BUTTERFLY] = GIFT_CONFIG.mosaicTokens.butterfly.toLowerCase();

  const data = new Uint8Array(MAX_TOKEN_LEN * SEMANTIC_COUNT * 4);
  const tokenLengths: number[] = new Array(SEMANTIC_COUNT).fill(1);

  for (let id = 0; id < SEMANTIC_COUNT; id++) {
    const raw = tokenById[id] || ' ';
    const len = Math.max(1, Math.min(MAX_TOKEN_LEN, raw.length));
    tokenLengths[id] = len;

    for (let x = 0; x < MAX_TOKEN_LEN; x++) {
      const ch = raw[x % len];
      const glyphIndex = Math.max(0, ATLAS_CHARS.indexOf(ch));
      const offset = (id * MAX_TOKEN_LEN + x) * 4;
      data[offset] = glyphIndex;
      data[offset + 1] = 0;
      data[offset + 2] = 0;
      data[offset + 3] = 255;
    }
  }

  const tokenTexture = new THREE.DataTexture(
    data,
    MAX_TOKEN_LEN,
    SEMANTIC_COUNT,
    THREE.RGBAFormat,
    THREE.UnsignedByteType
  );
  tokenTexture.flipY = false;
  tokenTexture.minFilter = THREE.NearestFilter;
  tokenTexture.magFilter = THREE.NearestFilter;
  tokenTexture.generateMipmaps = false;
  tokenTexture.needsUpdate = true;

  return {
    atlasTexture,
    tokenTexture,
    tokenLengths,
    dispose: () => {
      atlasTexture.dispose();
      tokenTexture.dispose();
    },
  };
}
