import * as THREE from 'three';
import { SEMANTIC_ID } from '../../config/gift';
import {
  GOLDEN_ANGLE,
  MeshBuilder,
  TAU,
  addFlowerStem,
  mixRgb,
  rgb,
  scaleRgb,
} from './geometryUtils';

/**
 * Hydrangea / Forget-me-not cluster: spherical dome of tiny 4-petaled sky-blue & periwinkle florets.
 */
export function createHydrangeaGeometry(): THREE.BufferGeometry {
  const b = new MeshBuilder();

  const deepBlue = rgb(78, 126, 224);
  const skyBlue = rgb(138, 192, 252);
  const periwinkle = rgb(162, 152, 246);
  const paleCenter = rgb(242, 248, 255);

  const floretCount = 32;
  const clusterRadius = 0.42;

  const up = new THREE.Vector3(0, 1, 0);
  const dir = new THREE.Vector3();
  const right = new THREE.Vector3();
  const fwd = new THREE.Vector3();

  for (let i = 0; i < floretCount; i++) {
    // Fibonacci hemisphere distribution
    const frac = (i + 0.5) / floretCount;
    const phi = Math.acos(1 - frac * 0.88);
    const theta = i * GOLDEN_ANGLE;

    dir.set(
      Math.sin(phi) * Math.cos(theta),
      Math.cos(phi),
      Math.sin(phi) * Math.sin(theta)
    ).normalize();

    const ref = Math.abs(dir.dot(up)) > 0.94 ? new THREE.Vector3(1, 0, 0) : up;
    right.crossVectors(dir, ref).normalize();
    fwd.crossVectors(right, dir).normalize();

    const cx = dir.x * clusterRadius;
    const cy = dir.y * clusterRadius * 0.82 + 0.14;
    const cz = dir.z * clusterRadius;

    const tintMix = (Math.sin(i * 2.3) + 1) * 0.5;
    const baseCol = mixRgb(skyBlue, periwinkle, tintMix * 0.65);
    const edgeCol = mixRgb(deepBlue, baseCol, 0.5 + 0.4 * dir.y);
    const spin = i * 0.7;

    // 4-petaled tiny star floret
    for (let p = 0; p < 4; p++) {
      const a = (p / 4) * TAU + spin;
      const ca = Math.cos(a);
      const sa = Math.sin(a);

      const pLen = 0.135;
      const pWid = 0.068;

      const v0 = b.addVertex(cx, cy, cz, paleCenter, SEMANTIC_ID.HYDRANGEA);
      const midR = pLen * 0.58;
      const tipLift = -0.02;

      const addLocal = (lx: number, ly: number, lz: number, c: ReturnType<typeof rgb>) => {
        const rx = lx * ca - lz * sa;
        const rz = lx * sa + lz * ca;
        return b.addVertex(
          cx + right.x * rx + dir.x * ly + fwd.x * rz,
          cy + right.y * rx + dir.y * ly + fwd.y * rz,
          cz + right.z * rx + dir.z * ly + fwd.z * rz,
          c,
          SEMANTIC_ID.HYDRANGEA
        );
      };

      const vL = addLocal(midR, 0.015, -pWid, scaleRgb(baseCol, 0.96));
      const vT = addLocal(pLen, tipLift, 0, edgeCol);
      const vR = addLocal(midR, 0.015, pWid, scaleRgb(baseCol, 1.04));

      b.addQuad(v0, vL, vT, vR, false);
    }
  }

  addFlowerStem(b, 0.65, 0.03, 0.04, -0.02);
  return b.build();
}
