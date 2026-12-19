import * as THREE from 'three';
import { GOLDEN_ANGLE, TAU, clamp } from './flowers/geometryUtils';

export type FlowerSpeciesKey =
  | 'lily'
  | 'roseBlush'
  | 'roseCrimson'
  | 'roseCream'
  | 'sunflower'
  | 'tulipCoral'
  | 'tulipLilac'
  | 'daisy'
  | 'lavender'
  | 'hydrangea'
  | 'foliage';

export interface Pose {
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
  scale: number;
}

export interface FloralActor {
  mesh: THREE.Mesh;
  species: FlowerSpeciesKey;
  inBouquet: boolean;
  stagger: number;
  swaySeed: number;
  bouquetPose: Pose;
  gardenPose: Pose;
  heartPose: Pose;
  fromPose: Pose;
  arcLift: number;
}

const DOME_CENTER = new THREE.Vector3(0, 0.16, 0);
// Flower dome is spread sideways and kept low so the blooms sit right on the paper rim
// (paper rim sits at y 0.70..1.06, radius 2.10..2.54) instead of hovering above it.
const DOME_RADIAL_SCALE = 1.42;
const DOME_VERTICAL_SCALE = 0.92;
const UP = new THREE.Vector3(0, 1, 0);

function seededRand(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function orientAlongDirection(dir: THREE.Vector3, spin: number): THREE.Quaternion {
  const q = new THREE.Quaternion().setFromUnitVectors(UP, dir.clone().normalize());
  const spinQ = new THREE.Quaternion().setFromAxisAngle(dir.clone().normalize(), spin);
  return spinQ.multiply(q);
}

function rawHeartXY(t: number): { x: number; y: number } {
  const sinT = Math.sin(t);
  return {
    x: 16 * sinT * sinT * sinT,
    y: 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t),
  };
}

/**
 * Builds an arc-length lookup table along the heart curve so flowers space
 * evenly along the cheeks, upper lobes, and tip with zero gaps.
 */
function createUniformHeartSampler(): (u: number, radialMul: number, scale: number) => THREE.Vector3 {
  const samples = 512;
  const cumLen = new Float32Array(samples + 1);
  let prev = rawHeartXY(0);
  cumLen[0] = 0;

  for (let i = 1; i <= samples; i++) {
    const t = (i / samples) * TAU;
    const cur = rawHeartXY(t);
    cumLen[i] = cumLen[i - 1] + Math.hypot(cur.x - prev.x, cur.y - prev.y);
    prev = cur;
  }
  const totalLen = cumLen[samples];

  return (u: number, radialMul: number, scale: number) => {
    const wrapped = ((u % 1) + 1) % 1;
    const targetLen = wrapped * totalLen;
    let lo = 0;
    let hi = samples;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cumLen[mid] < targetLen) lo = mid + 1;
      else hi = mid;
    }
    const idx = Math.max(1, lo);
    const segLen = Math.max(1e-5, cumLen[idx] - cumLen[idx - 1]);
    const frac = (targetLen - cumLen[idx - 1]) / segLen;
    const t = ((idx - 1 + frac) / samples) * TAU;
    const pt = rawHeartXY(t);
    const cushionZ = (1 - radialMul * radialMul) * 0.82;
    return new THREE.Vector3(
      pt.x * scale * radialMul,
      pt.y * scale * radialMul + 0.58,
      cushionZ
    );
  };
}

/**
 * Generates balanced bouquet, garden meadow, and 3D Heart (Love) poses for all 7 flower species + foliage.
 */
