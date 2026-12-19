import * as THREE from 'three';
import { SEMANTIC_ID } from '../../config/gift';
import {
  MeshBuilder,
  TAU,
  clamp,
  mixRgb,
  rgb,
  scaleRgb,
  smoothstep,
} from './geometryUtils';

function interpStops(q: number, stops: number[], values: number[]): number {
  if (q <= stops[0]) return values[0];
  const last = stops.length - 1;
  if (q >= stops[last]) return values[last];
  for (let i = 0; i < last; i++) {
    if (q >= stops[i] && q <= stops[i + 1]) {
      const t = (q - stops[i]) / (stops[i + 1] - stops[i]);
      return values[i] + (values[i + 1] - values[i]) * t;
    }
  }
  return values[last];
}

/**
 * Multi-layered ruffled dusty-pink wrapping paper cone + sculpted satin ribbon bow & tails.
 * Mirrors the gathered waist, corner folds, and bright pink rim of the reference bouquet.
 */
export function createBouquetWrapGeometry(): {
  paperGeometry: THREE.BufferGeometry;
  ribbonGeometry: THREE.BufferGeometry;
  stemsGeometry: THREE.BufferGeometry;
} {
  const paperBuilder = new MeshBuilder();
  const paperDark = rgb(134, 78, 98);
  const paperLight = rgb(228, 176, 194);
  const paperRim = rgb(255, 226, 232);

  // Stops along q in [0..1]: bottom skirt flare -> gathered ribbon waist (0.19) -> wide upper paper fan
  const stops = [0.0, 0.09, 0.19, 0.34, 0.62, 0.86, 1.0];
  const radii = [0.72, 0.64, 0.35, 0.68, 1.36, 2.08, 2.34];
  const heights = [-3.12, -2.72, -2.12, -1.38, -0.35, 0.56, 1.06];

  const layers = [
    { corners: 5, turn: 0.18, gap: 0.0 },
    { corners: 6, turn: 0.72, gap: 0.12 },
  ];

  const ns = 38;
  const na = 88;

  for (let layerIdx = 0; layerIdx < layers.length; layerIdx++) {
    const { corners, turn, gap } = layers[layerIdx];
    const startIdx = paperBuilder.positions.length / 3;

    for (let i = 0; i < ns; i++) {
      const s = i / (ns - 1);
      for (let j = 0; j <= na; j++) {
        const a = (j / na) * TAU;
        const wedge = Math.abs((((a / TAU) * corners + turn) % 1 + 1) % 1 * 2 - 1);
        const q = s * (0.84 + (0.24 - 0.04 * layerIdx) * Math.pow(wedge, 1.2));
        const fold =
          Math.sin(a * corners * 3 + 1.4 * layerIdx) +
          0.5 * Math.sin(a * corners * 5 + 2.0);

        let r = interpStops(q, stops, radii) + gap * smoothstep(0.2, 0.82, q);
        r =
          r *
          (1 +
            0.042 * fold * smoothstep(0.02, 0.35, q) * (1 - 0.42 * q) +
            0.05 * fold * smoothstep(0.16, 0.0, q));

        // Dip the front cleanly so front blooms AND their green stems entering the throat stay visible
        const frontDip = -0.62 * smoothstep(0.38, 1.0, q) * Math.max(0, Math.cos(a));
        const y =
          interpStops(q, stops, heights) -
          0.08 * layerIdx * smoothstep(0.3, 0.9, q) +
          frontDip;

        const x = r * Math.sin(a);
        const z = r * Math.cos(a);

        const waistShadow = 0.42 * Math.exp(-Math.pow((q - 0.19) / 0.065, 2));
        const tone = clamp(
          0.58 + 0.11 * fold + 0.24 * smoothstep(0.32, 1.0, s) - waistShadow,
          0,
          1
        );
        let col = mixRgb(paperDark, paperLight, tone);
        col = mixRgb(col, paperRim, 0.72 * smoothstep(0.94, 0.995, s));

        paperBuilder.addVertex(x, y, z, col, SEMANTIC_ID.PAPER);
      }
    }

    const stride = na + 1;
    for (let i = 0; i < ns - 1; i++) {
      for (let j = 0; j < na; j++) {
        const v0 = startIdx + i * stride + j;
        const v1 = v0 + 1;
        const v2 = v0 + stride + 1;
        const v3 = v0 + stride;
        paperBuilder.addQuad(v0, v1, v2, v3, false);
      }
    }
  }

  // Sculpted satin ribbon at the waist (y = -2.18)
  const ribbonBuilder = new MeshBuilder();
  const ribbonShadow = rgb(166, 146, 156);
  const ribbonMid = rgb(224, 210, 218);
  const ribbonSheen = rgb(252, 246, 250);
  const waistY = -2.12;

  // 1. Satin collar wrapped around the gathered waist
  const collarSegs = 40;
  const collarH = 0.22;
  const collarStart = ribbonBuilder.positions.length / 3;
  for (let i = 0; i <= 4; i++) {
    const v = i / 4;
    const y = waistY + (v - 0.5) * collarH;
    const bulge = 0.03 * Math.sin(v * Math.PI);
    const col = mixRgb(ribbonShadow, ribbonSheen, 0.35 + 0.55 * Math.sin(v * Math.PI));
    for (let j = 0; j <= collarSegs; j++) {
      const a = (j / collarSegs) * TAU;
      const r = 0.42 + bulge + 0.015 * Math.sin(a * 4);
      ribbonBuilder.addVertex(r * Math.sin(a), y, r * Math.cos(a), col, SEMANTIC_ID.RIBBON);
    }
  }
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < collarSegs; j++) {
      const a = collarStart + i * (collarSegs + 1) + j;
      ribbonBuilder.addQuad(a, a + 1, a + collarSegs + 2, a + collarSegs + 1, false);
    }
  }

  // 2. Central knot at front of waist (+Z)
  ribbonBuilder.addEllipsoid(
    0,
    waistY,
    0.52,
    0.16,
    0.15,
    0.13,
    ribbonSheen,
    ribbonShadow,
    SEMANTIC_ID.RIBBON,
    6,
    8
  );

  // 3. Twin fuller satin bow loops (left and right)
  for (const side of [-1, 1]) {
    ribbonBuilder.addSheet(20, 7, SEMANTIC_ID.RIBBON, (s, u) => {
      const theta = s * TAU;
      const loopR = 0.56;
      const lx = side * (0.1 + loopR * Math.sin(theta * 0.5) * (1 + 0.16 * Math.sin(theta)));
      const ly = waistY + 0.25 * Math.sin(theta) * (0.72 + 0.28 * Math.sin(s * Math.PI));
      const lz = 0.52 + 0.18 * Math.sin(theta * 0.5) + 0.08 * Math.cos(theta);
      const bandW = 0.15 * (0.52 + 0.48 * Math.sin(s * Math.PI));

      const sheen = 0.42 + 0.58 * Math.pow(Math.sin(s * Math.PI), 0.7);
      const col = scaleRgb(mixRgb(ribbonMid, ribbonSheen, sheen), 0.96 + 0.08 * (1 - Math.abs(u)));
      return {
        x: lx,
        y: ly + u * bandW * 0.65,
        z: lz + u * bandW * 0.75,
        color: col,
      };
    });
  }

  // 4. Two gracefully trailing ribbon tails hanging below the knot
  const tails = [
    { side: -1, len: 1.18, spread: 0.56, wave: 0.12 },
    { side: 1, len: 1.04, spread: 0.44, wave: -0.1 },
  ];
  for (const tail of tails) {
    ribbonBuilder.addSheet(16, 6, SEMANTIC_ID.RIBBON, (s, u) => {
      const bandW = 0.12 * (1 + 0.18 * s);
      const x = tail.side * (0.08 + s * tail.spread + Math.sin(s * 4.5) * 0.05) + u * bandW;
      const y = waistY - 0.04 - s * tail.len;
      const z = 0.54 + Math.sin(s * 3.8) * tail.wave + s * 0.1;
      const col = mixRgb(ribbonMid, ribbonSheen, 0.42 + 0.5 * Math.cos(s * 3.2) * 0.5 + 0.25);
      return { x, y, z, color: scaleRgb(col, 0.96 + 0.08 * (1 - Math.abs(u))) };
    });
  }

  // 5. Hand-tied central bundle of 30 green stems:
  //    fans upward into the flower dome, gathers tightly at the satin ribbon waist,
  //    and emerges cleanly out the bottom of the wrapping paper skirt.
  const stemsBuilder = new MeshBuilder();
  const stemUpperCol = rgb(104, 174, 82);
  const stemMidCol = rgb(62, 128, 56);
  const stemCutCol = rgb(138, 186, 98);

  const stemCount = 30;
  for (let i = 0; i < stemCount; i++) {
    const frac = i / stemCount;
    const angle = frac * TAU + (i % 3) * 0.17;
    const ringBias = i < 12 ? 0.45 : 0.92;
    const topR = (0.38 + (i % 5) * 0.24) * ringBias;
    const waistR = 0.08 + (i % 4) * 0.055;
    const botR = 0.22 + (i % 5) * 0.085;
    const twist = 0.48; // classic florist spiral tie

    const topY = 0.65 + (i % 4) * 0.26;
    // Keep every stem end inside the paper skirt (paper bottom sits at y = -3.12)
    // so no green stem tips poke out below the bouquet.
    const botY = -2.92 - (i % 4) * 0.04;

    const pts: THREE.Vector3[] = [];
    const stemRadii: number[] = [];
    const stemCols: ReturnType<typeof rgb>[] = [];
    const segs = 10;

    for (let k = 0; k <= segs; k++) {
      const t = k / segs; // 0 = bottom cut end, 1 = top inside flower dome
      const y = botY + (topY - botY) * t;
      const a = angle + (t - 0.34) * twist;

      let r: number;
      if (t < 0.34) {
        const lt = t / 0.34;
        r = botR + (waistR - botR) * smoothstep(0, 1, lt);
      } else {
        const ut = (t - 0.34) / 0.66;
        r = waistR + (topR - waistR) * Math.pow(ut, 1.15);
      }

      pts.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
      stemRadii.push(0.052 - 0.012 * t);
      if (t < 0.14) {
        stemCols.push(mixRgb(stemCutCol, stemMidCol, t / 0.14));
      } else {
        stemCols.push(mixRgb(stemMidCol, stemUpperCol, smoothstep(0.25, 0.95, t)));
      }
    }

    stemsBuilder.addTube(pts, stemRadii, stemCols, 6, SEMANTIC_ID.FOLIAGE);
  }

  return {
    paperGeometry: paperBuilder.build(),
    ribbonGeometry: ribbonBuilder.build(),
    stemsGeometry: stemsBuilder.build(),
  };
}
