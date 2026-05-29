// Background3D.jsx - Immersive WebGL particle starfield and quantum mesh core
import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// Global scroll velocity tracker
let scrollVelocity = 0;
let lastScrollY = 0;
let targetWarpSpeed = 0.5;
let currentWarpSpeed = 0.5;

function WarpingStarfield({ count = 2000 }) {
  const meshRef = useRef();
  const [positions, setPositions] = useState(null);
  const [velocities, setVelocities] = useState(null);

  // Initialize random particle positions and speeds
  useEffect(() => {
    const posArray = new Float32Array(count * 3);
    const velArray = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Spread particles across a wide 3D space
      posArray[i * 3] = (Math.random() - 0.5) * 600;      // X
      posArray[i * 3 + 1] = (Math.random() - 0.5) * 600;  // Y
      posArray[i * 3 + 2] = -Math.random() * 1000;         // Z (depth)
      
      velArray[i] = 1.5 + Math.random() * 2.5; // individual speed
    }
    setPositions(posArray);
    setVelocities(velArray);
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current || !positions) return;

    const points = meshRef.current;
    const geo = points.geometry;
    const posAttr = geo.attributes.position;
    
    // Smoothly calculate warp speed based on scroll velocity
    currentWarpSpeed += (targetWarpSpeed - currentWarpSpeed) * 0.1;
    
    for (let i = 0; i < count; i++) {
      const zIdx = i * 3 + 2;
      // Move particles towards camera
      posAttr.array[zIdx] += velocities[i] * (1 + currentWarpSpeed * 8);

      // If particle passes behind camera, reset back to depth
      if (posAttr.array[zIdx] > 100) {
        posAttr.array[i * 3] = (Math.random() - 0.5) * 600;
        posAttr.array[i * 3 + 1] = (Math.random() - 0.5) * 600;
        posAttr.array[zIdx] = -1000;
      }
    }
    
    posAttr.needsUpdate = true;
    points.rotation.z += 0.0003; // slow background roll
  });

  if (!positions) return null;

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#00f3ff"
        size={1.5}
        sizeAttenuation={true}
        transparent={true}
        opacity={0.65}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function QuantumCore() {
  const groupRef = useRef();
  const sphereRef = useRef();
  const ringRef = useRef();
  const pointsRef = useRef();
  
  const { viewport } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  // Capture mouse coordinates scaled to window dimensions
  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;

    const time = state.clock.getElapsedTime();

    // Slow self rotations
    if (sphereRef.current) {
      sphereRef.current.rotation.y = time * 0.15;
      sphereRef.current.rotation.x = time * 0.08;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = -time * 0.1;
      pointsRef.current.rotation.z = time * 0.05;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = 1.2; // tilted ring
      ringRef.current.rotation.y = time * 0.4;
    }

    // Organic mesh distortion (breathing holographic core)
    if (sphereRef.current) {
      const positionAttr = sphereRef.current.geometry.attributes.position;
      const count = positionAttr.count;
      
      // We will shift positions based on waves, making a copy to calculate displacements
      for (let i = 0; i < count; i++) {
        const x = positionAttr.getX(i);
        const y = positionAttr.getY(i);
        const z = positionAttr.getZ(i);

        // Calculate vector length to maintain sphere structure but add wave displacements
        const length = Math.sqrt(x*x + y*y + z*z);
        if (length === 0) continue;

        // Base sphere radius is roughly 1.8
        const wave = Math.sin(x * 1.5 + time * 2.0) * Math.cos(y * 1.5 + time * 2.0) * 0.06;
        const scale = (1.8 + wave) / length;
        
        positionAttr.setXYZ(i, x * scale, y * scale, z * scale);
      }
      positionAttr.needsUpdate = true;
    }

    // Parallax mouse movements (lerp interpolation)
    const targetX = mouse.current.x * 0.4;
    const targetY = mouse.current.y * 0.4;
    groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x += (targetY - groupRef.current.rotation.x) * 0.05;

    // Scroll transitions: core moves down and shrinks as user scrolls
    const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight || 1);
    
    // Scale down from 1.0 to 0.4
    const scale = Math.max(1.0 - scrollPercent * 0.7, 0.45);
    groupRef.current.scale.set(scale, scale, scale);

    // Position shifts: center (0,0) down to bottom right (2.5, -1.8) depending on screen scale
    const posMultiplier = viewport.width > 6 ? 1.0 : 0.4;
    const targetPosX = scrollPercent * 2.8 * posMultiplier;
    const targetPosY = -scrollPercent * 1.8 * posMultiplier;
    
    groupRef.current.position.x += (targetPosX - groupRef.current.position.x) * 0.05;
    groupRef.current.position.y += (targetPosY - groupRef.current.position.y) * 0.05;
  });

  return (
    <group ref={groupRef}>
      {/* Glow Ambient Light */}
      <pointLight position={[0, 0, 0]} intensity={4} distance={8} color="#bd00ff" />
      <pointLight position={[2, 2, 2]} intensity={2.5} distance={10} color="#00f3ff" />

      {/* Wireframe Core Mesh */}
      <mesh ref={sphereRef}>
        <icosahedronGeometry args={[1.8, 3]} />
        <meshBasicMaterial
          color="#bd00ff"
          wireframe={true}
          transparent={true}
          opacity={0.25}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Core Node Points */}
      <points ref={pointsRef}>
        <icosahedronGeometry args={[1.8, 3]} />
        <pointsMaterial
          color="#00f3ff"
          size={0.06}
          transparent={true}
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Rotating Planetary Ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[2.5, 0.02, 8, 64]} />
        <meshBasicMaterial
          color="#00f3ff"
          transparent={true}
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

