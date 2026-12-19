import * as THREE from 'three';
import { SEMANTIC_ID } from '../../config/gift';
import {
  MeshBuilder,
  TAU,
  addFlowerStem,
  mixRgb,
  rgb,
  scaleRgb,
  smoothstep,
} from './geometryUtils';

/**
 * Sunflower: dark-umber Fibonacci seed dome ringed by two staggered layers of golden ray petals.
 */
export function createSunflowerGeometry(): THREE.BufferGeometry {
  const b = new MeshBuilder();

  // Seed disk dome
  const diskCenter = rgb(62, 34, 18);
  const diskMid = rgb(104, 58, 22);
  const diskEdge = rgb(168, 102, 24);

  const rings = 9;
  const segs = 20;
  const diskRadius = 0.34;

  const startIdx = b.positions.length / 3;
  for (let r = 0; r <= rings; r++) {
    const frac = r / rings;
    const rad = frac * diskRadius;
    const y = 0.12 * Math.cos(frac * Math.PI * 0.5) + 0.015 * Math.sin(frac * 18);
    const col =
      frac < 0.65
        ? mixRgb(diskCenter, diskMid, frac / 0.65)
        : mixRgb(diskMid, diskEdge, (frac - 0.65) / 0.35);

    for (let j = 0; j <= segs; j++) {
      const a = (j / segs) * TAU;
      const jitter = 0.92 + 0.12 * Math.sin(r * 7.3 + j * 3.1);
      b.addVertex(
        rad * Math.cos(a),
        y,
        rad * Math.sin(a),
        scaleRgb(col, jitter),
        SEMANTIC_ID.SUNFLOWER
      );
    }
  }
  const stride = segs + 1;
  for (let r = 0; r < rings; r++) {
    for (let j = 0; j < segs; j++) {
      const a = startIdx + r * stride + j;
      const c1 = a + 1;
      const c2 = a + stride + 1;
      const d = a + stride;
      b.addQuad(a, d, c2, c1, false);
    }
  }

  // Two staggered layers of golden ray petals
  const petalBase = rgb(224, 134, 18);
  const petalMid = rgb(252, 198, 28);
  const petalTip = rgb(255, 228, 78);

  for (let layer = 0; layer < 2; layer++) {
    const count = 20;
    const angleOffset = layer * (Math.PI / count);
    const petalLen = layer === 0 ? 0.52 : 0.46;
    const lift = layer === 0 ? -0.02 : 0.035;

    for (let i = 0; i < count; i++) {
      const a = (i / count) * TAU + angleOffset;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const tiltVar = 0.03 * Math.sin(i * 2.7 + layer);

      b.addSheet(7, 5, SEMANTIC_ID.SUNFLOWER, (s, u) => {
        const w = 0.082 * Math.sin(Math.pow(s, 0.65) * Math.PI);
        const r = diskRadius * 0.88 + s * petalLen;
        const y =
          lift +
          0.07 * Math.sin(s * Math.PI * 0.85) -
          0.08 * smoothstep(0.6, 1.0, s) +
          tiltVar * s +
          0.018 * (1 - u * u);

        const lx = r;
        const lz = u * w;
        const col =
          s < 0.45
            ? mixRgb(petalBase, petalMid, s / 0.45)
            : mixRgb(petalMid, petalTip, (s - 0.45) / 0.55);

        return {
          x: lx * ca - lz * sa,
          y,
          z: lx * sa + lz * ca,
          color: scaleRgb(col, layer === 0 ? 0.94 : 1.04),
        };
      });
    }
  }

  addFlowerStem(b, 0.74, 0.038, 0.048, 0.02);
  return b.build();
}
