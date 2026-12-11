"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { introDelay } from "@/lib/intro";

/* The Tervixo X mark, from its 100×100 SVG: a top bar, two blocks and the emerald beam. */
const PIECES: { pts: [number, number][]; beam?: boolean; from: [number, number, number] }[] = [
  { pts: [[1.4, 0], [97.8, 0], [97.8, 17.5], [1.4, 17.5]], from: [0, 2.6, -1] },
  { pts: [[1.7, 22.9], [30.7, 22.9], [46.7, 41.5], [32.2, 58]], from: [-2.6, 0.4, 0.6] },
  { pts: [[0, 100], [28.3, 100], [97.8, 22.9], [70.3, 22.9]], beam: true, from: [0, -0.4, 3] },
  { pts: [[53.6, 80.2], [68.1, 64.4], [100, 100], [70.3, 100]], from: [2.6, -1.6, 0.4] },
];

const toShape = (pts: [number, number][]) => {
  const s = new THREE.Shape();
  pts.forEach(([x, y], i) => {
    const X = (x - 50) / 50, Y = -(y - 50) / 50;
    if (i) s.lineTo(X, Y); else s.moveTo(X, Y);
  });
  s.closePath();
  return s;
};

const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 4);

function Mark({ start }: { start: number }) {
  const group = useRef<THREE.Group>(null);
  const pieces = useRef<(THREE.Mesh | null)[]>([]);
  const { viewport, pointer } = useThree();
  const geos = useMemo(
    () => PIECES.map((p) => new THREE.ExtrudeGeometry(toShape(p.pts), { depth: 0.32, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02, bevelSegments: 4 }).center()),
    [],
  );
  // Centres of each piece so geometry can be centred per piece and positioned back.
  const centres = useMemo(
    () => PIECES.map((p) => {
      const xs = p.pts.map(([x]) => (x - 50) / 50), ys = p.pts.map(([, y]) => -(y - 50) / 50);
      return new THREE.Vector3((Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, 0);
    }),
    [],
  );
  const mobile = viewport.width < 5.5;
  // Own clock: R3F's clock restarts when the frameloop is paused off-screen, which would replay the intro.
  const born = useRef(performance.now());

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const t = (performance.now() - born.current) / 1000;
    const k = Math.min(1, dt * 3);

    // Assemble: each piece flies in from its offset, staggered.
    pieces.current.forEach((m, i) => {
      if (!m) return;
      const p = easeOut((t - start - i * 0.12) / 1.4);
      const [fx, fy, fz] = PIECES[i].from;
      m.position.set(centres[i].x + fx * (1 - p), centres[i].y + fy * (1 - p), fz * (1 - p));
      m.rotation.z = (1 - p) * (i % 2 ? 0.8 : -0.8);
      (m.material as THREE.Material).opacity = p;
    });

    // Scroll: the mark turns away and rises as the hero leaves.
    const sp = Math.min(1, window.scrollY / window.innerHeight);
    const baseX = mobile ? 0 : viewport.width * 0.27;
    const baseY = mobile ? viewport.height * 0.3 : 0.15;
    g.position.x = THREE.MathUtils.lerp(g.position.x, baseX, k);
    g.position.y = THREE.MathUtils.lerp(g.position.y, baseY + Math.sin(t * 0.8) * 0.06 + sp * 1.2, k);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, -0.45 + pointer.x * 0.35 + sp * 1.4 + Math.sin(t * 0.4) * 0.08, k);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.12 - pointer.y * 0.25 + sp * 0.3, k);
    const s = (mobile ? 0.42 : 0.92) * (1 - sp * 0.25);
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, s, k));
  });

  return (
    <group ref={group}>
      {geos.map((geo, i) => (
        <mesh key={i} ref={(m) => { pieces.current[i] = m; }} geometry={geo} castShadow>
          {PIECES[i].beam ? (
            <meshPhysicalMaterial color="#22c77a" emissive="#0c7a45" emissiveIntensity={0.25} metalness={0.2} roughness={0.25} clearcoat={1} transparent />
          ) : (
            <meshPhysicalMaterial color="#0b4d2f" metalness={0.35} roughness={0.3} clearcoat={0.8} transparent />
          )}
        </mesh>
      ))}
    </group>
  );
}

/** Drifting emerald dust and two thin orbit threads around the mark. */
function Field({ count = 1400 }) {
  const pts = useRef<THREE.Points>(null);
  const rings = useRef<THREE.Group>(null);
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.2 + Math.random() * 6;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      a[i * 3] = r * Math.sin(ph) * Math.cos(th);
      a[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.6;
      a[i * 3 + 2] = r * Math.cos(ph) - 2;
    }
    return a;
  }, [count]);
  const { viewport } = useThree();
  const mobile = viewport.width < 5.5;

  useFrame((_, dt) => {
    if (pts.current) pts.current.rotation.y += dt * 0.02;
    if (rings.current) {
      rings.current.children[0].rotation.z += dt * 0.12;
      rings.current.children[1].rotation.z -= dt * 0.08;
    }
  });

  return (
    <>
      <points ref={pts}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.02} color="#1fa865" transparent opacity={0.45} sizeAttenuation depthWrite={false} />
      </points>
      <group ref={rings} position={[mobile ? 0 : viewport.width * 0.27, mobile ? viewport.height * 0.3 : 0.15, 0]} rotation={[1.2, 0.2, 0]} scale={mobile ? 1 : 0.8}>
        <mesh>
          <torusGeometry args={[1.9, 0.004, 8, 200]} />
          <meshBasicMaterial color="#1fcb7a" transparent opacity={0.5} />
        </mesh>
        <mesh rotation={[0.5, 0.4, 0]}>
          <torusGeometry args={[2.4, 0.003, 8, 200]} />
          <meshBasicMaterial color="#0b4d2f" transparent opacity={0.18} />
        </mesh>
      </group>
    </>
  );
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [start] = useState(() => introDelay());

  // Stop rendering while the hero is off screen.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="hero-canvas" aria-hidden="true">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 4, 5]} intensity={1.6} />
        <pointLight position={[-3, -1, 2]} intensity={8} color="#1fcb7a" />
        <Environment resolution={256}>
          <Lightformer intensity={2} position={[0, 4, -6]} scale={[10, 2, 1]} />
          <Lightformer intensity={1.5} position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
          <Lightformer intensity={3} color="#1fcb7a" position={[6, -1, 0]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
          <Lightformer intensity={1} position={[0, -4, 3]} rotation-x={-Math.PI / 2} scale={[10, 4, 1]} />
        </Environment>
        <Mark start={start} />
        <Field />
      </Canvas>
    </div>
  );
}
