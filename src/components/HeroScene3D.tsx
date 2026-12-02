import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Maximize2, Minimize2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import * as THREE from 'three';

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

const THOR_VIDEO_PATH = '/assets/aistudio/igexport-DdJbpHySPgv_5d879c99.mp4';

interface ParticleFieldProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  count: number;
}

function ParticleField({ pointerRef, reducedMotion, count }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#2563EB'),
      new THREE.Color('#22D3EE'),
      new THREE.Color('#7C3AED'),
      new THREE.Color('#E0F2FE'),
    ];

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 3.1 + (i % 7) * 0.34;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.75;
      pos[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const safeDelta = Math.min(delta, 0.05);
    if (!reducedMotion) {
      pointsRef.current.rotation.y += safeDelta * 0.08;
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
        opacity={0.78}
        depthWrite={false}
      />
    </points>
  );
}

export function HeroScene3D({ reducedMotion, isDark }: HeroScene3DProps) {
  const probe = useMemo(() => probeWebGL(), []);
  const [contextLost, setContextLost] = useState(false);
  const [isPlaying, setIsPlaying] = useState(() => !reducedMotion);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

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
    };
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isPlaying]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const restartVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  const toggleFullscreen = async () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      if (containerRef.current?.requestFullscreen) {
        try {
          await containerRef.current.requestFullscreen();
        } catch {
          // Graceful fixed inset-0 viewport fullscreen fallback remains active
        }
      }
    } else {
      if (document.fullscreenElement) {
        try {
          await document.exitFullscreen();
        } catch {
          // Ignore exit error
        }
      }
      setIsFullscreen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      style={{ containerType: 'size' }}
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 h-screen w-screen overflow-hidden bg-[#04070D]'
          : `relative h-full min-h-[380px] w-full overflow-hidden rounded-2xl border ${
              isDark
                ? 'border-slate-800/90 bg-[#04070D]'
                : 'border-slate-200 bg-slate-950'
            }`
      }
    >
      {/* Full-bleed Upright Video (-90deg rotated so 720x1280 fills full widescreen edge-to-edge) */}
      {!videoError ? (
        <video
          ref={videoRef}
          src={THOR_VIDEO_PATH}
          autoPlay={!reducedMotion}
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          onError={() => setVideoError(true)}
          style={{
            width: '100cqh',
            height: '100cqw',
            transform: 'translate(-50%, -50%) rotate(-90deg)',
          }}
          className="absolute top-1/2 left-1/2 max-w-none object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-slate-300">
          Video stream unavailable.
        </div>
      )}

      {/* Subtle measured edge scrim for control legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20"
      />

      {/* 3D WebGL Lightning Particles layered smoothly over full-frame video */}
      {probe.available && !contextLost && !reducedMotion && (
        <div className="pointer-events-none absolute inset-0">
          <Canvas
            dpr={probe.isSoftwareGl ? 1 : [1, 1.5]}
            camera={{ position: [0, 0, 5.2], fov: 45 }}
            gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => {
              const canvasEl = gl.domElement;
              const onLost = (e: Event) => {
                e.preventDefault();
                setContextLost(true);
              };
              const onRestored = () => setContextLost(false);
              canvasEl.addEventListener('webglcontextlost', onLost);
              canvasEl.addEventListener('webglcontextrestored', onRestored);
            }}
          >
            <ParticleField
              pointerRef={pointerRef}
              reducedMotion={reducedMotion}
              count={probe.isSoftwareGl ? 90 : 180}
            />
          </Canvas>
        </div>
      )}

      {/* Solid high-contrast controls bar */}
      <div className="absolute right-4 bottom-4 left-4 z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="rounded-lg border border-slate-800 bg-slate-950/90 px-3 py-1.5 text-xs font-medium text-slate-200">
          Thor Ragnarok · {isFullscreen ? 'Fullscreen (ESC to exit)' : 'Full-Frame Stage'}
        </div>

        {!videoError && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-950/90 text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-400"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-950/90 text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-400"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={restartVideo}
              aria-label="Restart video"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-950/90 text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-400"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950/90 px-3 text-xs font-semibold text-slate-200 whitespace-nowrap transition-colors hover:border-cyan-400 hover:text-cyan-400"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Exit Fullscreen</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Fullscreen</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
