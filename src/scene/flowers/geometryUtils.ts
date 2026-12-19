import * as THREE from 'three';
import type { SemanticIdValue } from '../../config/gift';

export const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
export const TAU = Math.PI * 2;

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export function rgb(r255: number, g255: number, b255: number): RGB {
  return { r: r255 / 255, g: g255 / 255, b: b255 / 255 };
}

export function mixRgb(a: RGB, b: RGB, t: number): RGB {
  const k = clamp(t, 0, 1);
  return {
    r: a.r + (b.r - a.r) * k,
    g: a.g + (b.g - a.g) * k,
    b: a.b + (b.b - a.b) * k,
  };
}

export function scaleRgb(c: RGB, factor: number): RGB {
  return {
    r: clamp(c.r * factor, 0, 1),
    g: clamp(c.g * factor, 0, 1),
    b: clamp(c.b * factor, 0, 1),
  };
}

export class MeshBuilder {
  positions: number[] = [];
  colors: number[] = [];
  semanticIds: number[] = [];
  indices: number[] = [];

  addVertex(x: number, y: number, z: number, color: RGB, semanticId: SemanticIdValue): number {
    const idx = this.positions.length / 3;
    this.positions.push(x, y, z);
    this.colors.push(color.r, color.g, color.b);
    this.semanticIds.push(semanticId);
    return idx;
  }

  addQuad(a: number, b: number, c: number, d: number, doubleSided = false): void {
    this.indices.push(a, b, c, a, c, d);
    if (doubleSided) {
      this.indices.push(a, c, b, a, d, c);
    }
  }

  addTriangle(a: number, b: number, c: number): void {
    this.indices.push(a, b, c);
  }

  /**
   * Builds a curved surface grid of (ns x nu) vertices and stitches quads.
   * vertexFn(s in [0..1], u in [-1..1]) returns position + vertex color.
   */
  addSheet(
    ns: number,
    nu: number,
    semanticId: SemanticIdValue,
    vertexFn: (s: number, u: number) => { x: number; y: number; z: number; color: RGB }
  ): void {
    const startIdx = this.positions.length / 3;
    for (let i = 0; i < ns; i++) {
      const s = ns > 1 ? i / (ns - 1) : 0;
      for (let j = 0; j < nu; j++) {
        const u = nu > 1 ? (j / (nu - 1)) * 2 - 1 : 0;
        const v = vertexFn(s, u);
        this.addVertex(v.x, v.y, v.z, v.color, semanticId);
      }
    }

    for (let i = 0; i < ns - 1; i++) {
      for (let j = 0; j < nu - 1; j++) {
        const a = startIdx + i * nu + j;
        const b = a + 1;
        const c = startIdx + (i + 1) * nu + (j + 1);
        const d = startIdx + (i + 1) * nu + j;
        this.addQuad(a, b, c, d, false);
      }
    }
  }

  /**
   * Adds a tapered tube along a 3D spine path (used for stems, stamens, lavender spikes).
   */
  addTube(
    points: THREE.Vector3[],
    radii: number[],
    colors: RGB[],
    radialSegments: number,
    semanticId: SemanticIdValue
  ): void {
    if (points.length < 2) return;
    const startIdx = this.positions.length / 3;
    const tangent = new THREE.Vector3();
    const normal = new THREE.Vector3();
    const binormal = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const altUp = new THREE.Vector3(1, 0, 0);

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      if (i === 0) {
        tangent.subVectors(points[1], points[0]).normalize();
      } else if (i === points.length - 1) {
        tangent.subVectors(points[i], points[i - 1]).normalize();
      } else {
        tangent.subVectors(points[i + 1], points[i - 1]).normalize();
      }

      const ref = Math.abs(tangent.dot(up)) > 0.92 ? altUp : up;
      normal.crossVectors(tangent, ref).normalize();
      binormal.crossVectors(tangent, normal).normalize();

      const r = radii[i];
      const col = colors[i];
      for (let j = 0; j < radialSegments; j++) {
        const angle = (j / radialSegments) * TAU;
        const ca = Math.cos(angle) * r;
        const sa = Math.sin(angle) * r;
        this.addVertex(
          p.x + normal.x * ca + binormal.x * sa,
          p.y + normal.y * ca + binormal.y * sa,
          p.z + normal.z * ca + binormal.z * sa,
          col,
          semanticId
        );
      }
    }

