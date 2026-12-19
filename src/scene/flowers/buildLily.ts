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
 * Stargazer Lily: 6 recurved tepals with magenta-pink centers, crisp white rims,
 * dark crimson speckles, lime throat, and 6 orange-brown stamens.
 */
export function createLilyGeometry(): THREE.BufferGeometry {
  const b = new MeshBuilder();

  const throatGreen = rgb(164, 198, 94);
  const deepMagenta = rgb(206, 36, 118);
  const brightPink = rgb(242, 92, 162);
  const crispWhite = rgb(252, 245, 249);
  const darkSpot = rgb(118, 14, 58);

  const petalCount = 6;
  const ns = 14;
  const nu = 9;

  for (let p = 0; p < petalCount; p++) {
    const isInner = p % 2 === 0;
    const baseAngle = (p / petalCount) * TAU;
    const petalLen = isInner ? 1.08 : 1.02;
    const maxWidth = isInner ? 0.34 : 0.28;
    const liftOffset = isInner ? 0.04 : -0.02;
    const cosA = Math.cos(baseAngle);
    const sinA = Math.sin(baseAngle);

    b.addSheet(ns, nu, SEMANTIC_ID.LILY, (s, u) => {
      // Pointed lanceolate profile
      const widthProfile = Math.sin(Math.pow(s, 0.72) * Math.PI) * (1 - 0.12 * s);
      const halfW = maxWidth * widthProfile;

      // Graceful trumpet opening then graceful outward recurve near tips
      const radial = 0.06 + s * petalLen * (0.86 + 0.14 * smoothstep(0.4, 1.0, s));
      const arch =
        0.34 * Math.sin(s * Math.PI * 0.78) -
        0.26 * smoothstep(0.55, 1.0, s) +
        liftOffset * (1 - s);

      // Subtle central midrib crease + gentle wave on edges
      const cup = 0.055 * (1 - u * u) * Math.sin(s * Math.PI);
      const ruffle = 0.018 * Math.sin(s * 14 + p) * u * u * smoothstep(0.25, 0.9, s);

      const lx = radial;
      const ly = arch + cup + ruffle;
      const lz = u * halfW;

      const x = lx * cosA - lz * sinA;
      const z = lx * sinA + lz * cosA;

      // Stargazer color pattern: green throat -> intense magenta center -> snowy white rim
      const absU = Math.abs(u);
      const edgeBand = smoothstep(0.52, 0.92, absU) + smoothstep(0.84, 1.0, s) * 0.7;
      let col = mixRgb(deepMagenta, brightPink, smoothstep(0.15, 0.72, s));
      col = mixRgb(throatGreen, col, smoothstep(0.06, 0.26, s));
      col = mixRgb(col, crispWhite, Math.min(1, edgeBand));

      // Subtle dark pink speckles along lower-middle petal
      if (s > 0.18 && s < 0.68 && absU < 0.56) {
        const spotHash = Math.sin(s * 57.3 + u * 43.1 + p * 11.7) * Math.cos(s * 31.7 - u * 29.3);
        if (spotHash > 0.62) {
          col = mixRgb(col, darkSpot, 0.72);
        }
      }

      // Soft ambient shading near base
      col = scaleRgb(col, 0.82 + 0.22 * smoothstep(0.0, 0.5, s));

      return { x, y: ly, z, color: col };
    });
  }

  // 6 Stamens with burnt-orange pollen anthers
  const filBase = rgb(165, 202, 108);
  const filTip = rgb(232, 236, 198);
  const antherTop = rgb(214, 104, 34);
  const antherBot = rgb(148, 52, 16);

  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * TAU + Math.PI / 6;
    const ca = Math.cos(angle);
    const sa = Math.sin(angle);
    const pts: THREE.Vector3[] = [];
    const radii: number[] = [];
    const cols: ReturnType<typeof rgb>[] = [];

    for (let k = 0; k <= 5; k++) {
      const t = k / 5;
      const r = 0.04 + t * 0.34 + 0.08 * t * t;
      const y = 0.04 + t * 0.44 - 0.06 * t * t;
      pts.push(new THREE.Vector3(r * ca, y, r * sa));
      radii.push(0.015 * (1 - 0.35 * t));
      cols.push(mixRgb(filBase, filTip, t));
    }
    b.addTube(pts, radii, cols, 5, SEMANTIC_ID.LILY);

    const tip = pts[pts.length - 1];
    b.addEllipsoid(
      tip.x,
      tip.y + 0.015,
      tip.z,
      0.068,
      0.026,
      0.028,
      antherTop,
      antherBot,
      SEMANTIC_ID.LILY,
      5,
      6,
      0.35,
      angle
    );
  }

  // Central pistil
  const pistilPts = [
    new THREE.Vector3(0, 0.0, 0),
    new THREE.Vector3(0.02, 0.26, 0.01),
    new THREE.Vector3(0.04, 0.52, 0.02),
  ];
  b.addTube(
    pistilPts,
    [0.022, 0.016, 0.014],
    [rgb(132, 178, 86), rgb(164, 206, 114), rgb(208, 128, 162)],
    5,
    SEMANTIC_ID.LILY
  );
  b.addEllipsoid(0.04, 0.54, 0.02, 0.04, 0.032, 0.04, rgb(176, 62, 112), rgb(120, 36, 76), SEMANTIC_ID.LILY, 4, 6);

  addFlowerStem(b, 0.72, 0.032, 0.042, 0.03);
  return b.build();
}
