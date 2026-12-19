import * as THREE from 'three';
import { SEMANTIC_ID } from '../../config/gift';
import {
  MeshBuilder,
  type RGB,
  TAU,
  addFlowerStem,
  mixRgb,
  rgb,
  scaleRgb,
  smoothstep,
} from './geometryUtils';

export type TulipPalette = 'coral' | 'lilac';

const TULIP_PALETTES: Record<TulipPalette, { base: RGB; mid: RGB; rim: RGB }> = {
  coral: {
    base: rgb(252, 206, 152),
    mid: rgb(242, 102, 114),
    rim: rgb(255, 166, 174),
  },
  lilac: {
    base: rgb(238, 224, 246),
    mid: rgb(186, 112, 224),
    rim: rgb(232, 186, 250),
  },
};

/**
 * Tulip: 6 cupped ovate petals arranged in 2 overlapping whorls forming an elegant goblet.
 */
export function createTulipGeometry(palette: TulipPalette = 'coral'): THREE.BufferGeometry {
  const b = new MeshBuilder();
  const { base, mid, rim } = TULIP_PALETTES[palette];

  for (let layer = 0; layer < 2; layer++) {
    const count = 3;
    const angleOffset = layer * (Math.PI / 3);
    const radialScale = layer === 0 ? 0.92 : 1.05;
    const heightScale = layer === 0 ? 0.72 : 0.68;

    for (let i = 0; i < count; i++) {
      const a = (i / count) * TAU + angleOffset;

      b.addSheet(10, 9, SEMANTIC_ID.TULIP, (s, u) => {
        // Classic tulip goblet silhouette: swells wide around mid-height then tapers gently inward
        const profile = Math.sin(Math.pow(s, 0.62) * Math.PI);
        const radius =
          (0.05 + 0.28 * Math.pow(Math.sin(s * Math.PI * 0.78), 0.85)) * radialScale +
          0.025 * (1 - u * u) * profile;
        const height = s * heightScale - 0.03 * (1 - Math.cos(u * 1.1)) * smoothstep(0.6, 1.0, s);
        const angularWidth = 0.86 * (0.35 + 0.65 * profile);
        const theta = a + u * angularWidth;

        let col =
          s < 0.35
            ? mixRgb(base, mid, s / 0.35)
            : mixRgb(mid, rim, smoothstep(0.35, 1.0, s));
        col = scaleRgb(col, 0.86 + 0.18 * (1 - Math.abs(u) * 0.4));

        return {
          x: radius * Math.cos(theta),
          y: height,
          z: radius * Math.sin(theta),
          color: col,
        };
      });
    }
  }

  addFlowerStem(b, 0.76, 0.03, 0.036, 0.035);
  return b.build();
}
