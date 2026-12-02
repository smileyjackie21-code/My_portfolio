import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface HeroScene3DProps {
  reducedMotion: boolean;
  isDark: boolean;
}

interface WebGLProbeResult {
  available: boolean;
  isSoftwareGl: boolean;
}

function probeWebGL(): WebGLProbeResult {
  if (typeof document === 'undefined') {
    return { available: false, isSoftwareGl: true };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      return { available: false, isSoftwareGl: true };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { available: true, isSoftwareGl };
  } catch {
    return { available: false, isSoftwareGl: true };
  }
}

interface CoreSculptureProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  isDark: boolean;
}

function CoreSculpture({ pointerRef, reducedMotion, isDark }: CoreSculptureProps) {
  const rootRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const satellitesRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      const targetRotY = pointerRef.current.x * 0.48 + (reducedMotion ? 0 : t * 0.16);
      const targetRotX = -pointerRef.current.y * 0.32;
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        targetRotY,
        4.5,
        safeDelta,
      );
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        targetRotX,
        4.5,
        safeDelta,
      );
      rootRef.current.position.x = THREE.MathUtils.damp(
        rootRef.current.position.x,
        pointerRef.current.x * 0.22,
        4,
        safeDelta,
      );
      rootRef.current.position.y = THREE.MathUtils.damp(
        rootRef.current.position.y,
        pointerRef.current.y * 0.15,
        4,
        safeDelta,
      );
    }

    if (!reducedMotion) {
      if (ring1Ref.current) ring1Ref.current.rotation.z += safeDelta * 0.32;
      if (ring2Ref.current) ring2Ref.current.rotation.x -= safeDelta * 0.24;
      if (ring3Ref.current) ring3Ref.current.rotation.y += safeDelta * 0.28;
      if (satellitesRef.current) satellitesRef.current.rotation.y -= safeDelta * 0.42;
    }
  });

  const metalColor = isDark ? '#0f1c38' : '#1e3a8a';
  const ringMetalColor = isDark ? '#94a3b8' : '#475569';

  return (
    <Float
      speed={reducedMotion ? 0 : 1.6}
      rotationIntensity={reducedMotion ? 0 : 0.22}
      floatIntensity={reducedMotion ? 0 : 0.4}
    >
      <group ref={rootRef}>
        {/* 1. Luminous inner energy nucleus */}
        <mesh>
          <icosahedronGeometry args={[0.58, 1]} />
          <meshStandardMaterial
            color="#06B6D4"
            emissive="#2563EB"
            emissiveIntensity={isDark ? 1.5 : 0.9}
            roughness={0.2}
            metalness={0.3}
          />
        </mesh>

        {/* 2. Faceted outer metallic-clearcoat dodecahedron shell */}
        <mesh castShadow receiveShadow>
          <dodecahedronGeometry args={[1.05, 0]} />
          <meshPhysicalMaterial
            color={metalColor}
            metalness={0.86}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.12}
            envMapIntensity={1.4}
          />
        </mesh>

        {/* 3. Outer architectural wireframe lattice */}
        <mesh>
          <icosahedronGeometry args={[1.32, 1]} />
          <meshBasicMaterial
            color="#38BDF8"
            wireframe
            transparent
            opacity={isDark ? 0.34 : 0.42}
          />
        </mesh>

        {/* 4. Primary brushed titanium gyroscope ring */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[1.76, 0.036, 20, 96]} />
          <meshStandardMaterial
            color={ringMetalColor}
            metalness={0.92}
            roughness={0.22}
          />
        </mesh>

        {/* 5. Secondary electric blue tilted ring */}
        <mesh ref={ring2Ref} rotation={[0.85, Math.PI / 4, 0.2]}>
          <torusGeometry args={[2.06, 0.024, 16, 96]} />
          <meshStandardMaterial
            color="#2563EB"
            emissive="#1D4ED8"
            emissiveIntensity={0.65}
            metalness={0.75}
            roughness={0.25}
          />
        </mesh>

        {/* 6. Tertiary violet precision ring */}
        <mesh ref={ring3Ref} rotation={[-0.65, -Math.PI / 3.2, 0.5]}>
          <torusGeometry args={[2.32, 0.018, 16, 96]} />
          <meshStandardMaterial
            color="#7C3AED"
            emissive="#6D28D9"
            emissiveIntensity={0.55}
            metalness={0.7}
            roughness={0.28}
          />
        </mesh>

        {/* 7. Three orbiting satellite polyhedral nodes */}
        <group ref={satellitesRef}>
          {[
            { angle: 0, radius: 1.9, color: '#06B6D4', scale: 0.14 },
            { angle: (Math.PI * 2) / 3, radius: 2.18, color: '#3B82F6', scale: 0.12 },
            { angle: (Math.PI * 4) / 3, radius: 2.02, color: '#8B5CF6', scale: 0.13 },
          ].map((sat, idx) => (
            <mesh
              key={idx}
              position={[
                Math.cos(sat.angle) * sat.radius,
                Math.sin(sat.angle * 2) * 0.45,
                Math.sin(sat.angle) * sat.radius,
              ]}
            >
              <octahedronGeometry args={[sat.scale, 0]} />
              <meshStandardMaterial
                color={sat.color}
                emissive={sat.color}
                emissiveIntensity={0.8}
                metalness={0.6}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  );
}

interface ParticleFieldProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  isDark: boolean;
  count: number;
}

