import * as THREE from 'three';
import { SEMANTIC_ID } from '../../config/gift';
import { MeshBuilder, mixRgb, rgb, scaleRgb, smoothstep } from './geometryUtils';

/**
 * Botanical leaf spray (3 curving emerald & sage leaves) for bouquet framing and garden base.
 */
export function createFoliageGeometry(): THREE.BufferGeometry {
  const b = new MeshBuilder();

  const deepGreen = rgb(24, 72, 34);
  const richGreen = rgb(52, 118, 56);
  const highlightGreen = rgb(104, 166, 84);

  const leaves = [
    { angle: 0, len: 0.92, wid: 0.28, pitch: 0.32, yOff: 0 },
    { angle: 0.68, len: 0.72, wid: 0.22, pitch: 0.42, yOff: -0.05 },
    { angle: -0.68, len: 0.72, wid: 0.22, pitch: 0.42, yOff: -0.05 },
  ];

  for (const leaf of leaves) {
    const ca = Math.cos(leaf.angle);
    const sa = Math.sin(leaf.angle);

    b.addSheet(9, 7, SEMANTIC_ID.FOLIAGE, (s, u) => {
      const w = leaf.wid * Math.sin(Math.pow(s, 0.68) * Math.PI);
      const lx = s * leaf.len;
      const ly =
        leaf.yOff +
        Math.sin(s * Math.PI * 0.8) * 0.16 +
        s * leaf.pitch -
        0.18 * smoothstep(0.55, 1.0, s) +
        0.03 * Math.abs(u);
      const lz = u * w;

      const x = lx * ca - lz * sa;
      const z = lx * sa + lz * ca;

      const vein = 1 - smoothstep(0.0, 0.28, Math.abs(u));
      let col = mixRgb(deepGreen, richGreen, smoothstep(0.05, 0.75, s));
      col = mixRgb(col, highlightGreen, vein * 0.35 + smoothstep(0.7, 1.0, s) * 0.25);
      col = scaleRgb(col, 0.85 + 0.18 * (1 - Math.abs(u) * 0.5));

      return { x, y: ly, z, color: col };
    });
  }

  return b.build();
}
