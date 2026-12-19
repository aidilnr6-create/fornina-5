import * as THREE from 'three';

export interface BotanicalMaterialUniforms {
  uTime: { value: number };
  uRevealY: { value: number };
  uDissolve: { value: number };
  uHighlight: { value: number };
}

/**
 * GLSL3 Multiple-Render-Target material that outputs:
 *  - location 0 (gColor): softly lit 3D botanical color with rim glow
 *  - location 1 (gMeta): semantic ID (R) + edge shimmer (G)
 */
export function createBotanicalMaterial(options?: {
  doubleSided?: boolean;
}): { material: THREE.ShaderMaterial; uniforms: BotanicalMaterialUniforms } {
  const uniforms: BotanicalMaterialUniforms = {
    uTime: { value: 0 },
    uRevealY: { value: 12.0 },
    uDissolve: { value: 0.0 },
    uHighlight: { value: 0.0 },
  };

  const material = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    side: options?.doubleSided === false ? THREE.FrontSide : THREE.DoubleSide,
    uniforms: uniforms as unknown as Record<string, THREE.IUniform>,
    vertexShader: /* glsl */ `
      in vec3 color;
      in float aSemanticId;

      out vec3 vColor;
      out vec3 vWorldPos;
      out vec3 vWorldNormal;
      out float vSemanticId;

      void main() {
        vColor = color;
        vSemanticId = aSemanticId;

        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);

        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;

      uniform float uTime;
      uniform float uRevealY;
      uniform float uDissolve;
      uniform float uHighlight;

      in vec3 vColor;
      in vec3 vWorldPos;
      in vec3 vWorldNormal;
      in float vSemanticId;

      layout(location = 0) out vec4 gColor;
      layout(location = 1) out vec4 gMeta;

      float hash3(vec3 p) {
        p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      void main() {
        float noise = hash3(floor(vWorldPos * 14.0));

        // Progressive bottom-to-top materialization during Act 1
        float revealEdge = vWorldPos.y + (noise - 0.5) * 0.65;
        if (revealEdge > uRevealY) {
          discard;
        }
        float revealGlow = smoothstep(uRevealY - 0.45, uRevealY, revealEdge) * step(uRevealY, 8.0);

        // Smooth particle dissolve (used on wrapping paper & ribbon when blooming into garden)
        if (uDissolve > 0.001) {
          float dissolveNoise = hash3(floor(vWorldPos * 11.0 + vec3(0.0, uDissolve * 2.0, 0.0)));
          float verticalBias = clamp((vWorldPos.y + 3.5) / 5.2, 0.0, 1.0) * 0.35;
          if (dissolveNoise * 0.72 + verticalBias < uDissolve * 1.12) {
            discard;
          }
        }

        // Studio botanical 3-point lighting
        vec3 N = normalize(vWorldNormal);
        if (!gl_FrontFacing) N = -N;

        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 keyDir = normalize(vec3(0.42, 0.78, 0.62));
        vec3 fillDir = normalize(vec3(-0.68, 0.24, 0.48));
        vec3 backDir = normalize(vec3(0.0, 0.35, -0.92));

        float keyDiff = max(dot(N, keyDir), 0.0);
        float fillDiff = max(dot(N, fillDir), 0.0);
        float backTrans = pow(max(dot(-N, backDir), 0.0), 1.6) * 0.24;
        float rim = pow(1.0 - max(dot(N, V), 0.0), 2.4) * 0.28;

        // Keep rich color saturation while sculpting clear 3D depth
        float lightLevel = 0.46 + keyDiff * 0.54 + fillDiff * 0.22 + backTrans;
        vec3 litColor = vColor * lightLevel + vColor * rim * 0.75 + vec3(0.06, 0.04, 0.05) * rim;

        // Luminous reveal front & subtle hover highlight
        litColor += vec3(0.58, 0.84, 1.0) * revealGlow * 0.7;
        litColor += vColor * uHighlight * 0.14;

        // Slightly boost butterfly iridescence
        if (vSemanticId > 10.5) {
          float shimmer = 0.14 + 0.12 * sin(uTime * 5.0 + vWorldPos.x * 4.0);
          litColor += vec3(0.12, 0.42, 0.88) * (rim + shimmer);
        }

        litColor = clamp(litColor, 0.0, 1.0);

        gColor = vec4(litColor, 1.0);
        gMeta = vec4(vSemanticId / 255.0, revealGlow, 0.0, 1.0);
      }
    `,
  });

  return { material, uniforms };
}