function PerspectiveFloorGrid() {
  const gridRef = useRef();
  
  useFrame((state) => {
    if (!gridRef.current) return;
    currentWarpSpeed += (targetWarpSpeed - currentWarpSpeed) * 0.1;
    
    // Shift grid along Z coordinate to simulate forward motion
    gridRef.current.position.z += (0.015 + currentWarpSpeed * 0.08);
    
    // Wrap grid coordinate back to create seamless infinite scrolling look
    if (gridRef.current.position.z > 2.0) {
      gridRef.current.position.z = 0;
    }
  });

  return (
    <gridHelper
      ref={gridRef}
      args={[80, 40, '#bd00ff', '#0d0d26']} // size, divisions, colors
      position={[0, -4.5, 0]}
    />
  );
}

function CursorParticleEmitter() {
  const pointsRef = useRef();
  const { viewport } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const prevMouse = useRef({ x: 0, y: 0 });
  
  const maxParticles = 60;
  const particles = useRef([]); 
  const positions = useRef(new Float32Array(maxParticles * 3));

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(() => {
    if (!pointsRef.current) return;

    const targetX = mouse.current.x * (viewport.width / 2);
    const targetY = mouse.current.y * (viewport.height / 2);

    const dx = targetX - prevMouse.current.x;
    const dy = targetY - prevMouse.current.y;
    const moved = Math.sqrt(dx*dx + dy*dy) > 0.03;

    if (moved) {
      if (particles.current.length < maxParticles) {
        particles.current.push({
          x: targetX,
          y: targetY,
          z: 0.5,
          vx: (Math.random() - 0.5) * 0.03,
          vy: (Math.random() - 0.5) * 0.03,
          vz: (Math.random() - 0.5) * 0.01,
          life: 1.0,
          decay: 0.02 + Math.random() * 0.02
        });
      }
      prevMouse.current.x = targetX;
      prevMouse.current.y = targetY;
    }

    const posArr = positions.current;

    for (let i = 0; i < maxParticles; i++) {
      const p = particles.current[i];
      if (p && p.life > 0) {
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;
        p.life -= p.decay;

        posArr[i * 3] = p.x;
        posArr[i * 3 + 1] = p.y;
        posArr[i * 3 + 2] = p.z;
      } else {
        posArr[i * 3] = 9999;
        posArr[i * 3 + 1] = 9999;
        posArr[i * 3 + 2] = -9999;
        if (p) {
          particles.current.splice(i, 1);
        }
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions.current, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#00f3ff"
        size={0.08}
        sizeAttenuation={true}
        transparent={true}
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function Background3D() {
  const [glReady, setGlReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setGlReady(true), 200);

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const delta = Math.abs(currentScroll - lastScrollY);
      scrollVelocity = delta;
      
      targetWarpSpeed = Math.min(delta * 0.08, 3.5);
      lastScrollY = currentScroll;
      
      clearTimeout(window.scrollSpeedTimeout);
      window.scrollSpeedTimeout = setTimeout(() => {
        targetWarpSpeed = 0.05;
      }, 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (!glReady) return null;

  return (
    <div 
      id="three-canvas-container" 
      className="fixed inset-0 w-full h-full pointer-events-none select-none z-[0] bg-black"
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        style={{ background: '#000000' }}
      >
        <color attach="background" args={['#000000']} />
        <fog attach="fog" args={['#000000', 5, 25]} />
        <ambientLight intensity={0.15} />
        
        <WarpingStarfield count={1200} />
        <PerspectiveFloorGrid />
        <CursorParticleEmitter />
        <QuantumCore />
      </Canvas>
    </div>
  );
}

