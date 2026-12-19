import * as THREE from 'three';

export interface ParticleSystem {
  points: THREE.Points;
  emitTrail: (origin: THREE.Vector3, count: number, palette: 'morpho' | 'roseGold') => void;
  burstDissolve: (center: THREE.Vector3, count: number) => void;
  update: (dt: number, time: number, heartModeStrength: number) => void;
  dispose: () => void;
}

const MAX_DYNAMIC = 950;
const HEART_FIREFLIES = 260;
const TOTAL = MAX_DYNAMIC + HEART_FIREFLIES;

function sampleHeartContour(t: number, scale: number): { x: number; y: number } {
  const sinT = Math.sin(t);
  const x = 16 * sinT * sinT * sinT;
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return { x: x * scale, y: y * scale };
}

/**
 * Lightweight GPU sparkle & firefly particle system:
 * - Morpho butterfly stardust trail
 * - Rose-gold burst when the bouquet wrap dissolves into the garden
 * - Twinkling fireflies tracing the heart flower garden contour
 */
export function createParticleSystem(): ParticleSystem {
  const positions = new Float32Array(TOTAL * 3);
  const colors = new Float32Array(TOTAL * 3);
  const sizes = new Float32Array(TOTAL);
  const alphas = new Float32Array(TOTAL);

  const velocities = new Float32Array(MAX_DYNAMIC * 3);
  const ages = new Float32Array(MAX_DYNAMIC);
  const lifetimes = new Float32Array(MAX_DYNAMIC);
  let cursor = 0;

  // Initialize dynamic particles off-screen
  for (let i = 0; i < MAX_DYNAMIC; i++) {
    ages[i] = 999;
    lifetimes[i] = 1;
    alphas[i] = 0;
    sizes[i] = 3.0;
  }

  // Initialize heart contour fireflies
  const fireflySeeds = new Float32Array(HEART_FIREFLIES * 3);
  for (let i = 0; i < HEART_FIREFLIES; i++) {
    const idx = MAX_DYNAMIC + i;
    const t = (i / HEART_FIREFLIES) * Math.PI * 2;
    fireflySeeds[i * 3] = t;
    fireflySeeds[i * 3 + 1] = 0.88 + Math.random() * 0.24; // radial jitter around contour
    fireflySeeds[i * 3 + 2] = Math.random() * Math.PI * 2; // twinkle phase

    const isPink = i % 3 !== 0;
    colors[idx * 3] = isPink ? 1.0 : 0.45;
    colors[idx * 3 + 1] = isPink ? 0.62 : 0.84;
    colors[idx * 3 + 2] = isPink ? 0.82 : 1.0;
    sizes[idx] = 2.6 + Math.random() * 2.8;
    alphas[idx] = 0;
  }

  const geometry = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(positions, 3);
  const colAttr = new THREE.BufferAttribute(colors, 3);
  const sizeAttr = new THREE.BufferAttribute(sizes, 1);
  const alphaAttr = new THREE.BufferAttribute(alphas, 1);

  geometry.setAttribute('position', posAttr);
  geometry.setAttribute('color', colAttr);
  geometry.setAttribute('aSize', sizeAttr);
  geometry.setAttribute('aAlpha', alphaAttr);

  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    },
    vertexShader: /* glsl */ `
      attribute vec3 color;
      attribute float aSize;
      attribute float aAlpha;

      uniform float uPixelRatio;

      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vColor = color;
        vAlpha = aAlpha;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = clamp(aSize * uPixelRatio * (10.5 / max(-mvPosition.z, 1.2)), 1.5, 16.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float dist = length(uv);
        if (dist > 0.5) discard;
        float core = smoothstep(0.5, 0.04, dist);
        float glow = pow(core, 1.7);
        gl_FragColor = vec4(vColor, glow * vAlpha);
      }
    `,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;

  const spawnDynamic = (
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    r: number,
    g: number,
    b: number,
    size: number,
    life: number
  ) => {
    const i = cursor;
    cursor = (cursor + 1) % MAX_DYNAMIC;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    velocities[i * 3] = vx;
    velocities[i * 3 + 1] = vy;
    velocities[i * 3 + 2] = vz;
    colors[i * 3] = r;
    colors[i * 3 + 1] = g;
    colors[i * 3 + 2] = b;
    sizes[i] = size;
    ages[i] = 0;
    lifetimes[i] = life;
    alphas[i] = 1.0;
  };

  return {
    points,
    emitTrail: (origin, count, palette) => {
      for (let n = 0; n < count; n++) {
        const spread = 0.22;
        const x = origin.x + (Math.random() - 0.5) * spread;
        const y = origin.y + (Math.random() - 0.5) * spread;
        const z = origin.z + (Math.random() - 0.5) * spread;
        const vx = (Math.random() - 0.5) * 0.45;
        const vy = (Math.random() - 0.3) * 0.35;
        const vz = (Math.random() - 0.5) * 0.45;

        if (palette === 'morpho') {
          const whiteMix = Math.random() > 0.58 ? 0.75 : 0.0;
          spawnDynamic(
            x,
            y,
            z,
            vx,
            vy,
            vz,
            0.35 + whiteMix * 0.65,
            0.78 + whiteMix * 0.22,
            1.0,
            2.4 + Math.random() * 2.8,
            1.2 + Math.random() * 1.4
          );
        } else {
          spawnDynamic(
            x,
            y,
            z,
            vx,
            vy + 0.15,
            vz,
            1.0,
            0.72 + Math.random() * 0.2,
            0.84,
            2.6 + Math.random() * 2.4,
            1.4 + Math.random() * 1.2
          );
        }
      }
    },
    burstDissolve: (center, count) => {
      for (let n = 0; n < count; n++) {
        const a = Math.random() * Math.PI * 2;
        const h = (Math.random() - 0.5) * 3.8;
        const rad = 0.35 + Math.random() * 1.65;
        const speed = 0.6 + Math.random() * 1.8;
        const isGold = Math.random() > 0.62;
        spawnDynamic(
          center.x + Math.cos(a) * rad,
          center.y + h,
          center.z + Math.sin(a) * rad,
          Math.cos(a) * speed,
          0.35 + Math.random() * 1.35,
          Math.sin(a) * speed,
          1.0,
          isGold ? 0.86 : 0.68,
          isGold ? 0.52 : 0.82,
          3.0 + Math.random() * 3.2,
          1.8 + Math.random() * 1.7
        );
      }
    },
    update: (dt, time, heartModeStrength) => {
      for (let i = 0; i < MAX_DYNAMIC; i++) {
        if (ages[i] >= lifetimes[i]) {
          alphas[i] = 0;
          continue;
        }
        ages[i] += dt;
        const t = ages[i] / lifetimes[i];
        positions[i * 3] += velocities[i * 3] * dt;
        positions[i * 3 + 1] += velocities[i * 3 + 1] * dt;
        positions[i * 3 + 2] += velocities[i * 3 + 2] * dt;

        // Gentle atmospheric drag
        velocities[i * 3] *= 1 - dt * 0.55;
        velocities[i * 3 + 1] = velocities[i * 3 + 1] * (1 - dt * 0.4) - dt * 0.04;
        velocities[i * 3 + 2] *= 1 - dt * 0.55;

        const twinkle = 0.72 + 0.28 * Math.sin(time * 9.0 + i * 1.7);
        alphas[i] = Math.max(0, (1 - t) * (1 - t) * twinkle);
      }

      // Update heart contour fireflies
      const heartScale = 0.24;
      for (let i = 0; i < HEART_FIREFLIES; i++) {
        const idx = MAX_DYNAMIC + i;
        if (heartModeStrength <= 0.01) {
          alphas[idx] = 0;
          continue;
        }
        const baseT = fireflySeeds[i * 3] + time * 0.09;
        const rMul = fireflySeeds[i * 3 + 1];
        const phase = fireflySeeds[i * 3 + 2];
        const pt = sampleHeartContour(baseT, heartScale * rMul);

        // Tilted softly to match the 3D heart flower garden plane
        const hx = pt.x;
        const hy = pt.y + 0.58 + Math.sin(time * 1.6 + phase) * 0.12;
        const hz = 0.45 + Math.cos(time * 1.3 + phase) * 0.55;

        positions[idx * 3] = hx;
        positions[idx * 3 + 1] = hy;
        positions[idx * 3 + 2] = hz;

        const twinkle = 0.4 + 0.6 * Math.pow(0.5 + 0.5 * Math.sin(time * 3.4 + phase), 2.0);
        alphas[idx] = heartModeStrength * twinkle * 0.85;
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
      sizeAttr.needsUpdate = true;
      alphaAttr.needsUpdate = true;
    },
    dispose: () => {
      geometry.dispose();
      material.dispose();
    },
  };
}
