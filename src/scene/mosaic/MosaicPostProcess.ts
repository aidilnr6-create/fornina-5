import * as THREE from 'three';
import { ATLAS_COLS, ATLAS_ROWS, type GlyphAtlasBundle } from './GlyphAtlas';
import { clamp, lerp, smoothstep } from '../flowers/geometryUtils';

export interface MosaicPass {
  scene: THREE.Scene;
  camera: THREE.OrthographicCamera;
  material: THREE.ShaderMaterial;
  updateSize: (width: number, height: number, dpr: number) => void;
  updateCameraDistance: (distance: number) => void;
  setTextures: (colorTex: THREE.Texture, metaTex: THREE.Texture) => void;
  dispose: () => void;
}

/**
 * Pass 2 full-screen shader: transforms the shaded 3D botanical buffers into
 * crisp colored ASCII/text cells where each object displays its own semantic words.
 * Cell density adapts smoothly with camera distance: fine painterly detail from afar,
 * larger ultra-legible characters when zoomed into a petal.
 */
export function createMosaicPass(atlas: GlyphAtlasBundle): MosaicPass {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  let lastWidth = 1280;
  let lastDpr = 1;
  let lastCamDist = 10.5;

  const material = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uColorTex: { value: null },
      uMetaTex: { value: null },
      uAtlasTex: { value: atlas.atlasTexture },
      uTokenTex: { value: atlas.tokenTexture },
      uTokenLens: { value: atlas.tokenLengths },
      uResolution: { value: new THREE.Vector2(1280, 720) },
      uCellSize: { value: new THREE.Vector2(5.2, 7.8) },
      uZoomFactor: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      out vec2 vUv;
      void main() {
        vUv = position.xy * 0.5 + 0.5;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;

      uniform sampler2D uColorTex;
      uniform sampler2D uMetaTex;
      uniform sampler2D uAtlasTex;
      uniform sampler2D uTokenTex;
      uniform int uTokenLens[12];
      uniform vec2 uResolution;
      uniform vec2 uCellSize;
      uniform float uZoomFactor;

      in vec2 vUv;
      out vec4 fragColor;

      void main() {
        // Compute top-to-bottom pixel coordinate so characters stay right-side up
        vec2 fragPx = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y);
        vec2 cellCoord = floor(fragPx / uCellSize);
        vec2 localUv = fract(fragPx / uCellSize);

        // Center of this character cell in WebGL UV space (origin bottom-left)
        vec2 cellCenterPx = (cellCoord + 0.5) * uCellSize;
        vec2 sampleUv = vec2(
          cellCenterPx.x / uResolution.x,
          1.0 - cellCenterPx.y / uResolution.y
        );

        vec4 colorCenter = texture(uColorTex, sampleUv);
        vec4 metaCenter = texture(uMetaTex, sampleUv);

        // 4-tap mini average inside the cell for smooth, non-flickering colors while orbiting
        vec2 stepUv = (uCellSize * 0.28) / uResolution;
        vec4 c1 = texture(uColorTex, sampleUv + vec2(stepUv.x, stepUv.y));
        vec4 c2 = texture(uColorTex, sampleUv + vec2(-stepUv.x, stepUv.y));
        vec4 c3 = texture(uColorTex, sampleUv + vec2(stepUv.x, -stepUv.y));
        vec4 c4 = texture(uColorTex, sampleUv + vec2(-stepUv.x, -stepUv.y));

        float alphaSum = colorCenter.a + c1.a + c2.a + c3.a + c4.a;
        if (alphaSum < 0.25) {
          fragColor = vec4(0.0, 0.0, 0.0, 1.0);
          return;
        }

        vec3 avgColor = (
          colorCenter.rgb * colorCenter.a +
          c1.rgb * c1.a +
          c2.rgb * c2.a +
          c3.rgb * c3.a +
          c4.rgb * c4.a
        ) / max(alphaSum, 0.0001);

        // Pick dominant semantic ID from center or neighboring hit
        float idNorm = metaCenter.r;
        if (colorCenter.a < 0.5) {
          vec4 m1 = texture(uMetaTex, sampleUv + vec2(stepUv.x, stepUv.y));
          vec4 m2 = texture(uMetaTex, sampleUv + vec2(-stepUv.x, stepUv.y));
          vec4 m3 = texture(uMetaTex, sampleUv + vec2(stepUv.x, -stepUv.y));
          vec4 m4 = texture(uMetaTex, sampleUv + vec2(-stepUv.x, -stepUv.y));
          idNorm = max(max(m1.r, m2.r), max(m3.r, m4.r));
        }

        int semId = int(floor(idNorm * 255.0 + 0.5));
        semId = clamp(semId, 0, 11);

        int tokLen = uTokenLens[semId];
        int col = int(cellCoord.x);
        int row = int(cellCoord.y);
        int charPos = (col + row * 4) % tokLen;

        vec4 tokData = texelFetch(uTokenTex, ivec2(charPos, semId), 0);
        int glyphIdx = int(floor(tokData.r * 255.0 + 0.5));

        int atlasCol = glyphIdx % ${ATLAS_COLS};
        int atlasRow = glyphIdx / ${ATLAS_COLS};

        vec2 paddedUv = clamp((localUv - 0.04) / 0.92, 0.0, 1.0);
        vec2 atlasUv = (vec2(float(atlasCol), float(atlasRow)) + paddedUv) / vec2(${ATLAS_COLS}.0, ${ATLAS_ROWS}.0);
        float glyphMask = texture(uAtlasTex, atlasUv).a;

        // Soft mosaic tile edge (subtler when zoomed out so petals look lush, sharper when zoomed in)
        float borderSoft = mix(0.84, 0.62, uZoomFactor);
        float insideTile = step(0.03, localUv.x) * step(localUv.x, 0.97) * step(0.02, localUv.y) * step(localUv.y, 0.98);
        float tileShade = mix(borderSoft, 1.0, insideTile);

        // Rich shaded cell base + bright crisp text glyph on top
        vec3 cellBg = avgColor * mix(0.72, 0.54, uZoomFactor) * tileShade;
        vec3 glyphColor = mix(avgColor * 1.38, vec3(1.0), mix(0.2, 0.3, uZoomFactor));
        vec3 finalRgb = mix(cellBg, glyphColor, glyphMask);

        float coverage = smoothstep(0.25, 1.35, alphaSum);
        fragColor = vec4(finalRgb * coverage, 1.0);
      }
    `,
  });

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  scene.add(quad);

  const syncCellSize = () => {
    // 0 when far (fine detail), 1 when zoomed in close (crisp readable characters)
    const zoomFactor = 1.0 - smoothstep(2.5, 8.6, lastCamDist);
    const farCellW = lastWidth < 520 ? 3.9 : 4.5;
    const nearCellW = lastWidth < 520 ? 6.4 : 7.2;
    const cssCellW = lerp(farCellW, nearCellW, zoomFactor);
    const cssCellH = cssCellW * 1.48;

    material.uniforms.uCellSize.value.set(
      Math.max(3.5, cssCellW * lastDpr),
      Math.max(5.2, cssCellH * lastDpr)
    );
    material.uniforms.uZoomFactor.value = clamp(zoomFactor, 0, 1);
  };

  return {
    scene,
    camera,
    material,
    updateSize: (width: number, height: number, dpr: number) => {
      lastWidth = width;
      lastDpr = dpr;
      const physW = Math.max(1, Math.floor(width * dpr));
      const physH = Math.max(1, Math.floor(height * dpr));
      material.uniforms.uResolution.value.set(physW, physH);
      syncCellSize();
    },
    updateCameraDistance: (distance: number) => {
      lastCamDist = distance;
      syncCellSize();
    },
    setTextures: (colorTex: THREE.Texture, metaTex: THREE.Texture) => {
      material.uniforms.uColorTex.value = colorTex;
      material.uniforms.uMetaTex.value = metaTex;
    },
    dispose: () => {
      quad.geometry.dispose();
      material.dispose();
    },
  };
}
