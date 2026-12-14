import React, { useEffect, useRef, useState } from 'react';
import type * as ThreeNamespace from 'three';

interface HeroThreeCanvasProps {
  screenshotUrl?: string;
  onWebglUnavailable?: () => void;
}

type ThreeModule = typeof ThreeNamespace;

function drawPhoneScreenTexture(THREE: ThreeModule): ThreeNamespace.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  const bgGrad = ctx.createLinearGradient(0, 0, 512, 1024);
  bgGrad.addColorStop(0, '#0D1326');
  bgGrad.addColorStop(1, '#070A16');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 1024);

  ctx.fillStyle = '#947DFF';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('VOW STAYS · LIVE', 36, 76);

  ctx.fillStyle = '#F4F6FB';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText('Multi-Slot &', 36, 134);
  ctx.fillText('Full-Day Stays', 36, 178);

  ctx.fillStyle = 'rgba(124, 92, 255, 0.22)';
  ctx.beginPath();
  ctx.roundRect(32, 224, 448, 220, 28);
  ctx.fill();
  ctx.strokeStyle = 'rgba(148, 125, 255, 0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#5DE6FF';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('REACT NATIVE CLI · ANDROID + iOS', 56, 272);

  ctx.fillStyle = '#F4F6FB';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('Razorpay + Google Maps', 56, 326);
  ctx.fillStyle = '#B4BED6';
  ctx.font = '20px sans-serif';
  ctx.fillText('Dynamic slot locking & Meta SDK', 56, 368);

  ctx.fillStyle = '#FFB020';
  ctx.beginPath();
  ctx.roundRect(56, 392, 210, 36, 18);
  ctx.fill();
  ctx.fillStyle = '#120D02';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('Verified on Stores', 82, 416);

  const rows = [
    { title: 'KNF WAS@SG', sub: 'IoT Weather Tower · FCM Alerts', accent: '#22D3EE' },
    { title: 'Kadugudabba Apps', sub: 'iOS Stabilization & Store Release', accent: '#947DFF' },
    { title: 'MorningPail Study', sub: 'RN + Express + PostgreSQL CRM', accent: '#10B981' },
  ];

  rows.forEach((row, idx) => {
    const y = 480 + idx * 145;
    ctx.fillStyle = 'rgba(22, 29, 52, 0.92)';
    ctx.beginPath();
    ctx.roundRect(32, y, 448, 122, 22);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
    ctx.stroke();

    ctx.fillStyle = row.accent;
    ctx.beginPath();
    ctx.arc(68, y + 61, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F4F6FB';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(row.title, 100, y + 54);
    ctx.fillStyle = '#B4BED6';
    ctx.font = '19px sans-serif';
    ctx.fillText(row.sub, 100, y + 88);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawLaptopScreenTexture(THREE: ThreeModule): ThreeNamespace.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 480;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#090E1D';
  ctx.fillRect(0, 0, 768, 480);

  ctx.fillStyle = '#111830';
  ctx.fillRect(0, 0, 768, 48);
  ['#EF4444', '#F59E0B', '#10B981'].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(28 + i * 22, 24, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#B4BED6';
  ctx.font = '16px monospace';
  ctx.fillText('RBAC Admin CRM · Node.js + PostgreSQL', 110, 29);

  ctx.fillStyle = '#0E1428';
  ctx.fillRect(0, 48, 168, 432);
  ['Overview', 'Subscriptions', 'Wallet Ledger', 'IST Cutoff', 'Rider POD'].forEach((item, i) => {
    const y = 84 + i * 48;
    if (i === 0) {
      ctx.fillStyle = 'rgba(124, 92, 255, 0.28)';
      ctx.beginPath();
      ctx.roundRect(14, y - 22, 140, 34, 10);
      ctx.fill();
    }
    ctx.fillStyle = i === 0 ? '#F4F6FB' : '#94A3B8';
    ctx.font = '15px sans-serif';
    ctx.fillText(item, 28, y);
  });

  ctx.fillStyle = '#151E3B';
  ctx.beginPath();
  ctx.roundRect(196, 76, 260, 140, 16);
  ctx.fill();
  ctx.fillStyle = '#5DE6FF';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('SAMPLE CRM VIEW', 216, 108);
  ctx.fillStyle = '#F4F6FB';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('Farmer Batches', 216, 148);
  ctx.fillStyle = '#B4BED6';
  ctx.font = '15px sans-serif';
  ctx.fillText('Charged on delivery POD', 216, 182);

  ctx.fillStyle = '#151E3B';
  ctx.beginPath();
  ctx.roundRect(476, 76, 260, 140, 16);
  ctx.fill();
  ctx.fillStyle = '#947DFF';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('API + WEBSOCKETS', 496, 108);
  ctx.fillStyle = '#F4F6FB';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('Express + Render', 496, 148);
  ctx.fillStyle = '#B4BED6';
  ctx.font = '15px sans-serif';
  ctx.fillText('PostgreSQL · Firebase FCM', 496, 182);

  ctx.fillStyle = '#131A33';
  ctx.beginPath();
  ctx.roundRect(196, 236, 540, 212, 16);
  ctx.fill();

  ctx.strokeStyle = '#22D3EE';
  ctx.lineWidth = 4;
  ctx.beginPath();
  const points = [390, 355, 368, 320, 332, 295, 282];
  points.forEach((py, idx) => {
    const px = 226 + idx * 78;
    if (idx === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const HeroThreeCanvas: React.FC<HeroThreeCanvasProps> = ({
  screenshotUrl,
  onWebglUnavailable,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    let cleanupFn: (() => void) | null = null;

    const initScene = async () => {
      // Probe WebGL support before importing Three.js chunk
      const isSoftwareGl = (() => {
        try {
          const probeCanvas = document.createElement('canvas');
          const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
          if (!gl) return true;
          const ext = gl.getExtension('WEBGL_debug_renderer_info');
          const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
          const gpu = String(gl.getParameter(param));
          gl.getExtension('WEBGL_lose_context')?.loseContext();
          return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
        } catch {
          return true;
        }
      })();

      if (isSoftwareGl) {
        onWebglUnavailable?.();
        return;
      }

      const [THREE, { RoomEnvironment }] = await Promise.all([
        import('three'),
        import('three/examples/jsm/environments/RoomEnvironment.js'),
      ]);

      if (disposed || !container) return;

      let renderer: ThreeNamespace.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
      } catch {
        onWebglUnavailable?.();
        return;
      }

      const width = container.clientWidth || 520;
      const height = container.clientHeight || 420;

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();

      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      const envTexture = pmremGenerator.fromScene(roomEnv, 0.04).texture;
      scene.environment = envTexture;
      roomEnv.dispose();
      pmremGenerator.dispose();

      // Stitch camera coordinates: (0, 0.4, 6.2)
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0.4, 6.2);
      camera.lookAt(0, 0.05, 0);

      // Lighting matching Stitch hero-three.html + subtle key fill
      const hemiLight = new THREE.HemisphereLight(0x94a3ff, 0x090d1a, 0.7);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.25);
      keyLight.position.set(3.5, 5, 5);
      scene.add(keyLight);

      const violetLight = new THREE.PointLight(0x7c5cff, 4.2, 16, 1.6);
      violetLight.position.set(-3, 2.5, 3);
      scene.add(violetLight);

      const cyanLight = new THREE.PointLight(0x22d3ee, 4.0, 16, 1.6);
      cyanLight.position.set(3, -1.5, 3);
      scene.add(cyanLight);

      const stageGroup = new THREE.Group();
      scene.add(stageGroup);

      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      const phoneScreenTex = drawPhoneScreenTexture(THREE);
      phoneScreenTex.anisotropy = maxAniso;

      const laptopScreenTex = drawLaptopScreenTexture(THREE);
      laptopScreenTex.anisotropy = maxAniso;

      // 1. 3D Laptop Mockup (Background right)
      const laptopGroup = new THREE.Group();
      laptopGroup.position.set(0.85, -0.15, -0.8);
      laptopGroup.rotation.set(0.1, -0.35, 0.02);

      const aluminumMat = new THREE.MeshStandardMaterial({
        color: 0x1b2440,
        metalness: 0.85,
        roughness: 0.25,
      });
      const darkKeyMat = new THREE.MeshStandardMaterial({
        color: 0x0b1020,
        metalness: 0.2,
        roughness: 0.72,
      });
      const laptopScreenMat = new THREE.MeshStandardMaterial({
        map: laptopScreenTex,
        emissive: 0x1e2b4d,
        emissiveMap: laptopScreenTex,
        emissiveIntensity: 0.45,
        roughness: 0.18,
        metalness: 0.05,
      });

      const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.09, 1.7), aluminumMat);
      laptopBase.position.set(0, -0.82, 0.7);
      laptopBase.rotation.x = 0.12;
      laptopGroup.add(laptopBase);

      const keyboardWell = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.02, 0.85), darkKeyMat);
      keyboardWell.position.set(0, -0.77, 0.56);
      keyboardWell.rotation.x = 0.12;
      laptopGroup.add(keyboardWell);

      const lidShell = new THREE.Mesh(new THREE.BoxGeometry(2.65, 1.68, 0.08), aluminumMat);
      laptopGroup.add(lidShell);

      const lidDisplay = new THREE.Mesh(new THREE.PlaneGeometry(2.44, 1.48), laptopScreenMat);
      lidDisplay.position.z = 0.045;
      laptopGroup.add(lidDisplay);

      stageGroup.add(laptopGroup);

      // 2. 3D Phone Mockup (Foreground left)
      const phoneGroup = new THREE.Group();
      phoneGroup.position.set(-0.65, 0.1, 0.8);
      phoneGroup.rotation.set(0.06, 0.25, -0.04);

      const titaniumMat = new THREE.MeshStandardMaterial({
        color: 0x263154,
        metalness: 0.9,
        roughness: 0.18,
      });
      const bezelMat = new THREE.MeshStandardMaterial({
        color: 0x080c18,
        metalness: 0.25,
        roughness: 0.35,
      });
      const phoneScreenMat = new THREE.MeshStandardMaterial({
        map: phoneScreenTex,
        emissive: 0x281e55,
        emissiveMap: phoneScreenTex,
        emissiveIntensity: 0.42,
        roughness: 0.15,
        metalness: 0.08,
      });

      let optionalCustomTex: ThreeNamespace.Texture | null = null;
      if (screenshotUrl) {
        const loader = new THREE.TextureLoader();
        loader.load(
          screenshotUrl,
          (loaded) => {
            if (disposed) {
              loaded.dispose();
              return;
            }
            loaded.colorSpace = THREE.SRGBColorSpace;
            loaded.anisotropy = maxAniso;
            optionalCustomTex = loaded;
            phoneScreenMat.map = loaded;
            phoneScreenMat.emissiveMap = loaded;
            phoneScreenMat.needsUpdate = true;
          },
          undefined,
          () => {
            // Keep procedural canvas texture if optional screenshot is missing
          }
        );
      }

      const phoneChassis = new THREE.Mesh(new THREE.BoxGeometry(1.32, 2.64, 0.14), titaniumMat);
      phoneGroup.add(phoneChassis);

      const phoneFace = new THREE.Mesh(new THREE.BoxGeometry(1.24, 2.54, 0.02), bezelMat);
      phoneFace.position.z = 0.066;
      phoneGroup.add(phoneFace);

      const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 2.42), phoneScreenMat);
      phoneScreen.position.z = 0.078;
      phoneGroup.add(phoneScreen);

      const dynamicIsland = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.18, 4, 8), bezelMat);
      dynamicIsland.rotation.z = Math.PI / 2;
      dynamicIsland.position.set(0, 1.09, 0.082);
      phoneGroup.add(dynamicIsland);

      stageGroup.add(phoneGroup);

      // 3. Five Orbiting Tech Orbs matching Stitch hero-three.html
      const orbColors = [0x22d3ee, 0x7c5cff, 0x38bdf8, 0x34d399, 0xfbbf24];
      const orbGeo = new THREE.SphereGeometry(0.16, 24, 24);
      const orbs: {
        mesh: ThreeNamespace.Mesh;
        angle: number;
        radius: number;
        speed: number;
        yOffset: number;
      }[] = [];

      for (let i = 0; i < 5; i++) {
        const orbMat = new THREE.MeshPhysicalMaterial({
          color: orbColors[i],
          emissive: orbColors[i],
          emissiveIntensity: 0.28,
          metalness: i % 2 === 0 ? 0.5 : 0.15,
          roughness: 0.14,
          clearcoat: 1.0,
          clearcoatRoughness: 0.08,
        });
        const orb = new THREE.Mesh(orbGeo, orbMat);
        const angle = (i / 5) * Math.PI * 2;
        stageGroup.add(orb);
        orbs.push({
          mesh: orb,
          angle,
          radius: 2.35,
          speed: 0.45 + i * 0.05,
          yOffset: i % 2 === 0 ? 0.5 : -0.4,
        });
      }

      renderer.compile(scene, camera);

      const pointerTarget = new THREE.Vector2(0, 0);
      const handlePointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        pointerTarget.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerTarget.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      };

      const handleResize = () => {
        const w = container.clientWidth || 520;
        const h = container.clientHeight || 420;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      };

      const handleContextLost = (e: Event) => {
        e.preventDefault();
        setContextLost(true);
      };
      const handleContextRestored = () => {
        setContextLost(false);
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('resize', handleResize);
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

      const clock = new THREE.Clock();
      let frameId = 0;
      let isInViewport = true;
      let isTabVisible = !document.hidden;

      const updateLoopState = () => {
        if (disposed) return;
        const shouldRun = isInViewport && isTabVisible;
        if (shouldRun && frameId === 0) {
          clock.getDelta();
          frameId = requestAnimationFrame(tick);
        } else if (!shouldRun && frameId !== 0) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
      };

      const io = new IntersectionObserver(
        (entries) => {
          isInViewport = entries[0]?.isIntersecting ?? true;
          updateLoopState();
        },
        { threshold: 0.05 }
      );
      io.observe(container);

      const handleVisibilityChange = () => {
        isTabVisible = !document.hidden;
        updateLoopState();
      };
      document.addEventListener('visibilitychange', handleVisibilityChange);

      function tick() {
        if (disposed || !isInViewport || !isTabVisible) {
          frameId = 0;
          return;
        }

        const delta = Math.min(clock.getDelta(), 0.1);
        const t = clock.getElapsedTime();

        const targetRotY = pointerTarget.x * 0.16;
        const targetRotX = -pointerTarget.y * 0.08;
        stageGroup.rotation.y = THREE.MathUtils.damp(stageGroup.rotation.y, targetRotY, 4.5, delta);
        stageGroup.rotation.x = THREE.MathUtils.damp(stageGroup.rotation.x, targetRotX, 4.5, delta);

        // Exact Stitch hero-three.html oscillation cadence
        phoneGroup.rotation.y = 0.25 + Math.sin(t * 0.8) * 0.18;
        phoneGroup.position.y = 0.1 + Math.sin(t * 1.2) * 0.08;

        laptopGroup.rotation.y = -0.35 + Math.cos(t * 0.6) * 0.1;
        laptopGroup.position.y = -0.15 + Math.cos(t * 1.0) * 0.06;

        orbs.forEach((o, i) => {
          const a = o.angle + t * o.speed;
          o.mesh.position.x = Math.cos(a) * o.radius;
          o.mesh.position.z = Math.sin(a) * (o.radius * 0.65);
          o.mesh.position.y = o.yOffset + Math.sin(t * 1.5 + o.angle + i * 0.1) * 0.25;
        });

        renderer.render(scene, camera);
        frameId = requestAnimationFrame(tick);
      }

      updateLoopState();

      cleanupFn = () => {
        cancelAnimationFrame(frameId);
        frameId = 0;
        io.disconnect();
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

        scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose();
            if (Array.isArray(obj.material)) {
              obj.material.forEach((m) => m.dispose());
            } else {
              obj.material.dispose();
            }
          }
        });

        orbGeo.dispose();
        phoneScreenTex.dispose();
        laptopScreenTex.dispose();
        optionalCustomTex?.dispose();
        envTexture.dispose();
        renderer.dispose();

        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    };

    initScene();

    return () => {
      disposed = true;
      cleanupFn?.();
    };
  }, [screenshotUrl, onWebglUnavailable]);

  if (contextLost) {
    return (
      <div className="w-full h-full flex items-center justify-center rounded-[18px] inner-panel text-xs text-slate-600 dark:text-[#B4BED6]">
        3D preview paused — scroll to refresh.
      </div>
    );
  }

  return <div ref={mountRef} className="w-full h-full" aria-hidden="true" />;
};

export default HeroThreeCanvas;