export function buildFloralChoreography(
  geometries: Record<FlowerSpeciesKey, THREE.BufferGeometry>,
  material: THREE.Material
): FloralActor[] {
  const actors: FloralActor[] = [];

  // 1. Hand-curated hero bouquet composition (46 flowers + 14 foliage sprays = 60 items inside the bouquet)
  const bouquetSpecs: Array<{
    species: FlowerSpeciesKey;
    theta: number; // azimuth around Y
    phi: number;   // polar angle from +Y top (0 = straight up, PI/2 = equator)
    radius: number;
    scale: number;
  }> = [
    // Hero Stargazer Lilies (front, crown, sides)
    { species: 'lily', theta: 0.08, phi: 0.86, radius: 1.56, scale: 1.12 },
    { species: 'lily', theta: -0.68, phi: 0.56, radius: 1.62, scale: 1.06 },
    { species: 'lily', theta: 0.84, phi: 0.58, radius: 1.6, scale: 1.04 },
    { species: 'lily', theta: 2.35, phi: 0.64, radius: 1.58, scale: 1.04 },
    { species: 'lily', theta: -2.25, phi: 0.66, radius: 1.56, scale: 1.02 },
    { species: 'lily', theta: 0.0, phi: 0.16, radius: 1.68, scale: 1.08 },

    // Sunflowers (bright golden focal points balanced around the dome)
    { species: 'sunflower', theta: 0.52, phi: 0.92, radius: 1.54, scale: 1.02 },
    { species: 'sunflower', theta: -1.35, phi: 0.72, radius: 1.56, scale: 0.98 },
    { species: 'sunflower', theta: 1.62, phi: 0.68, radius: 1.55, scale: 0.98 },
    { species: 'sunflower', theta: 2.95, phi: 0.84, radius: 1.54, scale: 0.96 },
    { species: 'sunflower', theta: -0.25, phi: 0.42, radius: 1.62, scale: 0.94 },

    // Blush, Crimson & Cream Roses (rich romantic depth throughout the dome)
    { species: 'roseBlush', theta: 0.34, phi: 0.44, radius: 1.52, scale: 1.14 },
    { species: 'roseCrimson', theta: -0.45, phi: 0.94, radius: 1.5, scale: 1.12 },
    { species: 'roseCream', theta: -0.96, phi: 0.84, radius: 1.52, scale: 1.1 },
    { species: 'roseBlush', theta: 1.14, phi: 0.92, radius: 1.5, scale: 1.12 },
    { species: 'roseCrimson', theta: 1.24, phi: 0.36, radius: 1.56, scale: 1.06 },
    { species: 'roseCream', theta: -1.78, phi: 0.48, radius: 1.54, scale: 1.08 },
    { species: 'roseBlush', theta: 2.02, phi: 0.96, radius: 1.48, scale: 1.1 },
    { species: 'roseCrimson', theta: -2.74, phi: 0.82, radius: 1.52, scale: 1.12 },
    { species: 'roseCream', theta: 2.68, phi: 0.4, radius: 1.55, scale: 1.06 },
    { species: 'roseBlush', theta: -1.12, phi: 0.34, radius: 1.56, scale: 1.06 },
    { species: 'roseCrimson', theta: 0.64, phi: 0.28, radius: 1.58, scale: 1.04 },

    // Tulips (coral & lilac goblets)
    { species: 'tulipCoral', theta: -0.18, phi: 0.68, radius: 1.58, scale: 1.06 },
    { species: 'tulipLilac', theta: 0.96, phi: 0.76, radius: 1.58, scale: 1.04 },
    { species: 'tulipCoral', theta: -1.62, phi: 0.9, radius: 1.54, scale: 1.04 },
    { species: 'tulipLilac', theta: 1.92, phi: 0.48, radius: 1.6, scale: 1.02 },
    { species: 'tulipCoral', theta: -2.42, phi: 0.38, radius: 1.6, scale: 1.02 },
    { species: 'tulipLilac', theta: 3.08, phi: 0.56, radius: 1.58, scale: 1.02 },

    // Hydrangea clusters (sky-blue fullness)
    { species: 'hydrangea', theta: -0.82, phi: 1.06, radius: 1.46, scale: 1.08 },
    { species: 'hydrangea', theta: 0.78, phi: 1.08, radius: 1.46, scale: 1.08 },
    { species: 'hydrangea', theta: 1.54, phi: 1.02, radius: 1.48, scale: 1.05 },
    { species: 'hydrangea', theta: -1.94, phi: 1.04, radius: 1.46, scale: 1.06 },
    { species: 'hydrangea', theta: 2.64, phi: 1.04, radius: 1.48, scale: 1.06 },

    // Daisies (crisp bright white accents)
    { species: 'daisy', theta: 0.24, phi: 1.08, radius: 1.56, scale: 1.04 },
    { species: 'daisy', theta: -0.58, phi: 0.72, radius: 1.62, scale: 0.98 },
    { species: 'daisy', theta: 1.32, phi: 0.66, radius: 1.62, scale: 0.98 },
    { species: 'daisy', theta: -1.32, phi: 1.02, radius: 1.54, scale: 1.0 },
    { species: 'daisy', theta: 2.28, phi: 0.86, radius: 1.58, scale: 0.98 },
    { species: 'daisy', theta: -2.86, phi: 0.56, radius: 1.6, scale: 0.98 },
    { species: 'daisy', theta: -0.34, phi: 0.22, radius: 1.64, scale: 0.92 },

    // Lavender spikes (graceful violet height around the crown & rim)
    { species: 'lavender', theta: -1.04, phi: 0.58, radius: 1.62, scale: 1.15 },
    { species: 'lavender', theta: 0.42, phi: 0.62, radius: 1.64, scale: 1.14 },
    { species: 'lavender', theta: 1.44, phi: 0.48, radius: 1.64, scale: 1.16 },
    { species: 'lavender', theta: -2.06, phi: 0.62, radius: 1.62, scale: 1.15 },
    { species: 'lavender', theta: 2.52, phi: 0.58, radius: 1.64, scale: 1.15 },
    { species: 'lavender', theta: -0.06, phi: 0.46, radius: 1.68, scale: 1.1 },
  ];

  // Add 14 foliage sprays around the collar where the bouquet meets the wrapping paper
  for (let i = 0; i < 14; i++) {
    const theta = (i / 14) * TAU + 0.14;
    bouquetSpecs.push({
      species: 'foliage',
      theta,
      phi: 1.14 + (i % 2) * 0.08,
      radius: 1.48,
      scale: 1.05 + (i % 3) * 0.08,
    });
  }

  // 2. Additional companion garden flowers (74 extra flowers so Garden & Heart feel lush & abundant!)
  const extraPalette: FlowerSpeciesKey[] = [
    'roseCrimson',
    'lily',
    'roseBlush',
    'sunflower',
    'tulipCoral',
    'daisy',
    'hydrangea',
    'lavender',
    'roseCream',
    'tulipLilac',
    'roseCrimson',
    'daisy',
    'lily',
    'roseBlush',
    'sunflower',
  ];

  const totalCount = bouquetSpecs.length + 94;

  // Prepare heart slots for all non-foliage flowers (plus backing foliage behind the heart)
  const flowerIndices: number[] = [];
  const foliageIndices: number[] = [];

  for (let i = 0; i < totalCount; i++) {
    const species =
      i < bouquetSpecs.length
        ? bouquetSpecs[i].species
        : extraPalette[(i - bouquetSpecs.length) % extraPalette.length];

    if (species === 'foliage') {
      foliageIndices.push(i);
    } else {
      flowerIndices.push(i);
    }
  }

  // Build evenly-spaced concentric heart shells using arc-length resampling
  const heartPosMap = new Map<number, Pose>();
  const sampleHeart = createUniformHeartSampler();
  const heartScale = 0.23;

  // Ring distribution summing to 140 flowers for a lush, gap-free floral heart
  const shells = [
    { count: 48, radial: 1.0, scaleMul: 0.96 },
    { count: 38, radial: 0.78, scaleMul: 0.94 },
    { count: 28, radial: 0.56, scaleMul: 0.92 },
    { count: 18, radial: 0.34, scaleMul: 0.9 },
    { count: 8, radial: 0.14, scaleMul: 0.92 },
  ];

  let flowerCursor = 0;
  for (let sIdx = 0; sIdx < shells.length; sIdx++) {
    const shell = shells[sIdx];
    for (let k = 0; k < shell.count && flowerCursor < flowerIndices.length; k++) {
      const actorIdx = flowerIndices[flowerCursor++];
      const u = k / shell.count + sIdx * 0.031;
      const pos = sampleHeart(u, shell.radial, heartScale);
      pos.x += (seededRand(actorIdx * 3.1) - 0.5) * 0.12;
      pos.y += (seededRand(actorIdx * 5.7) - 0.5) * 0.12;
      pos.z += (seededRand(actorIdx * 7.3) - 0.5) * 0.2;

      const outDir = new THREE.Vector3(pos.x * 0.08, (pos.y - 0.58) * 0.06, 1.0).normalize();
      const quat = orientAlongDirection(outDir, seededRand(actorIdx * 11.3) * TAU);
      heartPosMap.set(actorIdx, {
        position: pos,
        quaternion: quat,
        scale: shell.scaleMul * (0.9 + seededRand(actorIdx * 13.7) * 0.2),
      });
    }
  }

  while (flowerCursor < flowerIndices.length) {
    const actorIdx = flowerIndices[flowerCursor++];
    const a = flowerCursor * GOLDEN_ANGLE;
    const pos = new THREE.Vector3(Math.cos(a) * 0.28, 0.58 + Math.sin(a) * 0.28, 0.82);
    heartPosMap.set(actorIdx, {
      position: pos,
      quaternion: orientAlongDirection(new THREE.Vector3(0, 0, 1), a),
      scale: 0.95,
    });
  }

  // Backing foliage framed delicately behind the outer heart outline
  for (let i = 0; i < foliageIndices.length; i++) {
    const actorIdx = foliageIndices[i];
    const u = i / foliageIndices.length;
    const pos = sampleHeart(u, 1.03, heartScale);
    pos.z -= 0.42;
    const outDir = new THREE.Vector3(pos.x, pos.y - 0.58, 0.4).normalize();
    heartPosMap.set(actorIdx, {
      position: pos,
      quaternion: orientAlongDirection(outDir, i * 0.5),
      scale: 1.02,
    });
  }

  // Instantiate all FloralActors with Bouquet, Garden, and Heart poses
  for (let i = 0; i < totalCount; i++) {
    const inBouquet = i < bouquetSpecs.length;
    const species = inBouquet
      ? bouquetSpecs[i].species
      : extraPalette[(i - bouquetSpecs.length) % extraPalette.length];

    const mesh = new THREE.Mesh(geometries[species], material);
    mesh.userData.isFlower = true;
    mesh.userData.species = species;

    // --- Bouquet Pose ---
    let bouquetPose: Pose;
    if (inBouquet) {
      const spec = bouquetSpecs[i];
      const sinP = Math.sin(spec.phi);
      const dir = new THREE.Vector3(
        sinP * Math.sin(spec.theta),
        Math.cos(spec.phi),
        sinP * Math.cos(spec.theta)
      ).normalize();

      // Seat blooms snugly over the stems & wrap collar, orienting stems naturally down toward the ribbon waist
      const domeRadius = spec.radius * 0.96;
      const pos = new THREE.Vector3(
        dir.x * domeRadius * DOME_RADIAL_SCALE,
        DOME_CENTER.y + dir.y * domeRadius * DOME_VERTICAL_SCALE,
        dir.z * domeRadius * DOME_RADIAL_SCALE
      );
      pos.y -= 0.12 * Math.max(0, dir.z);
      // Outward bloom direction follows the same squashed dome so heads never point straight up
      const bloomDir = new THREE.Vector3(
        dir.x * DOME_RADIAL_SCALE,
        dir.y * DOME_VERTICAL_SCALE,
        dir.z * DOME_RADIAL_SCALE
      ).normalize();
      const waistAnchor = new THREE.Vector3(0, -1.95, 0);
      const stemUpDir = pos.clone().sub(waistAnchor).normalize();
      // Keep stems aimed cleanly into the gathered waist so none pierce the paper wrap
      const displayDir = stemUpDir.lerp(bloomDir, 0.16).normalize();
      const quat = orientAlongDirection(displayDir, seededRand(i * 19.1) * TAU);
      bouquetPose = { position: pos, quaternion: quat, scale: spec.scale };
    } else {
      // Hidden gently inside the bouquet core until garden blooming begins
      bouquetPose = {
        position: new THREE.Vector3(
          (seededRand(i * 2.3) - 0.5) * 1.1,
          0.35 + (seededRand(i * 4.1) - 0.5) * 0.8,
          (seededRand(i * 6.7) - 0.5) * 1.1
        ),
        quaternion: new THREE.Quaternion(),
        scale: 0.001,
      };
    }

    // --- Garden Meadow Pose (wide lush 3D rolling flower field) ---
    const spiralFrac = (i + 0.5) / totalCount;
    const gardenR = 0.75 + Math.sqrt(spiralFrac) * 6.6;
    const gardenAngle = i * GOLDEN_ANGLE + (seededRand(i * 8.9) - 0.5) * 0.25;
    const gx = Math.cos(gardenAngle) * gardenR * 1.12;
    const gz = Math.sin(gardenAngle) * gardenR * 0.82;
    const hill = Math.sin(gx * 0.42) * Math.cos(gz * 0.48) * 0.42;
    const heightBoost = species === 'lavender' ? 0.35 : species === 'sunflower' ? 0.22 : 0.0;
    const gy = -1.65 + hill + heightBoost + (seededRand(i * 15.1) - 0.5) * 0.3;

    const gardenDir = new THREE.Vector3(
      (seededRand(i * 21.3) - 0.5) * 0.26,
      1.0,
      0.16 + (seededRand(i * 23.7) - 0.5) * 0.24
    ).normalize();
    const gardenPose: Pose = {
      position: new THREE.Vector3(gx, gy, gz),
      quaternion: orientAlongDirection(gardenDir, seededRand(i * 29.1) * TAU),
      scale: clamp(0.86 + seededRand(i * 31.3) * 0.34, 0.82, 1.24),
    };

    // --- Heart Pose ---
    const heartPose = heartPosMap.get(i) ?? gardenPose;

    const fromPose: Pose = {
      position: bouquetPose.position.clone(),
      quaternion: bouquetPose.quaternion.clone(),
      scale: bouquetPose.scale,
    };

    mesh.position.copy(bouquetPose.position);
    mesh.quaternion.copy(bouquetPose.quaternion);
    mesh.scale.setScalar(bouquetPose.scale);

    actors.push({
      mesh,
      species,
      inBouquet,
      stagger: seededRand(i * 41.7) * 0.32,
      swaySeed: seededRand(i * 53.3) * TAU,
      bouquetPose,
      gardenPose,
      heartPose,
      fromPose,
      arcLift: 0.75 + seededRand(i * 61.9) * 1.85,
    });
  }

  return actors;
}
