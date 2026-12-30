import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function Core() {
  const mesh = useRef()
  const halo = useRef()
  useFrame((state, delta) => {
    if (!mesh.current) return
    mesh.current.rotation.y += delta * 0.12 + state.pointer.x * delta * 0.08
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.11 - state.pointer.y * 0.08
    if (halo.current) halo.current.rotation.z += delta * 0.055
  })

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.38}>
      <mesh ref={mesh} scale={1.58}>
        <icosahedronGeometry args={[1, 5]} />
        <MeshDistortMaterial
          color="#8b7cff"
          roughness={0.22}
          metalness={0.52}
          distort={0.24}
          speed={1.3}
          wireframe
          transparent
          opacity={0.69}
        />
      </mesh>
      <mesh scale={1.36}>
        <icosahedronGeometry args={[1, 3]} />
        <meshBasicMaterial color="#d6ff62" wireframe transparent opacity={0.08} />
      </mesh>
      <mesh ref={halo} rotation={[0.95, 0.2, 0.4]} scale={1.84}>
        <torusGeometry args={[1, 0.003, 4, 180]} />
        <meshBasicMaterial color="#73e6ff" transparent opacity={0.58} />
      </mesh>
      <mesh rotation={[1.4, 1.05, 0.1]} scale={2.06}>
        <torusGeometry args={[1, 0.002, 4, 180]} />
        <meshBasicMaterial color="#a991ff" transparent opacity={0.26} />
      </mesh>
      <mesh position={[1.62, 0.56, 0.1]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color="#73e6ff" />
      </mesh>
      <mesh position={[-1.45, -0.72, 0.35]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshBasicMaterial color="#b395ff" />
      </mesh>
    </Float>
  )
}

export default function Scene() {
  return (
    <div className="scene-shell" aria-hidden="true">
      <div className="scene-glow" />
      <Canvas camera={{ position: [0, 0, 6.5], fov: 38 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[4, 4, 5]} intensity={18} color="#78eaff" />
        <pointLight position={[-3, -2, 4]} intensity={11} color="#8f71ff" />
        <Core />
        <Sparkles count={115} scale={8} size={1.6} speed={0.22} color="#82eaff" opacity={0.64} />
      </Canvas>
    </div>
  )
}
