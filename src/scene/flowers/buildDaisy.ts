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
 * Daisy / Chamomile: bright sunny-gold button center surrounded by 18 crisp white petals.
 */
export function createDaisyGeometry(): THREE.BufferGeometry {
  const b = new MeshBuilder();

  b.addEllipsoid(
    0,
    0.05,
    0,
    0.16,
    0.095,
    0.16,
    rgb(255, 214, 52),
    rgb(212, 146, 18),
    SEMANTIC_ID.DAISY,
    6,
    10
  );

  const petalCount = 18;
  const baseCream = rgb(238, 232, 206);
  const pureWhite = rgb(254, 254, 255);

  for (let i = 0; i < petalCount; i++) {
    const a = (i / petalCount) * TAU;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const droop = 0.035 * Math.sin(i * 3.1);

    b.addSheet(6, 5, SEMANTIC_ID.DAISY, (s, u) => {
      const w = 0.056 * Math.sin(Math.pow(s, 0.58) * Math.PI);
      const r = 0.13 + s * 0.42;
      const y = 0.05 + 0.04 * Math.sin(s * Math.PI * 0.7) - 0.055 * smoothstep(0.55, 1.0, s) + droop * s;
      const lx = r;
      const lz = u * w;
      const col = scaleRgb(mixRgb(baseCream, pureWhite, smoothstep(0.05, 0.45, s)), 0.94 + 0.06 * s);
      return {
        x: lx * ca - lz * sa,
        y,
        z: lx * sa + lz * ca,
        color: col,
      };
    });
  }

  addFlowerStem(b, 0.68, 0.022, 0.028, -0.02);
  return b.build();
}
