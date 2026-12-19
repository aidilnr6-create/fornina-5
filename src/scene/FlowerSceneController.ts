import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { createBouquetWrapGeometry } from './flowers/buildBouquetWrap';
import {
  BUTTERFLY_BASE_TILT,
  BUTTERFLY_FLAP_AMPLITUDE,
  createButterflyRig,
  type ButterflyRig,
} from './flowers/buildButterfly';
import { createDaisyGeometry } from './flowers/buildDaisy';
import { createFoliageGeometry } from './flowers/buildFoliage';
import { createHydrangeaGeometry } from './flowers/buildHydrangea';
import { createLavenderGeometry } from './flowers/buildLavender';
import { createLilyGeometry } from './flowers/buildLily';
import { createRoseGeometry } from './flowers/buildRose';
import { createSunflowerGeometry } from './flowers/buildSunflower';
import { createTulipGeometry } from './flowers/buildTulip';
import { clamp, lerp } from './flowers/geometryUtils';
import { createBotanicalMaterial } from './mosaic/BotanicalMaterial';
import { createGlyphAtlas } from './mosaic/GlyphAtlas';
import { createMosaicPass } from './mosaic/MosaicPostProcess';
import { createParticleSystem } from './Particles';
import {
  buildFloralChoreography,
  type FloralActor,
  type FlowerSpeciesKey,
  type Pose,
} from './Choreography';

export type ScenePhase = 'intro' | 'forming' | 'bouquet' | 'garden' | 'heart';

interface CameraGoal {
  position: THREE.Vector3;
  target: THREE.Vector3;
}

function easeInOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeOutQuart(t: number): number {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 4);
}

export class FlowerSceneController {
  private container: HTMLElement;
  private onPhaseChange: (phase: ScenePhase) => void;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private particleScene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private mrtTarget: THREE.WebGLRenderTarget;

  private glyphAtlas: ReturnType<typeof createGlyphAtlas>;
  private mosaicPass: ReturnType<typeof createMosaicPass>;
  private particles: ReturnType<typeof createParticleSystem>;

  private flowerMatBundle: ReturnType<typeof createBotanicalMaterial>;
  private wrapMatBundle: ReturnType<typeof createBotanicalMaterial>;
  private butterflyMatBundle: ReturnType<typeof createBotanicalMaterial>;

  private geometries: Record<FlowerSpeciesKey, THREE.BufferGeometry>;
  private wrapPaperGeo: THREE.BufferGeometry;
  private wrapRibbonGeo: THREE.BufferGeometry;
  private wrapStemsGeo: THREE.BufferGeometry;

  private bouquetRoot: THREE.Group;
  private wrapGroup: THREE.Group;
  private flowerGroup: THREE.Group;
  private actors: FloralActor[];
  private butterflies: ButterflyRig[];

  private phase: ScenePhase = 'intro';
  private rafId = 0;
  private clock = new THREE.Clock();
  private elapsed = 0;
  private formingElapsed = 0;
  private gardenHoldTimer = 0;
  private autoProceedToHeart = false;

  private transitionDuration = 2.4;
  private transitionProgress = 1.0;
  private wrapDissolveTarget = 0.0;
  private wrapDissolveCurrent = 0.0;
  private heartFireflyStrength = 0.0;

  private cameraLerpActive = false;
  private cameraLerpProgress = 1.0;
  private cameraStartPos = new THREE.Vector3();
  private cameraStartTarget = new THREE.Vector3();
  private cameraGoal: CameraGoal = {
    position: new THREE.Vector3(0, 0.2, 10.6),
    target: new THREE.Vector3(0, -0.1, 0),
  };

  private raycaster = new THREE.Raycaster();
  private pointerDownPos = new THREE.Vector2();
  private pointerMoved = false;
  private hoverBouquet = false;
  private reducedMotion = false;
  private paused = false;
  private isDisposed = false;

  // Note card side panel breakpoint, mirrored from the CSS in src/styles/app.css
  private static readonly SIDE_NOTE_MIN_WIDTH = 1100;
  private static readonly SIDE_NOTE_SPAN_PX = 372; // 340px card + 32px right gap

