import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function OrbitingObjects() {
  const group = useRef<THREE.Group>(null)
  useFrame((state, delta) => {
    if (!group.current) return
    const scrollRange = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const progress = THREE.MathUtils.clamp(window.scrollY / scrollRange, 0, 1)
    group.current.rotation.y += delta * 0.08
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, progress * 0.55 - 0.2, 0.025)
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.12
    const camera = state.camera
    const targetX = Math.sin(progress * Math.PI * 1.7) * 1.15
    const targetY = 0.3 + Math.sin(progress * Math.PI) * 0.45
    const targetZ = 8.5 - progress * 1.1
    camera.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), 0.025)
    camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={group}>
      {/* An original abstract sculpture: a human presence without borrowing the original author's likeness. */}
      <mesh position={[0, 1.05, 0]}>
        <icosahedronGeometry args={[0.64, 2]} />
        <meshStandardMaterial color="#d6b58b" metalness={0.38} roughness={0.34} />
      </mesh>
      <mesh position={[0, -0.15, 0]} scale={[0.92, 1.25, 0.58]}>
        <capsuleGeometry args={[0.58, 0.9, 8, 16]} />
        <meshStandardMaterial color="#542c3d" metalness={0.22} roughness={0.46} />
      </mesh>
      <mesh position={[-0.88, -0.05, 0.12]} rotation={[0.2, 0.2, -0.45]}>
        <torusGeometry args={[1.48, 0.018, 12, 120]} />
        <meshStandardMaterial color="#c6a66b" metalness={0.72} roughness={0.25} />
      </mesh>
      <mesh position={[0.1, 0.2, -0.25]} rotation={[1.05, 0.25, 0.1]}>
        <torusGeometry args={[1.85, 0.012, 10, 120]} />
        <meshStandardMaterial color="#a76b7d" metalness={0.65} roughness={0.3} />
      </mesh>
      <mesh position={[0.9, 0.95, 0.45]} rotation={[0.35, 0.6, 0.3]}>
        <octahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial color="#e9d7b5" metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[-1.1, -0.9, 0.45]} rotation={[0.3, 0.2, 0.6]}>
        <icosahedronGeometry args={[0.2, 1]} />
        <meshStandardMaterial color="#a76b7d" metalness={0.55} roughness={0.25} />
      </mesh>
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2
        const radius = 2.35 + (i % 3) * 0.18
        return (
          <mesh key={i} position={[Math.cos(angle) * radius, Math.sin(angle) * radius * 0.7, Math.sin(angle) * 0.45 - 0.4]}>
            <sphereGeometry args={[i % 3 === 0 ? 0.045 : 0.025, 12, 12]} />
            <meshStandardMaterial color={i % 2 ? '#c6a66b' : '#d9b7c0'} emissive="#6a3b4d" emissiveIntensity={0.35} />
          </mesh>
        )
      })}
    </group>
  )
}

export default function Scene() {
  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 5]} intensity={2.1} color="#f4dfc4" />
      <pointLight position={[-4, 1, -2]} intensity={26} color="#702f48" distance={12} />
      <pointLight position={[3, -3, 2]} intensity={14} color="#b58a54" distance={10} />
      <OrbitingObjects />
    </>
  )
}