function ParticleField({ pointerRef, reducedMotion, isDark, count }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#2563EB'),
      new THREE.Color('#06B6D4'),
      new THREE.Color('#7C3AED'),
      new THREE.Color(isDark ? '#CBD5E1' : '#334155'),
    ];

    for (let i = 0; i < count; i++) {
      // Deterministic golden-ratio sphere distribution for crisp framing
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 3.1 + (i % 7) * 0.34;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [count, isDark]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const safeDelta = Math.min(delta, 0.05);
    if (!reducedMotion) {
      pointsRef.current.rotation.y += safeDelta * 0.04;
    }
    pointsRef.current.rotation.x = THREE.MathUtils.damp(
      pointsRef.current.rotation.x,
      pointerRef.current.y * 0.14,
      3,
      safeDelta,
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        sizeAttenuation
        vertexColors
        transparent
        opacity={isDark ? 0.85 : 0.65}
        depthWrite={false}
      />
    </points>
  );
}

function SceneFallback({ isDark }: { isDark: boolean }) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border ${
        isDark
          ? 'border-slate-800 bg-gradient-to-br from-[#071126] via-[#050A14] to-[#110C29]'
          : 'border-slate-200 bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100'
      }`}
    >
      <svg
        viewBox="0 0 320 320"
        className="h-64 w-64 max-w-[75%] select-none"
        aria-label="Geometric polyhedron illustration"
      >
        <defs>
          <linearGradient id="fallbackPolyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="50%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <circle
          cx="160"
          cy="160"
          r="116"
          fill="none"
          stroke="url(#fallbackPolyGrad)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          opacity="0.65"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="132"
          ry="46"
          transform="rotate(-24 160 160)"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.5"
          opacity="0.7"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="132"
          ry="46"
          transform="rotate(34 160 160)"
          fill="none"
          stroke="#7C3AED"
          strokeWidth="1.5"
          opacity="0.6"
        />
        <polygon
          points="160,64 236,118 208,214 112,214 84,118"
          fill="url(#fallbackPolyGrad)"
          fillOpacity="0.16"
          stroke="url(#fallbackPolyGrad)"
          strokeWidth="2"
        />
        <polygon
          points="160,92 208,132 190,194 130,194 112,132"
          fill="#06B6D4"
          fillOpacity="0.24"
          stroke="#38BDF8"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

export function HeroScene3D({ reducedMotion, isDark }: HeroScene3DProps) {
  const probe = useMemo(() => probeWebGL(), []);
  const [contextLost, setContextLost] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const envDisposeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      envDisposeRef.current?.();
    };
  }, []);

  if (!probe.available || contextLost) {
    return <SceneFallback isDark={isDark} />;
  }

  return (
    <div
      className={`relative h-full min-h-[380px] w-full overflow-hidden rounded-2xl border ${
        isDark
          ? 'border-slate-800/90 bg-gradient-to-br from-[#071024] via-[#04070D] to-[#0D0A22]'
          : 'border-slate-200 bg-gradient-to-br from-slate-100 via-blue-50/70 to-indigo-100/80'
      }`}
    >
      <Canvas
        dpr={probe.isSoftwareGl ? 1 : [1, 2]}
        camera={{ position: [0, 0.25, 5.8], fov: 42, near: 0.1, far: 100 }}
        gl={{
          antialias: !probe.isSoftwareGl,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl, scene }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.1;

          // Studio PMREM reflection map for brushed metallic and clearcoat PBR surfaces
          const pmrem = new THREE.PMREMGenerator(gl);
          const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
          scene.environment = envRT.texture;
          pmrem.dispose();

          const canvasEl = gl.domElement;
          const onLost = (event: Event) => {
            event.preventDefault();
            setContextLost(true);
          };
          const onRestored = () => {
            setContextLost(false);
          };
          canvasEl.addEventListener('webglcontextlost', onLost);
          canvasEl.addEventListener('webglcontextrestored', onRestored);

          envDisposeRef.current = () => {
            envRT.dispose();
            canvasEl.removeEventListener('webglcontextlost', onLost);
            canvasEl.removeEventListener('webglcontextrestored', onRestored);
          };
        }}
      >
        <hemisphereLight args={['#bae6fd', '#0f172a', isDark ? 0.75 : 1.05]} />
        <directionalLight position={[5, 6, 5]} intensity={1.7} color="#fef3c7" />
        <directionalLight position={[-5, -2, -4]} intensity={1.1} color="#38bdf8" />
        <pointLight position={[0, 2.8, 3]} intensity={1.4} color="#7c3aed" />

        <CoreSculpture
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
          isDark={isDark}
        />
        <ParticleField
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
          isDark={isDark}
          count={probe.isSoftwareGl ? 180 : 320}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping={!probe.isSoftwareGl}
          dampingFactor={0.05}
          rotateSpeed={0.65}
        />
      </Canvas>

      {/* Solid high-contrast interaction hint (no backdrop-filter over WebGL canvas) */}
      <div
        className={`pointer-events-none absolute bottom-4 left-4 rounded-lg border px-3 py-1.5 text-xs font-medium ${
          isDark
            ? 'border-slate-800 bg-slate-950/90 text-slate-300'
            : 'border-slate-200 bg-white/95 text-slate-700'
        }`}
      >
        Drag to rotate 3D core · Move cursor for parallax
      </div>
    </div>
  );
}