  // Reusable scratch objects for zero-GC animation loop
  private tmpPos = new THREE.Vector3();
  private tmpQuat = new THREE.Quaternion();
  private tmpSwayQuat = new THREE.Quaternion();
  private tmpAxisX = new THREE.Vector3(1, 0, 0);
  private tmpAxisZ = new THREE.Vector3(0, 0, 1);
  private tmpButterflyPos = new THREE.Vector3();
  private tmpButterflyLook = new THREE.Vector3();

  constructor(container: HTMLElement, onPhaseChange: (phase: ScenePhase) => void) {
    this.container = container;
    this.onPhaseChange = onPhaseChange;
    this.reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.renderer = new THREE.WebGLRenderer({
      antialias: false,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height);
    this.renderer.autoClear = false;
    this.renderer.setClearColor(0x000000, 1);
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.particleScene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    const initialCam = this.getCameraPreset('intro', width / height);
    this.camera.position.copy(initialCam.position);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.enablePan = false;
    this.controls.minDistance = 2.05; // Allows deep zoom-in to read mosaic text on petals
    this.controls.maxDistance = 40.0; // Portrait heart framing needs a far camera (aspect-fit)
    this.controls.target.copy(initialCam.target);
    this.controls.autoRotate = false;
    this.controls.autoRotateSpeed = 0.55;
    this.controls.addEventListener('start', () => {
      // Let user smoothly take over camera immediately on drag/pinch
      this.cameraLerpActive = false;
    });

    // Dual-target WebGL2 MRT buffer: [0] = lit RGB color, [1] = semantic ID
    const rtWidth = Math.max(1, Math.floor(width * dpr));
    const rtHeight = Math.max(1, Math.floor(height * dpr));
    this.mrtTarget = new THREE.WebGLRenderTarget(rtWidth, rtHeight, {
      count: 2,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      type: THREE.UnsignedByteType,
      samples: 0,
    });
    // Semantic ID channel must never interpolate between neighboring objects
    this.mrtTarget.textures[1].minFilter = THREE.NearestFilter;
    this.mrtTarget.textures[1].magFilter = THREE.NearestFilter;

    this.glyphAtlas = createGlyphAtlas();
    this.mosaicPass = createMosaicPass(this.glyphAtlas);
    this.mosaicPass.setTextures(this.mrtTarget.textures[0], this.mrtTarget.textures[1]);
    this.mosaicPass.updateSize(width, height, dpr);

    // Materials
    this.flowerMatBundle = createBotanicalMaterial({ doubleSided: true });
    this.wrapMatBundle = createBotanicalMaterial({ doubleSided: true });
    this.butterflyMatBundle = createBotanicalMaterial({ doubleSided: true });

    // Start hidden below reveal plane during intro gate
    this.flowerMatBundle.uniforms.uRevealY.value = -5.0;
    this.wrapMatBundle.uniforms.uRevealY.value = -5.0;
    this.butterflyMatBundle.uniforms.uRevealY.value = 12.0;

    // Build all 7 procedural flower species + foliage geometries once
    this.geometries = {
      lily: createLilyGeometry(),
      roseBlush: createRoseGeometry('blush'),
      roseCrimson: createRoseGeometry('crimson'),
      roseCream: createRoseGeometry('cream'),
      sunflower: createSunflowerGeometry(),
      tulipCoral: createTulipGeometry('coral'),
      tulipLilac: createTulipGeometry('lilac'),
      daisy: createDaisyGeometry(),
      lavender: createLavenderGeometry(),
      hydrangea: createHydrangeaGeometry(),
      foliage: createFoliageGeometry(),
    };

    const wrap = createBouquetWrapGeometry();
    this.wrapPaperGeo = wrap.paperGeometry;
    this.wrapRibbonGeo = wrap.ribbonGeometry;
    this.wrapStemsGeo = wrap.stemsGeometry;

    this.bouquetRoot = new THREE.Group();
    this.wrapGroup = new THREE.Group();
    this.flowerGroup = new THREE.Group();

    const paperMesh = new THREE.Mesh(this.wrapPaperGeo, this.wrapMatBundle.material);
    const ribbonMesh = new THREE.Mesh(this.wrapRibbonGeo, this.wrapMatBundle.material);
    const stemsMesh = new THREE.Mesh(this.wrapStemsGeo, this.wrapMatBundle.material);
    paperMesh.userData.isBouquet = true;
    ribbonMesh.userData.isBouquet = true;
    stemsMesh.userData.isBouquet = true;
    this.wrapGroup.add(paperMesh, ribbonMesh, stemsMesh);

    this.actors = buildFloralChoreography(this.geometries, this.flowerMatBundle.material);
    for (const actor of this.actors) {
      this.flowerGroup.add(actor.mesh);
    }

    this.bouquetRoot.add(this.wrapGroup, this.flowerGroup);
    this.scene.add(this.bouquetRoot);

    // Three iridescent blue Morpho butterflies (hero + 2 garden companions)
    this.butterflies = [
      createButterflyRig(this.butterflyMatBundle.material),
      createButterflyRig(this.butterflyMatBundle.material),
      createButterflyRig(this.butterflyMatBundle.material),
    ];
    this.butterflies[0].group.scale.setScalar(1.05);
    this.butterflies[1].group.scale.setScalar(0.001);
    this.butterflies[2].group.scale.setScalar(0.001);
    for (const bf of this.butterflies) {
      this.scene.add(bf.group);
    }

    // Sparkle & firefly particles overlaid cleanly above the text mosaic
    this.particles = createParticleSystem();
    this.particleScene.add(this.particles.points);

    this.bindEvents();
    this.startLoop();
  }

  private getCameraPreset(phase: ScenePhase, aspect: number): CameraGoal {
    const isPortrait = aspect < 0.88;
    const portraitScale = isPortrait ? clamp(0.88 / Math.max(aspect, 0.42), 1.0, 1.9) : 1.0;

    switch (phase) {
      case 'intro':
        return {
          // Closer on portrait so the lone Morpho butterfly fills the tall frame
          position: new THREE.Vector3(0, 0.24, 11.1 * portraitScale * (isPortrait ? 0.74 : 1.0)),
          target: new THREE.Vector3(0, -0.58, 0),
        };
      case 'forming':
      case 'bouquet':
        return {
          position: new THREE.Vector3(0, 0.24, 11.1 * portraitScale),
          target: new THREE.Vector3(0, -0.58, 0),
        };
      case 'garden':
        return {
          position: new THREE.Vector3(0, 4.3 * (isPortrait ? 1.15 : 1.0), 12.2 * portraitScale),
          target: new THREE.Vector3(0, -1.15, 0),
        };
      case 'heart': {
        // Frame the full floral heart (outline + petal overhang) so the note card never hides its tip.
        const viewWidthPx = Math.max(this.container.clientWidth, 1);
        const hasSideNote =
          viewWidthPx >= FlowerSceneController.SIDE_NOTE_MIN_WIDTH && aspect > 1.15;

        if (hasSideNote) {
          // Note card docks to the right, so the heart keeps a large frame and centers in the left pane.
          const z = 15.6;
          const visibleH = 2 * z * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
          const visibleW = visibleH * aspect;
          const shiftX =
            ((FlowerSceneController.SIDE_NOTE_SPAN_PX / 2) / viewWidthPx) * visibleW;
          return {
            position: new THREE.Vector3(shiftX, 0.92, z),
            target: new THREE.Vector3(shiftX, 0.34, 0),
          };
        }

        // Note card stacks under the heart: keep the heart in the upper half of the viewport.
        const HEART_SPAN_H = 8.9; // heart curve 6.65 + widest bloom overhang (lily petals + stems)
        const HEART_SPAN_W = 9.9;
        const visibleH = Math.max(HEART_SPAN_H / 0.5, HEART_SPAN_W / (0.86 * aspect));
        const z = visibleH / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)));
        const targetY = 0.58 - 0.16 * visibleH; // heart center sits 34% down from the top edge
        return {
          position: new THREE.Vector3(0, targetY + 0.9, z),
          target: new THREE.Vector3(0, targetY, 0),
        };
      }
    }
  }

  private animateCameraTo(phase: ScenePhase): void {
    const aspect = Math.max(this.container.clientWidth, 1) / Math.max(this.container.clientHeight, 1);
    this.cameraGoal = this.getCameraPreset(phase, aspect);
    this.cameraStartPos.copy(this.camera.position);
    this.cameraStartTarget.copy(this.controls.target);
    this.cameraLerpProgress = 0;
    this.cameraLerpActive = true;
  }

  private snapshotActorPoses(): void {
    for (const actor of this.actors) {
      actor.fromPose.position.copy(actor.mesh.position);
      actor.fromPose.quaternion.copy(actor.mesh.quaternion);
      actor.fromPose.scale = actor.mesh.scale.x;
    }
  }

  private setPhase(next: ScenePhase): void {
    this.phase = next;
    this.onPhaseChange(next);
  }

  /**
   * Starts Act 1: Morpho butterfly sweeps up while materializing the all-in-one bouquet.
   */
  public startExperience(): void {
    if (this.phase !== 'intro') return;
    this.formingElapsed = 0;
    this.flowerMatBundle.uniforms.uRevealY.value = -3.8;
    this.wrapMatBundle.uniforms.uRevealY.value = -3.8;
    this.wrapDissolveCurrent = 0;
    this.wrapDissolveTarget = 0;
    this.wrapMatBundle.uniforms.uDissolve.value = 0;
    this.wrapGroup.visible = true;

    const aspect = Math.max(this.container.clientWidth, 1) / Math.max(this.container.clientHeight, 1);
    const goal = this.getCameraPreset('bouquet', aspect);
    this.camera.position.set(goal.position.x - 1.8, goal.position.y + 0.6, goal.position.z * 1.12);
    this.controls.target.copy(goal.target);
    this.animateCameraTo('bouquet');

    this.setPhase('forming');
  }

  /**
   * Triggers the Easter Egg sequence: Bouquet -> Blooming Flower Garden -> Heart (Love).
   */
  public triggerBloomToHeart(): void {
    if (this.phase === 'intro' || this.phase === 'forming') return;
    this.snapshotActorPoses();
    this.transitionDuration = this.reducedMotion ? 0.8 : 2.3;
    this.transitionProgress = 0;
    this.wrapDissolveTarget = 1.0;
    this.gardenHoldTimer = 0;
    this.autoProceedToHeart = true;
    this.hoverBouquet = false;
    this.renderer.domElement.style.cursor = 'grab';

    this.particles.burstDissolve(new THREE.Vector3(0, -0.8, 0), 340);
    this.animateCameraTo('garden');
    this.setPhase('garden');
  }

  public goToGarden(): void {
    if (this.phase === 'intro' || this.phase === 'forming') return;
    const wasBouquet = this.phase === 'bouquet';
    this.snapshotActorPoses();
    this.transitionDuration = this.reducedMotion ? 0.7 : 2.1;
    this.transitionProgress = 0;
    this.wrapDissolveTarget = 1.0;
    this.autoProceedToHeart = false;
    if (wasBouquet) {
      this.particles.burstDissolve(new THREE.Vector3(0, -0.8, 0), 300);
    }
    this.animateCameraTo('garden');
    this.setPhase('garden');
  }

  public goToHeart(): void {
    if (this.phase === 'intro' || this.phase === 'forming') return;
    this.snapshotActorPoses();
    this.transitionDuration = this.reducedMotion ? 0.8 : 2.6;
    this.transitionProgress = 0;
    this.wrapDissolveTarget = 1.0;
    this.autoProceedToHeart = false;
    this.animateCameraTo('heart');
    this.setPhase('heart');
  }

  public goToBouquet(): void {
    if (this.phase === 'intro' || this.phase === 'forming') return;
    this.snapshotActorPoses();
    this.transitionDuration = this.reducedMotion ? 0.7 : 2.1;
    this.transitionProgress = 0;
    this.wrapDissolveTarget = 0.0;
    this.wrapGroup.visible = true;
    this.autoProceedToHeart = false;
    this.animateCameraTo('bouquet');
    this.setPhase('bouquet');
  }

  private getTargetPose(actor: FloralActor): Pose {
    if (this.phase === 'garden') return actor.gardenPose;
    if (this.phase === 'heart') return actor.heartPose;
    return actor.bouquetPose;
  }

  private bindEvents(): void {
    const dom = this.renderer.domElement;

    const onPointerDown = (e: PointerEvent) => {
      this.pointerDownPos.set(e.clientX, e.clientY);
      this.pointerMoved = false;
    };

    const onPointerMove = (e: PointerEvent) => {
      const dx = e.clientX - this.pointerDownPos.x;
      const dy = e.clientY - this.pointerDownPos.y;
      if (dx * dx + dy * dy > 64) {
        this.pointerMoved = true;
      }

      if (this.phase === 'bouquet') {
        const hit = this.hitTestBouquet(e.clientX, e.clientY);
        this.hoverBouquet = hit;
        dom.style.cursor = hit ? 'pointer' : 'grab';
      } else {
        this.hoverBouquet = false;
        dom.style.cursor = 'grab';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (this.pointerMoved || this.phase !== 'bouquet') return;
      if (this.hitTestBouquet(e.clientX, e.clientY)) {
        this.triggerBloomToHeart();
      }
    };

    const onResize = () => {
      if (this.isDisposed) return;
      const width = Math.max(this.container.clientWidth, 1);
      const height = Math.max(this.container.clientHeight, 1);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(width, height);

      const rtW = Math.max(1, Math.floor(width * dpr));
      const rtH = Math.max(1, Math.floor(height * dpr));
      this.mrtTarget.setSize(rtW, rtH);
      this.mosaicPass.updateSize(width, height, dpr);
    };

    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', onResize);

    this.unbindEvents = () => {
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
    };
  }

  private unbindEvents: () => void = () => {};

  private hitTestBouquet(clientX: number, clientY: number): boolean {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObject(this.bouquetRoot, true);
    return hits.length > 0;
  }

  private applyWingPose(rig: ButterflyRig, t: number, speed: number, phaseOffset: number): void {
    // Negative on the left, positive on the right lifts both wing tips into a raised V.
    const amplitude = this.reducedMotion ? 0.06 : BUTTERFLY_FLAP_AMPLITUDE;
    const lift = BUTTERFLY_BASE_TILT + Math.sin(t * speed + phaseOffset) * amplitude;
    rig.leftWing.rotation.z = -lift;
    rig.rightWing.rotation.z = lift;
  }

  private updateButterflies(dt: number, t: number): void {
    // Hero Morpho butterfly path tailored per act
    const hero = this.butterflies[0];
    const flapSpeed = this.reducedMotion ? 3.5 : 14.5;
    this.applyWingPose(hero, t, flapSpeed, 0);

    // Hero Morpho is the sole subject of the intro, so it enters larger and settles into an accent
    const heroScaleTarget = this.phase === 'intro' ? 1.9 : this.phase === 'forming' ? 1.55 : 1.05;
    hero.group.scale.setScalar(lerp(hero.group.scale.x, heroScaleTarget, Math.min(1, dt * 2.6)));

    if (this.phase === 'intro') {
      // Narrow portrait screens use a tighter orbit so the hero stays inside the closer intro frame
      const narrow = this.camera.aspect < 0.9;
      const orbitX = narrow ? 1.15 : 2.4;
      const orbitZ = narrow ? 0.7 : 1.4;
      const a = t * 0.65;
      this.tmpButterflyPos.set(
        Math.sin(a) * orbitX,
        0.75 + Math.sin(a * 2.0) * 0.65,
        Math.cos(a) * orbitZ
      );
      this.tmpButterflyLook.set(
        Math.sin(a + 0.1) * orbitX,
        0.75 + Math.sin((a + 0.1) * 2.0) * 0.65,
        Math.cos(a + 0.1) * orbitZ
      );
      hero.group.position.copy(this.tmpButterflyPos);
      hero.group.lookAt(this.tmpButterflyLook);
      if (!this.reducedMotion) {
        this.particles.emitTrail(hero.group.position, 4, 'morpho');
      }
    } else if (this.phase === 'forming') {
      const p = clamp(this.formingElapsed / (this.reducedMotion ? 1.1 : 5.0), 0, 1);
      const spiralAngle = -2.2 + p * Math.PI * 3.6;
      const spiralR = lerp(3.4, 1.85, p) + Math.sin(p * Math.PI) * 0.6;
      const spiralY = lerp(-3.1, 2.55, p);

      this.tmpButterflyPos.set(
        Math.cos(spiralAngle) * spiralR,
        spiralY,
        Math.sin(spiralAngle) * spiralR
      );
      const nextAngle = spiralAngle + 0.12;
      this.tmpButterflyLook.set(
        Math.cos(nextAngle) * spiralR,
        spiralY + 0.16,
        Math.sin(nextAngle) * spiralR
      );
      hero.group.position.copy(this.tmpButterflyPos);
      hero.group.lookAt(this.tmpButterflyLook);
      this.particles.emitTrail(hero.group.position, 7, 'morpho');
    } else if (this.phase === 'bouquet') {
      const a = t * 0.48;
      this.tmpButterflyPos.set(
        Math.cos(a) * 1.95,
        2.55 + Math.sin(a * 2.1) * 0.34,
        Math.sin(a) * 1.75
      );
      this.tmpButterflyLook.set(
        Math.cos(a + 0.1) * 1.95,
        2.55 + Math.sin((a + 0.1) * 2.1) * 0.34,
        Math.sin(a + 0.1) * 1.75
      );
      hero.group.position.lerp(this.tmpButterflyPos, Math.min(1, dt * 4.0));
      hero.group.lookAt(this.tmpButterflyLook);
      if (!this.reducedMotion && Math.random() < 0.55) {
        this.particles.emitTrail(hero.group.position, 2, 'morpho');
      }
    } else if (this.phase === 'garden') {
      const a = t * 0.52;
      this.tmpButterflyPos.set(
        Math.cos(a) * 4.4,
        0.55 + Math.sin(a * 2.3) * 0.55,
        Math.sin(a * 0.8) * 3.2
      );
      this.tmpButterflyLook.set(
        Math.cos(a + 0.1) * 4.4,
        0.55 + Math.sin((a + 0.1) * 2.3) * 0.55,
        Math.sin((a + 0.1) * 0.8) * 3.2
      );
      hero.group.position.lerp(this.tmpButterflyPos, Math.min(1, dt * 3.0));
      hero.group.lookAt(this.tmpButterflyLook);
      if (!this.reducedMotion) {
        this.particles.emitTrail(hero.group.position, 2, 'morpho');
      }
    } else if (this.phase === 'heart') {
      // Dance gracefully above the twin upper curves of the heart
      const a = t * 0.55;
      this.tmpButterflyPos.set(
        Math.sin(a) * 2.6,
        2.95 + Math.sin(a * 2.0) * 0.42,
        1.15 + Math.cos(a) * 0.9
      );
      this.tmpButterflyLook.set(
        Math.sin(a + 0.12) * 2.6,
        2.95 + Math.sin((a + 0.12) * 2.0) * 0.42,
        1.15 + Math.cos(a + 0.12) * 0.9
      );
      hero.group.position.lerp(this.tmpButterflyPos, Math.min(1, dt * 3.2));
      hero.group.lookAt(this.tmpButterflyLook);
      if (!this.reducedMotion && Math.random() < 0.6) {
        this.particles.emitTrail(hero.group.position, 2, 'morpho');
      }
    }

    // Companion Morpho butterflies appear during Garden & Heart acts
    const showCompanions = this.phase === 'garden' || this.phase === 'heart';
    for (let idx = 1; idx < this.butterflies.length; idx++) {
      const bf = this.butterflies[idx];
      const targetScale = showCompanions ? (idx === 1 ? 0.86 : 0.78) : 0.001;
      const curScale = lerp(bf.group.scale.x, targetScale, Math.min(1, dt * 3.5));
      bf.group.scale.setScalar(curScale);

      const phaseOff = idx * 2.4;
      this.applyWingPose(bf, t, flapSpeed * 0.92, phaseOff);

      if (curScale > 0.05) {
        const a = t * (0.42 + idx * 0.1) + phaseOff;
        if (this.phase === 'garden') {
          this.tmpButterflyPos.set(
            Math.sin(a * 1.1) * (3.6 + idx * 1.3),
            0.25 + idx * 0.45 + Math.cos(a * 2.1) * 0.4,
            Math.cos(a * 0.9) * (2.6 + idx * 0.8)
          );
          this.tmpButterflyLook.set(
            Math.sin((a + 0.1) * 1.1) * (3.6 + idx * 1.3),
            0.25 + idx * 0.45 + Math.cos((a + 0.1) * 2.1) * 0.4,
            Math.cos((a + 0.1) * 0.9) * (2.6 + idx * 0.8)
          );
        } else {
          const sign = idx === 1 ? -1 : 1;
          this.tmpButterflyPos.set(
            sign * (3.1 + Math.sin(a) * 0.9),
            1.4 + Math.cos(a * 1.5) * 1.25,
            1.1 + Math.sin(a * 1.2) * 0.8
          );
          this.tmpButterflyLook.set(
            sign * (3.1 + Math.sin(a + 0.1) * 0.9),
            1.4 + Math.cos((a + 0.1) * 1.5) * 1.25,
            1.1 + Math.sin((a + 0.1) * 1.2) * 0.8
          );
        }
        bf.group.position.lerp(this.tmpButterflyPos, Math.min(1, dt * 2.8));
        bf.group.lookAt(this.tmpButterflyLook);
        if (!this.reducedMotion && Math.random() < 0.35) {
          this.particles.emitTrail(bf.group.position, 1, 'morpho');
        }
      }
    }
  }

  /**
   * Freezes every time-driven animation (auto-orbit, wing flap, sway, particles, transitions)
   * while keeping manual drag/zoom and the current frame visible.
   */
  public setPaused(next: boolean): void {
    if (this.paused === next) return;
    this.paused = next;
    if (next) {
      this.controls.autoRotate = false;
      // Flush any leftover orbit damping so the frozen frame does not drift by a few pixels
      this.controls.enableDamping = false;
      this.controls.update();
    } else {
      this.controls.enableDamping = true;
    }
  }

  private startLoop(): void {
    const tick = () => {
      if (this.isDisposed) return;
      this.rafId = requestAnimationFrame(tick);

      const rawDt = Math.min(this.clock.getDelta(), 0.05);
      const dt = this.paused ? 0 : rawDt;
      this.elapsed += dt;

      this.flowerMatBundle.uniforms.uTime.value = this.elapsed;
      this.wrapMatBundle.uniforms.uTime.value = this.elapsed;
      this.butterflyMatBundle.uniforms.uTime.value = this.elapsed;

      // Subtle highlight when hovering the clickable bouquet
      const hlTarget = this.hoverBouquet && this.phase === 'bouquet' ? 1.0 : 0.0;
      this.flowerMatBundle.uniforms.uHighlight.value = lerp(
        this.flowerMatBundle.uniforms.uHighlight.value,
        hlTarget,
        Math.min(1, dt * 6.0)
      );
      this.wrapMatBundle.uniforms.uHighlight.value = this.flowerMatBundle.uniforms.uHighlight.value;

      // Act 1: Forming bouquet bottom-to-top reveal
      if (this.phase === 'forming') {
        const dur = this.reducedMotion ? 1.1 : 5.0;
        this.formingElapsed += dt;
        const p = clamp(this.formingElapsed / dur, 0, 1);
        const revealY = lerp(-3.8, 4.6, easeInOutCubic(p));
        this.flowerMatBundle.uniforms.uRevealY.value = revealY;
        this.wrapMatBundle.uniforms.uRevealY.value = revealY;

        if (p >= 1.0) {
          this.flowerMatBundle.uniforms.uRevealY.value = 12.0;
          this.wrapMatBundle.uniforms.uRevealY.value = 12.0;
          this.setPhase('bouquet');
        }
      }

      // Wrap dissolve animation
      this.wrapDissolveCurrent = lerp(
        this.wrapDissolveCurrent,
        this.wrapDissolveTarget,
        Math.min(1, dt * 2.6)
      );
      this.wrapMatBundle.uniforms.uDissolve.value = this.wrapDissolveCurrent;
      this.wrapGroup.visible = this.wrapDissolveCurrent < 0.985;

      // Auto-advance from Garden Meadow -> Heart Formation during the Easter Egg reveal
      if (this.phase === 'garden' && this.autoProceedToHeart && this.transitionProgress >= 0.85) {
        this.gardenHoldTimer += dt;
        if (this.gardenHoldTimer >= (this.reducedMotion ? 1.2 : 2.6)) {
          this.autoProceedToHeart = false;
          this.goToHeart();
        }
      }

      // Update floral actor transitions + gentle living breeze sway
      if (this.transitionProgress < 1.0) {
        this.transitionProgress = Math.min(1.0, this.transitionProgress + dt / this.transitionDuration);
      }

      const swayStrength = this.reducedMotion ? 0.0 : this.phase === 'bouquet' ? 0.018 : 0.045;

      for (const actor of this.actors) {
        const target = this.getTargetPose(actor);
        const localT = clamp((this.transitionProgress - actor.stagger) / (1.0 - actor.stagger), 0, 1);
        const eased = easeInOutCubic(localT);

        this.tmpPos.lerpVectors(actor.fromPose.position, target.position, eased);
        // Add graceful upward floral drift arc mid-flight
        if (localT > 0.001 && localT < 0.999) {
          this.tmpPos.y += Math.sin(localT * Math.PI) * actor.arcLift;
        }

        this.tmpQuat.slerpQuaternions(actor.fromPose.quaternion, target.quaternion, eased);

        if (swayStrength > 0) {
          const swayX = Math.sin(this.elapsed * 1.45 + actor.swaySeed) * swayStrength;
          const swayZ = Math.cos(this.elapsed * 1.15 + actor.swaySeed * 1.3) * swayStrength;
          this.tmpSwayQuat.setFromAxisAngle(this.tmpAxisX, swayX);
          this.tmpQuat.multiply(this.tmpSwayQuat);
          this.tmpSwayQuat.setFromAxisAngle(this.tmpAxisZ, swayZ);
          this.tmpQuat.multiply(this.tmpSwayQuat);
        }

        const scaleVal = lerp(actor.fromPose.scale, target.scale, easeOutQuart(localT));
        actor.mesh.position.copy(this.tmpPos);
        actor.mesh.quaternion.copy(this.tmpQuat);
        actor.mesh.scale.setScalar(Math.max(0.0005, scaleVal));
        actor.mesh.visible = scaleVal > 0.015;
      }

      // Smooth camera preset transitions
      if (this.cameraLerpActive) {
        this.cameraLerpProgress = Math.min(1.0, this.cameraLerpProgress + dt / 1.9);
        const k = easeInOutCubic(this.cameraLerpProgress);
        this.camera.position.lerpVectors(this.cameraStartPos, this.cameraGoal.position, k);
        this.controls.target.lerpVectors(this.cameraStartTarget, this.cameraGoal.target, k);
        if (this.cameraLerpProgress >= 1.0) {
          this.cameraLerpActive = false;
        }
      }

      // Gentle auto-orbit only when viewing the whole bouquet from a comfortable distance
      const camDist = this.camera.position.distanceTo(this.controls.target);
      this.mosaicPass.updateCameraDistance(camDist);
      this.controls.autoRotate =
        !this.paused &&
        !this.reducedMotion &&
        !this.cameraLerpActive &&
        this.phase === 'bouquet' &&
        camDist > 5.8;

      this.controls.update();
      if (!this.paused) {
        this.updateButterflies(dt, this.elapsed);
      }

      const heartTargetStrength = this.phase === 'heart' ? 1.0 : 0.0;
      this.heartFireflyStrength = lerp(this.heartFireflyStrength, heartTargetStrength, Math.min(1, dt * 1.8));
      this.particles.update(dt, this.elapsed, this.heartFireflyStrength);

      // PASS 1: Render 3D procedural flowers + semantic IDs into dual MRT render target
      this.renderer.setRenderTarget(this.mrtTarget);
      this.renderer.setClearColor(0x000000, 0);
      this.renderer.clear(true, true, false);
      this.renderer.render(this.scene, this.camera);

      // PASS 2: Full-screen colored ASCII/text-mosaic post-process to screen
      this.renderer.setRenderTarget(null);
      this.renderer.setClearColor(0x000000, 1);
      this.renderer.clear(true, true, false);
      this.renderer.render(this.mosaicPass.scene, this.mosaicPass.camera);

      // PASS 3: Crisp luminous stardust & heart fireflies on top
      this.renderer.clearDepth();
      this.renderer.render(this.particleScene, this.camera);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  public dispose(): void {
    this.isDisposed = true;
    cancelAnimationFrame(this.rafId);
    this.unbindEvents();
    this.controls.dispose();

    Object.values(this.geometries).forEach((g) => g.dispose());
    this.wrapPaperGeo.dispose();
    this.wrapRibbonGeo.dispose();
    this.wrapStemsGeo.dispose();
    this.flowerMatBundle.material.dispose();
    this.wrapMatBundle.material.dispose();
    this.butterflyMatBundle.material.dispose();

    this.mrtTarget.dispose();
    this.glyphAtlas.dispose();
    this.mosaicPass.dispose();
    this.particles.dispose();

    this.renderer.dispose();
    if (this.renderer.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
