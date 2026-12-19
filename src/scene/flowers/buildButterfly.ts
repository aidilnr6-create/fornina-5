import * as THREE from 'three';
import { SEMANTIC_ID } from '../../config/gift';
import { MeshBuilder, mixRgb, rgb, scaleRgb, smoothstep } from './geometryUtils';

export interface ButterflyRig {
  group: THREE.Group;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
}

function createWingGeometry(side: -1 | 1): THREE.BufferGeometry {
  const b = new MeshBuilder();

  const innerCyan = rgb(86, 204, 255);
  const morphoBlue = rgb(24, 118, 248);
  const deepCobalt = rgb(14, 52, 162);
  const darkMargin = rgb(14, 22, 46);
  const rimDot = rgb(228, 244, 255);

  // Upper forewing
  b.addSheet(10, 10, SEMANTIC_ID.BUTTERFLY, (s, u) => {
    // s: outward span [0..1], u: back-to-front chord [-1..1]
    const span = 0.62 * s;
    const chord = (0.14 + 0.3 * Math.sin(Math.pow(s, 0.65) * Math.PI)) * (0.65 + 0.35 * s);
    const x = side * span;
    const z = -0.04 - s * 0.22 - u * chord * 0.85;
    const y = 0.04 * Math.sin(s * Math.PI) + 0.015 * (1 - u * u);

    const edgeDist = Math.max(s, Math.abs(u) * 0.92);
    let col = mixRgb(innerCyan, morphoBlue, smoothstep(0.12, 0.68, s));
    col = mixRgb(col, deepCobalt, smoothstep(0.62, 0.86, edgeDist));
    col = mixRgb(col, darkMargin, smoothstep(0.84, 0.98, edgeDist));

    // Tiny white Morpho spots near outer margin
    if (s > 0.84 && s < 0.95 && Math.abs(Math.sin(u * 10.0)) > 0.88) {
      col = rimDot;
    }

    return { x, y, z, color: scaleRgb(col, 1.05) };
  });

  // Lower hindwing
  b.addSheet(9, 8, SEMANTIC_ID.BUTTERFLY, (s, u) => {
    const span = 0.44 * s;
    const chord = 0.24 * Math.sin(Math.pow(s, 0.68) * Math.PI);
    const x = side * span * 0.92;
    const z = 0.12 + s * 0.24 + u * chord * 0.72;
    const y = 0.02 * Math.sin(s * Math.PI);

    const edgeDist = Math.max(s, Math.abs(u) * 0.9);
    let col = mixRgb(innerCyan, morphoBlue, smoothstep(0.15, 0.68, s));
    col = mixRgb(col, deepCobalt, smoothstep(0.64, 0.86, edgeDist));
    col = mixRgb(col, darkMargin, smoothstep(0.85, 0.98, edgeDist));

    return { x, y, z, color: scaleRgb(col, 1.02) };
  });

  return b.build();
}

function createBodyGeometry(): THREE.BufferGeometry {
  const b = new MeshBuilder();
  const bodyTop = rgb(36, 56, 98);
  const bodyBot = rgb(14, 20, 38);
  b.addEllipsoid(0, 0, 0, 0.042, 0.042, 0.24, bodyTop, bodyBot, SEMANTIC_ID.BUTTERFLY, 5, 6);
  b.addEllipsoid(0, 0.01, -0.25, 0.045, 0.04, 0.045, rgb(58, 128, 224), bodyBot, SEMANTIC_ID.BUTTERFLY, 4, 5);
  return b.build();
}

export function createButterflyRig(material: THREE.Material): ButterflyRig {
  const group = new THREE.Group();
  // Inner model is authored with the head toward -Z; flip it so Object3D.lookAt()
  // (which aims +Z at the target) flies the butterfly head-first.
  const model = new THREE.Group();
  model.rotation.y = Math.PI;

  const body = new THREE.Mesh(createBodyGeometry(), material);
  const leftWing = new THREE.Mesh(createWingGeometry(-1), material);
  const rightWing = new THREE.Mesh(createWingGeometry(1), material);

  model.add(body, leftWing, rightWing);
  group.add(model);
  return { group, leftWing, rightWing };
}

/** Wings rest in a raised V so the Morpho reads as a butterfly from eye level, not edge-on. */
export const BUTTERFLY_BASE_TILT = 0.86;
export const BUTTERFLY_FLAP_AMPLITUDE = 0.34;