    for (let i = 0; i < points.length - 1; i++) {
      for (let j = 0; j < radialSegments; j++) {
        const nextJ = (j + 1) % radialSegments;
        const a = startIdx + i * radialSegments + j;
        const b = startIdx + i * radialSegments + nextJ;
        const c = startIdx + (i + 1) * radialSegments + nextJ;
        const d = startIdx + (i + 1) * radialSegments + j;
        this.addQuad(a, b, c, d, false);
      }
    }
  }

  /**
   * Adds a faceted ellipsoid (for pollen anthers, flower disks, hydrangea beads).
   */
  addEllipsoid(
    cx: number,
    cy: number,
    cz: number,
    rx: number,
    ry: number,
    rz: number,
    colorTop: RGB,
    colorBottom: RGB,
    semanticId: SemanticIdValue,
    latSegs = 6,
    lonSegs = 8,
    rotZ = 0,
    rotY = 0
  ): void {
    const startIdx = this.positions.length / 3;
    const cosZ = Math.cos(rotZ);
    const sinZ = Math.sin(rotZ);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);

    for (let i = 0; i <= latSegs; i++) {
      const v = i / latSegs;
      const phi = v * Math.PI;
      const sinP = Math.sin(phi);
      const cosP = Math.cos(phi);
      const col = mixRgb(colorTop, colorBottom, v);

      for (let j = 0; j <= lonSegs; j++) {
        const theta = (j / lonSegs) * TAU;
        let x = rx * sinP * Math.cos(theta);
        let y = ry * cosP;
        let z = rz * sinP * Math.sin(theta);

        // Rotate Z then Y
        const x1 = x * cosZ - y * sinZ;
        const y1 = x * sinZ + y * cosZ;
        const x2 = x1 * cosY + z * sinY;
        const z2 = -x1 * sinY + z * cosY;

        this.addVertex(cx + x2, cy + y1, cz + z2, col, semanticId);
      }
    }

    const row = lonSegs + 1;
    for (let i = 0; i < latSegs; i++) {
      for (let j = 0; j < lonSegs; j++) {
        const a = startIdx + i * row + j;
        const b = a + 1;
        const c = a + row + 1;
        const d = a + row;
        this.addQuad(a, d, c, b, false);
      }
    }
  }

  build(): THREE.BufferGeometry {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3));
    geometry.setAttribute('aSemanticId', new THREE.Float32BufferAttribute(this.semanticIds, 1));
    geometry.setIndex(this.indices);
    geometry.computeVertexNormals();
    return geometry;
  }
}

/**
 * Creates a clearly visible curved green stem with two small stem leaves under each flower head
 * so blooms feel naturally rooted both inside the bouquet wrap and standing in the garden.
 */
export function addFlowerStem(
  builder: MeshBuilder,
  length: number,
  radiusTop = 0.042,
  radiusBottom = 0.054,
  bendX = 0.05
): void {
  const stemLen = Math.max(1.22, Math.min(1.42, length * 1.85));
  const segs = 10;
  const pts: THREE.Vector3[] = [];
  const radii: number[] = [];
  const cols: RGB[] = [];
  const topCol = rgb(104, 168, 82);
  const midCol = rgb(64, 128, 56);
  const botCol = rgb(38, 86, 38);

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    pts.push(
      new THREE.Vector3(
        Math.sin(t * Math.PI * 0.85) * bendX * 1.4,
        -t * stemLen,
        Math.cos(t * Math.PI * 0.7) * Math.abs(bendX) * 0.45
      )
    );
    radii.push(lerp(radiusTop * 1.25, radiusBottom * 1.25, t));
    cols.push(t < 0.5 ? mixRgb(topCol, midCol, t * 2) : mixRgb(midCol, botCol, (t - 0.5) * 2));
  }
  builder.addTube(pts, radii, cols, 6, 10 as SemanticIdValue);

  // Two small alternating stem leaves emerging halfway down the stem
  const leafDark = rgb(44, 102, 46);
  const leafLight = rgb(102, 168, 78);
  const leafMounts = [
    { t: 0.34, angle: 0.45, len: 0.42, wid: 0.13 },
    { t: 0.58, angle: -2.4, len: 0.38, wid: 0.12 },
  ];

  for (const m of leafMounts) {
    const idx = Math.min(segs, Math.round(m.t * segs));
    const base = pts[idx];
    const ca = Math.cos(m.angle);
    const sa = Math.sin(m.angle);
    builder.addSheet(6, 5, 10 as SemanticIdValue, (s, u) => {
      const w = m.wid * Math.sin(Math.pow(s, 0.65) * Math.PI);
      const lx = s * m.len;
      const ly = s * 0.16 - 0.08 * smoothstep(0.5, 1.0, s);
      const lz = u * w;
      return {
        x: base.x + lx * ca - lz * sa,
        y: base.y + ly,
        z: base.z + lx * sa + lz * ca,
        color: mixRgb(leafDark, leafLight, smoothstep(0.1, 0.9, s)),
      };
    });
  }
}
