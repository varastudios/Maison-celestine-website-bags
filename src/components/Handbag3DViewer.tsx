import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCcw, ZoomIn, ZoomOut, Sun, Moon, RotateCw } from 'lucide-react';
import type { HandbagProduct } from '../data/handbags';
import { buildHandbagModel, type BuiltHandbagModel } from '../three/handbagBuilder';

export type CameraPresetKey = 'signature' | 'hardware' | 'pleats' | 'strap';
export type AtelierMood = 'sky' | 'aubergine';

interface CameraPreset {
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: Record<CameraPresetKey, CameraPreset> = {
  signature: {
    label: '3/4 View',
    position: [1.35, 1.48, 2.75],
    target: [0, 0.92, 0],
  },
  hardware: {
    label: 'Hardware',
    position: [0.42, 0.96, 1.65],
    target: [0.12, 0.78, 0.18],
  },
  pleats: {
    label: 'Pleat Drape',
    position: [-1.45, 0.75, 1.95],
    target: [0, 0.52, 0],
  },
  strap: {
    label: 'Strap & Clasp',
    position: [1.15, 2.05, 1.85],
    target: [0.35, 1.32, 0],
  },
};

const _targetCamPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

interface Handbag3DViewerProps {
  bag: HandbagProduct;
  heightClass?: string;
  showPresetBar?: boolean;
  defaultMood?: AtelierMood;
  compactControls?: boolean;
}

export function Handbag3DViewer({
  bag,
  heightClass = 'h-[420px] sm:h-[480px] lg:h-[560px]',
  showPresetBar = true,
  defaultMood = 'sky',
  compactControls = false,
}: Handbag3DViewerProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [mood, setMood] = useState<AtelierMood>(defaultMood);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [activePreset, setActivePreset] = useState<CameraPresetKey>('signature');
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(false);

  // Refs bridging React state into the persistent Three.js loop without re-creating the renderer
  const bagRef = useRef<HandbagProduct>(bag);
  bagRef.current = bag;

  const autoRotateRef = useRef<boolean>(autoRotate);
  autoRotateRef.current = autoRotate;

  const moodRef = useRef<AtelierMood>(mood);
  moodRef.current = mood;

  const sceneApiRef = useRef<{
    swapBag: (nextBag: HandbagProduct) => void;
    applyMood: (nextMood: AtelierMood) => void;
    goToPreset: (preset: CameraPresetKey) => void;
    zoomBy: (factor: number) => void;
    setAutoRotate: (enabled: boolean) => void;
  } | null>(null);

  // Initialize Three.js WebGL stage once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.touchAction = 'none';
    container.appendChild(canvas);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;
    renderer.setSize(width, height, false);

    const scene = new THREE.Scene();
    const initialBg = moodRef.current === 'sky' ? 0xe7feff : 0x260008;
    scene.background = new THREE.Color(initialBg);
    scene.fog = new THREE.FogExp2(initialBg, 0.052);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    const initialPreset = CAMERA_PRESETS.signature;
    camera.position.set(...initialPreset.position);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 1.45;
    controls.maxDistance = 4.9;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(...initialPreset.target);
    controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
    controls.autoRotateSpeed = 1.25;
    controls.update();

    // Three-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(0xc9fbff, 0x3e000c, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5ea, 1.85);
    keyLight.position.set(3.2, 5.2, 3.6);
    keyLight.castShadow = !isSoftwareGl;
    if (keyLight.castShadow) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 16;
      const d = 2.6;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc9fbff, 0.95);
    rimLight.position.set(-3.4, 2.8, -3.0);
    scene.add(rimLight);

    // Sculpted Boutique Pedestal (Sky Porcelain top + Aubergine trim ring + ground studio disc)
    const plinthGroup = new THREE.Group();

