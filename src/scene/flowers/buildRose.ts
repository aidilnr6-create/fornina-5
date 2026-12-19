import * as THREE from 'three';
import { SEMANTIC_ID } from '../../config/gift';
import {
  GOLDEN_ANGLE,
  MeshBuilder,
  type RGB,
  TAU,
  addFlowerStem,
  mixRgb,
  rgb,
  scaleRgb,
  smoothstep,
} from './geometryUtils';

export type RosePalette = 'blush' | 'crimson' | 'cream';

const ROSE_PALETTES: Record<RosePalette, { dark: RGB; mid: RGB; light: RGB }> = {
  blush: {
    dark: rgb(138, 48, 72),
    mid: rgb(208, 108, 134),
    light: rgb(248, 198, 210),
  },
  crimson: {
    dark: rgb(92, 12, 28),
    mid: rgb(186, 26, 56),
    light: rgb(242, 84, 112),
  },
  cream: {
    dark: rgb(166, 124, 96),
    mid: rgb(224, 194, 168),
    light: rgb(252, 240, 224),
  },
};

/**
 * Spiraled 3D Rose with golden-angle phyllotaxis petals, progressive lean, and curled rims.
 */
export function createRoseGeometry(palette: RosePalette = 'blush'): THREE.BufferGeometry {
  const b = new MeshBuilder();
  const { dark, mid, light } = ROSE_PALETTES[palette];

  const petals = 19;
  const roseSize = 0.62;
  const ns = 8;
  const nu = 8;

  for (let k = 0; k < petals; k++) {
    const q = k / (petals - 1);
    const reach = roseSize * (0.82 + 0.34 * q);
    const span = 1.32 - 0.46 * q;
    const lean = ((5 + 62 * Math.pow(q, 1.15)) * Math.PI) / 180;
    const sinLean = Math.sin(lean);
    const cosLean = Math.cos(lean);

    b.addSheet(ns, nu, SEMANTIC_ID.ROSE, (sNorm, u) => {
      const s = 0.22 + sNorm * 0.78;
      const curl = 0.52 * q * smoothstep(0.58, 1.0, s);
      const edge = 1.0 - 0.22 * Math.pow(Math.abs(u), 2.5);

      let radius = 0.03 + 0.1 * q + reach * s * edge * sinLean * 0.84 + 0.11 * curl;
      radius += 0.025 * u * (1 - 0.4 * q);

      const height =
        reach * s * edge * cosLean * (1.0 - 0.1 * q) - 0.095 * curl + 0.055 * (1 - q);

      const angle = GOLDEN_ANGLE * k + u * span;
      const x = radius * Math.cos(angle);
      const z = radius * Math.sin(angle);

      const tone = smoothstep(0.32, 1.0, s) * (0.72 + 0.28 * q) + 0.06 * Math.sin(k * 2.1);
      let col = tone < 0.55 ? mixRgb(dark, mid, tone / 0.55) : mixRgb(mid, light, (tone - 0.55) / 0.45);
      // Slight rim highlight on curled edge
      col = mixRgb(col, light, 0.25 * smoothstep(0.82, 1.0, s) * q);
      col = scaleRgb(col, 0.78 + 0.28 * q + 0.12 * s);

      return { x, y: height, z, color: col };
    });
  }

  // Green calyx cup underneath the rose
  const calyxDark = rgb(44, 88, 42);
  const calyxLight = rgb(88, 138, 68);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    b.addSheet(5, 4, SEMANTIC_ID.FOLIAGE, (s, u) => {
      const w = 0.11 * (1 - s * 0.85);
      const r = 0.05 + s * 0.34;
      const y = -0.02 + Math.sin(s * Math.PI * 0.6) * 0.06 - s * 0.08;
      const lx = r;
      const lz = u * w;
      return {
        x: lx * ca - lz * sa,
        y,
        z: lx * sa + lz * ca,
        color: mixRgb(calyxDark, calyxLight, s),
      };
    });
  }

  addFlowerStem(b, 0.68, 0.028, 0.038, -0.025);
  return b.build();
}
