import * as THREE from 'three';
import { SEMANTIC_ID } from '../../config/gift';
import {
  GOLDEN_ANGLE,
  MeshBuilder,
  mixRgb,
  rgb,
  scaleRgb,
  smoothstep,
} from './geometryUtils';

/**
 * Lavender: slender green spike crowned with tiered whorls of violet-lavender florets.
 */
export function createLavenderGeometry(): THREE.BufferGeometry {
  const b = new MeshBuilder();

  // Tall slender green stem reaching deep into the bouquet throat
  const stemPts: THREE.Vector3[] = [];
  const stemRadii: number[] = [];
  const stemCols: ReturnType<typeof rgb>[] = [];
  const stemBot = rgb(44, 92, 46);
  const stemTop = rgb(112, 168, 98);

  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    stemPts.push(new THREE.Vector3(Math.sin(t * 2.1) * 0.05, -1.55 + t * 2.35, Math.cos(t * 1.4) * 0.03));
    stemRadii.push(0.042 * (1 - 0.45 * t));
    stemCols.push(mixRgb(stemBot, stemTop, t));
  }
  b.addTube(stemPts, stemRadii, stemCols, 6, SEMANTIC_ID.FOLIAGE);

  // Clustered lavender florets tapering gracefully to the apex
  const deepViolet = rgb(104, 62, 176);
  const midLavender = rgb(164, 118, 236);
  const softLilac = rgb(216, 188, 255);

  const totalBuds = 34;
  for (let i = 0; i < totalBuds; i++) {
    const t = i / (totalBuds - 1);
    const y = 0.04 + t * 0.78;
    const taper = 1 - 0.62 * smoothstep(0.45, 1.0, t);
    const angle = i * GOLDEN_ANGLE * 1.3;
    const offsetR = (0.048 + 0.03 * (i % 3 === 0 ? 1 : 0.4)) * taper;
    const bx = Math.sin((t * 0.65 + 0.35) * 2.1) * 0.04 + Math.cos(angle) * offsetR;
    const bz = Math.cos((t * 0.65 + 0.35) * 1.4) * 0.02 + Math.sin(angle) * offsetR;

    const topCol = mixRgb(midLavender, softLilac, 0.35 + 0.55 * t);
    const botCol = scaleRgb(mixRgb(deepViolet, midLavender, t * 0.6), 0.9);
    const budSize = (0.068 + 0.018 * Math.sin(i * 1.7)) * taper;

    b.addEllipsoid(
      bx,
      y,
      bz,
      budSize * 0.76,
      budSize * 1.25,
      budSize * 0.76,
      topCol,
      botCol,
      SEMANTIC_ID.LAVENDER,
      4,
      5,
      0.32 * Math.cos(angle),
      angle
    );
  }

  return b.build();
}