    const plinthMat = new THREE.MeshPhysicalMaterial({
      color: 0xc9fbff,
      roughness: 0.35,
      metalness: 0.04,
      clearcoat: 0.25,
    });
    const plinthBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 1.26, 0.14, 64),
      plinthMat,
    );
    plinthBase.position.y = -0.07;
    plinthBase.receiveShadow = true;
    plinthGroup.add(plinthBase);

    const trimRingMat = new THREE.MeshPhysicalMaterial({
      color: 0x3e000c,
      roughness: 0.25,
      metalness: 0.45,
      clearcoat: 0.5,
    });
    const trimRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.19, 0.014, 16, 72),
      trimRingMat,
    );
    trimRing.rotation.x = Math.PI / 2;
    trimRing.position.y = 0.002;
    plinthGroup.add(trimRing);

    const studioFloorMat = new THREE.MeshStandardMaterial({
      color: moodRef.current === 'sky' ? 0xd9fbff : 0x1e0006,
      roughness: 0.9,
      metalness: 0.0,
    });
    const studioFloor = new THREE.Mesh(
      new THREE.CircleGeometry(14, 64),
      studioFloorMat,
    );
    studioFloor.rotation.x = -Math.PI / 2;
    studioFloor.position.y = -0.142;
    studioFloor.receiveShadow = true;
    plinthGroup.add(studioFloor);

    scene.add(plinthGroup);

    // Container for the active handbag model
    const bagRoot = new THREE.Group();
    scene.add(bagRoot);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    let currentBuilt: BuiltHandbagModel | null = null;
    let entranceSpinProgress = 1; // 0 -> 1 smooth spring entrance when swapping bag

    const loadBagModel = (targetBag: HandbagProduct) => {
      if (currentBuilt) {
        bagRoot.remove(currentBuilt.group);
        currentBuilt.dispose();
        currentBuilt = null;
      }
      currentBuilt = buildHandbagModel(targetBag, maxAnisotropy);
      bagRoot.add(currentBuilt.group);
      entranceSpinProgress = 0;
      bagRoot.scale.setScalar(0.92);
      bagRoot.rotation.y = -0.35;
    };

    loadBagModel(bagRef.current);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Camera transition state
    let transitionActive = false;
    _targetCamPos.set(...initialPreset.position);
    _targetLook.set(...initialPreset.target);

    const cancelTransition = () => {
      transitionActive = false;
    };
    controls.addEventListener('start', cancelTransition);

    // Render loop / on-demand coalescing
    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const needsContinuousLoop = () =>
      transitionActive ||
      entranceSpinProgress < 0.999 ||
      (!isSoftwareGl && autoRotateRef.current);

    const stepScene = (delta: number) => {
      // Smooth bag switch entrance animation
      if (entranceSpinProgress < 0.999) {
        entranceSpinProgress = THREE.MathUtils.damp(
          entranceSpinProgress,
          1,
          7.5,
          delta,
        );
        const s = THREE.MathUtils.lerp(0.92, 1.0, entranceSpinProgress);
        bagRoot.scale.setScalar(s);
        bagRoot.rotation.y = THREE.MathUtils.lerp(-0.35, 0, entranceSpinProgress);
      }

      // Smooth camera preset / zoom transition
      if (transitionActive) {
        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          _targetCamPos.x,
          6.5,
          delta,
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          _targetCamPos.y,
          6.5,
          delta,
        );
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          _targetCamPos.z,
          6.5,
          delta,
        );
        controls.target.x = THREE.MathUtils.damp(
          controls.target.x,
          _targetLook.x,
          6.5,
          delta,
        );
        controls.target.y = THREE.MathUtils.damp(
          controls.target.y,
          _targetLook.y,
          6.5,
          delta,
        );
        controls.target.z = THREE.MathUtils.damp(
          controls.target.z,
          _targetLook.z,
          6.5,
          delta,
        );

        if (
          camera.position.distanceTo(_targetCamPos) < 0.008 &&
          controls.target.distanceTo(_targetLook) < 0.008
        ) {
          camera.position.copy(_targetCamPos);
          controls.target.copy(_targetLook);
          transitionActive = false;
        }
      }

      controls.autoRotate = !isSoftwareGl && autoRotateRef.current && !transitionActive;
      controls.update();
    };

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const delta = Math.min((now - lastTime) / 1000, 0.08);
        lastTime = now;

        stepScene(delta);
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (!disposed && (renderDirty || needsContinuousLoop())) {
            requestRender();
          }
        };

        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    controls.addEventListener('change', requestRender);

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      requestRender();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };
    const handleContextRestored = () => {
      requestRender();
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    sceneApiRef.current = {
      swapBag: (nextBag) => {
        loadBagModel(nextBag);
        requestRender();
      },
      applyMood: (nextMood) => {
        const bgHex = nextMood === 'sky' ? 0xe7feff : 0x260008;
        scene.background = new THREE.Color(bgHex);
        scene.fog = new THREE.FogExp2(bgHex, 0.052);
        studioFloorMat.color.setHex(nextMood === 'sky' ? 0xd9fbff : 0x1e0006);
        plinthMat.color.setHex(nextMood === 'sky' ? 0xc9fbff : 0x4b0816);
        trimRingMat.color.setHex(nextMood === 'sky' ? 0x3e000c : 0xc9fbff);
        hemiLight.intensity = nextMood === 'sky' ? 0.85 : 0.72;
        requestRender();
      },
      goToPreset: (presetKey) => {
        const p = CAMERA_PRESETS[presetKey];
        _targetCamPos.set(...p.position);
        _targetLook.set(...p.target);
        transitionActive = true;
        requestRender();
      },
      zoomBy: (factor) => {
        const offset = camera.position.clone().sub(controls.target);
        const nextLength = THREE.MathUtils.clamp(
          offset.length() * factor,
          controls.minDistance,
          controls.maxDistance,
        );
        offset.setLength(nextLength);
        _targetCamPos.copy(controls.target).add(offset);
        _targetLook.copy(controls.target);
        transitionActive = true;
        requestRender();
      },
      setAutoRotate: () => {
        requestRender();
      },
    };

    // Initial render
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', cancelTransition);
      controls.removeEventListener('change', requestRender);
      controls.dispose();
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      if (currentBuilt) {
        currentBuilt.dispose();
      }
      plinthBase.geometry.dispose();
      plinthMat.dispose();
      trimRing.geometry.dispose();
      trimRingMat.dispose();
      studioFloor.geometry.dispose();
      studioFloorMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
      sceneApiRef.current = null;
    };
  }, []);

  // React to bag prop changes without tearing down WebGL
  useEffect(() => {
    sceneApiRef.current?.swapBag(bag);
  }, [bag]);

  useEffect(() => {
    sceneApiRef.current?.applyMood(mood);
  }, [mood]);

  const handlePreset = (key: CameraPresetKey) => {
    setActivePreset(key);
    sceneApiRef.current?.goToPreset(key);
  };

  const handleToggleAutoRotate = () => {
    const next = !autoRotate;
    setAutoRotate(next);
    sceneApiRef.current?.setAutoRotate(next);
  };

  if (webglUnavailable) {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-[#3E000C]/15 bg-[#E7FEFF] flex items-center justify-center`}
      >
        <img
          src={bag.image}
          alt={bag.alt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain p-6"
        />
        <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-[#3E000C] px-4 py-2 text-xs text-[#C9FBFF]">
          Displaying studio photograph — {bag.name}
        </div>
      </div>
    );
  }

  const isDarkSalon = mood === 'aubergine';

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-xl border transition-colors duration-300 ${
        isDarkSalon
          ? 'border-[#C9FBFF]/25 bg-[#260008]'
          : 'border-[#3E000C]/15 bg-[#E7FEFF]'
      }`}
    >
      {/* Dedicated isolated mount container for WebGL canvas */}
      <div
        ref={mountRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label={`Interactive 3D view of ${bag.name}. Drag to rotate and scroll to zoom.`}
        role="img"
      />

      {/* Top-Left Minimal 3D Instruction Label (Zero-pill clean text, no backdrop-blur) */}
      <div
        className={`pointer-events-none absolute top-4 left-4 rounded-lg px-3 py-1.5 text-xs font-medium tracking-wide ${
          isDarkSalon
            ? 'bg-[#3E000C]/90 text-[#C9FBFF] border border-[#C9FBFF]/20'
            : 'bg-[#FFFFFF]/92 text-[#3E000C] border border-[#3E000C]/12'
        }`}
      >
        Drag to Rotate 360° · Scroll to Zoom
      </div>

      {/* Top-Right Compact Utility Controls (Zoom, Reset, Mood) */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => sceneApiRef.current?.zoomBy(0.82)}
          title="Zoom in"
          aria-label="Zoom in"
          className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
            isDarkSalon
              ? 'border-[#C9FBFF]/25 bg-[#3E000C] text-[#C9FBFF] hover:bg-[#570616]'
              : 'border-[#3E000C]/15 bg-white text-[#3E000C] hover:bg-[#C9FBFF]'
          }`}
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => sceneApiRef.current?.zoomBy(1.22)}
          title="Zoom out"
          aria-label="Zoom out"
          className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
            isDarkSalon
              ? 'border-[#C9FBFF]/25 bg-[#3E000C] text-[#C9FBFF] hover:bg-[#570616]'
              : 'border-[#3E000C]/15 bg-white text-[#3E000C] hover:bg-[#C9FBFF]'
          }`}
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={handleToggleAutoRotate}
          title={autoRotate ? 'Pause rotation' : 'Auto rotate'}
          aria-label={autoRotate ? 'Pause rotation' : 'Auto rotate'}
          className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
            autoRotate
              ? isDarkSalon
                ? 'border-[#C9FBFF] bg-[#C9FBFF] text-[#3E000C]'
                : 'border-[#3E000C] bg-[#3E000C] text-[#C9FBFF]'
              : isDarkSalon
                ? 'border-[#C9FBFF]/25 bg-[#3E000C] text-[#C9FBFF] hover:bg-[#570616]'
                : 'border-[#3E000C]/15 bg-white text-[#3E000C] hover:bg-[#C9FBFF]'
          }`}
        >
          <RotateCw className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => handlePreset('signature')}
          title="Reset camera angle"
          aria-label="Reset camera angle"
          className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
            isDarkSalon
              ? 'border-[#C9FBFF]/25 bg-[#3E000C] text-[#C9FBFF] hover:bg-[#570616]'
              : 'border-[#3E000C]/15 bg-white text-[#3E000C] hover:bg-[#C9FBFF]'
          }`}
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setMood(isDarkSalon ? 'sky' : 'aubergine')}
          title={isDarkSalon ? 'Switch to Sky Atelier lighting' : 'Switch to Aubergine Salon lighting'}
          aria-label="Switch studio lighting mood"
          className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
            isDarkSalon
              ? 'border-[#C9FBFF]/25 bg-[#3E000C] text-[#C9FBFF] hover:bg-[#570616]'
              : 'border-[#3E000C]/15 bg-white text-[#3E000C] hover:bg-[#C9FBFF]'
          }`}
        >
          {isDarkSalon ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>

      {/* Bottom Camera Angle Preset Bar (Solid surface, no backdrop-blur over WebGL) */}
      {showPresetBar && (
        <div
          className={`absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-lg border p-1 ${
            compactControls ? 'max-w-[92%]' : 'max-w-[94%]'
          } ${
            isDarkSalon
              ? 'border-[#C9FBFF]/25 bg-[#3E000C]'
              : 'border-[#3E000C]/15 bg-white'
          }`}
        >
          {(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map((key) => {
            const active = activePreset === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handlePreset(key)}
                className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? isDarkSalon
                      ? 'bg-[#C9FBFF] text-[#3E000C]'
                      : 'bg-[#3E000C] text-[#C9FBFF]'
                    : isDarkSalon
                      ? 'text-[#C9FBFF]/80 hover:text-[#C9FBFF]'
                      : 'text-[#3E000C]/75 hover:bg-[#E7FEFF] hover:text-[#3E000C]'
                }`}
              >
                {CAMERA_PRESETS[key].label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
