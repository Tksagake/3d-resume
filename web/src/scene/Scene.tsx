import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const skin = '#75432f'
const skinLight = '#925b43'
const hair = '#171316'
const beard = '#21191a'
const gold = '#c6a66b'
const rose = '#a76b7d'

function Eye({ x }: { x: number }) {
  return (
    <group position={[x, 1.32, 0.635]}>
      <mesh scale={[0.19, 0.105, 0.075]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color="#211719" roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.005, 0.055]} scale={[0.125, 0.073, 0.055]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color="#f0dfcf" roughness={0.35} />
      </mesh>
      <mesh position={[0.012, -0.005, 0.105]} scale={[0.047, 0.052, 0.025]}>
        <sphereGeometry args={[1, 20, 16]} />
        <meshStandardMaterial color="#38231c" roughness={0.35} />
      </mesh>
      <mesh position={[0.014, -0.004, 0.126]} scale={[0.021, 0.03, 0.012]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#09090b" />
      </mesh>
      <mesh position={[0.023, 0.018, 0.138]} scale={[0.012, 0.012, 0.008]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshBasicMaterial color="#fff3e5" />
      </mesh>
      <mesh position={[0, 0.13, 0.005]} rotation={[0, 0, x < 0 ? 0.08 : -0.08]} scale={[0.2, 0.055, 0.07]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshStandardMaterial color={hair} roughness={1} />
      </mesh>
    </group>
  )
}

function Character() {
  const curls = Array.from({ length: 42 }, (_, i) => {
    const angle = (i / 42) * Math.PI * 2
    const row = Math.floor(i / 14)
    const around = i % 14
    const a = (around / 14) * Math.PI * 2
    const radius = row === 0 ? 0.62 : row === 1 ? 0.69 : 0.61
    const y = row === 0 ? 2.12 : row === 1 ? 1.98 : 1.82
    return {
      key: i,
      position: [Math.cos(a) * radius, y + Math.sin(angle) * 0.025, Math.sin(a) * 0.48 - 0.02] as [number, number, number],
      scale: 0.105 + (i % 3) * 0.012,
    }
  })

  return (
    <group>
      {/* shoulders and tailored jacket */}
      <mesh position={[0, -0.22, -0.02]} scale={[1.12, 0.72, 0.48]}>
        <sphereGeometry args={[1, 40, 28]} />
        <meshStandardMaterial color="#382330" roughness={0.72} />
      </mesh>
      <mesh position={[0, -0.53, 0.22]} scale={[0.23, 0.53, 0.12]}>
        <capsuleGeometry args={[0.42, 0.38, 8, 16]} />
        <meshStandardMaterial color="#c6a66b" metalness={0.25} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.55, 0]} scale={[0.27, 0.38, 0.28]}>
        <cylinderGeometry args={[0.42, 0.48, 0.9, 32]} />
        <meshStandardMaterial color={skin} roughness={0.78} />
      </mesh>

      {/* head, ears and jaw */}
      <mesh position={[0, 1.27, 0]} scale={[0.69, 0.91, 0.61]}>
        <sphereGeometry args={[1, 48, 40]} />
        <meshStandardMaterial color={skin} roughness={0.68} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.68, 1.18, 0]}>
          <mesh scale={[0.16, 0.24, 0.12]}>
            <sphereGeometry args={[1, 24, 20]} />
            <meshStandardMaterial color={skinLight} roughness={0.75} />
          </mesh>
          <mesh position={[0, 0, 0.09]} scale={[0.065, 0.13, 0.035]}>
            <sphereGeometry args={[1, 16, 12]} />
            <meshStandardMaterial color={skin} roughness={0.8} />
          </mesh>
        </group>
      ))}

      {/* hair cap and tight curls */}
      <mesh position={[0, 1.94, -0.035]} scale={[0.72, 0.39, 0.62]}>
        <sphereGeometry args={[1, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.64]} />
        <meshStandardMaterial color={hair} roughness={1} />
      </mesh>
      {curls.map((curl) => (
        <mesh key={curl.key} position={curl.position} scale={curl.scale}>
          <dodecahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color={hair} roughness={1} />
        </mesh>
      ))}

      {/* brows, eyes, nose and mouth */}
      <Eye x={-0.29} />
      <Eye x={0.29} />
      <mesh position={[0, 1.18, 0.66]} scale={[0.105, 0.29, 0.13]}>
        <sphereGeometry args={[1, 24, 20]} />
        <meshStandardMaterial color={skinLight} roughness={0.62} />
      </mesh>
      <mesh position={[0, 1.035, 0.72]} scale={[0.17, 0.105, 0.13]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color={skinLight} roughness={0.62} />
      </mesh>
      <mesh position={[-0.105, 0.87, 0.64]} scale={[0.13, 0.055, 0.035]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshStandardMaterial color="#4b2525" roughness={0.7} />
      </mesh>
      <mesh position={[0.105, 0.87, 0.64]} scale={[0.13, 0.055, 0.035]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshStandardMaterial color="#4b2525" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.81, 0.645]} scale={[0.18, 0.035, 0.04]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshStandardMaterial color="#30191a" roughness={0.8} />
      </mesh>

      {/* close-cropped beard and moustache */}
      <mesh position={[0, 0.68, 0.39]} scale={[0.57, 0.31, 0.31]}>
        <sphereGeometry args={[1, 40, 24]} />
        <meshStandardMaterial color={beard} roughness={1} />
      </mesh>
      <mesh position={[0, 0.88, 0.66]} scale={[0.28, 0.085, 0.07]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color={beard} roughness={1} />
      </mesh>
      <mesh position={[0, 0.57, 0.54]} scale={[0.31, 0.08, 0.06]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color="#302022" roughness={1} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.43, 0.86, 0.49]} scale={[0.16, 0.21, 0.16]}>
          <sphereGeometry args={[1, 20, 16]} />
          <meshStandardMaterial color={beard} roughness={1} />
        </mesh>
      ))}
    </group>
  )
}

function OrbitingDetails() {
  return (
    <group>
      <mesh position={[-0.15, 0.25, -0.42]} rotation={[0.85, 0.18, -0.25]}>
        <torusGeometry args={[1.72, 0.012, 12, 140]} />
        <meshStandardMaterial color={gold} metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[0.05, 0.4, -0.6]} rotation={[1.1, 0.4, 0.35]}>
        <torusGeometry args={[2.08, 0.009, 10, 140]} />
        <meshStandardMaterial color={rose} metalness={0.6} roughness={0.3} />
      </mesh>
      {Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * Math.PI * 2
        const radius = 2.35 + (i % 3) * 0.16
        return (
          <mesh key={i} position={[Math.cos(angle) * radius, 0.25 + Math.sin(angle) * radius * 0.72, Math.sin(angle) * 0.5 - 0.35]}>
            <sphereGeometry args={[i % 3 === 0 ? 0.045 : 0.025, 12, 12]} />
            <meshStandardMaterial color={i % 2 ? gold : '#d9b7c0'} emissive="#6a3b4d" emissiveIntensity={0.3} />
          </mesh>
        )
      })}
      <mesh position={[1.38, 2.35, 0.28]} rotation={[0.35, 0.6, 0.3]}>
        <octahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial color="#e9d7b5" metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[-1.45, -0.9, 0.35]} rotation={[0.3, 0.2, 0.6]}>
        <icosahedronGeometry args={[0.17, 1]} />
        <meshStandardMaterial color={rose} metalness={0.55} roughness={0.25} />
      </mesh>
    </group>
  )
}

function CharacterScene() {
  const group = useRef<THREE.Group>(null)
  const lookTarget = useRef(new THREE.Vector3(0.45, 0.55, 0))
  useFrame((state, delta) => {
    if (!group.current) return
    const scrollRange = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const progress = THREE.MathUtils.clamp(window.scrollY / scrollRange, 0, 1)
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.22) * 0.045
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, progress * 0.12 - 0.04, 0.035)
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.045
    const targetX = THREE.MathUtils.lerp(0.8, -0.55, progress)
    const targetY = 0.38 + Math.sin(progress * Math.PI) * 0.18
    const targetZ = 8.6 - progress * 0.8
    state.camera.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), 0.025)
    lookTarget.current.set(0.25 - progress * 0.45, 0.52, 0)
    state.camera.lookAt(lookTarget.current)
  })

  return (
    <group ref={group} position={[1.1, 0, 0]}>
      <Character />
      <OrbitingDetails />
    </group>
  )
}

export default function Scene() {
  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 6, 5]} intensity={2.3} color="#f4dfc4" />
      <directionalLight position={[-4, 2, -3]} intensity={1.5} color="#8c536b" />
      <pointLight position={[2, 1.4, 3]} intensity={18} color="#d5a16f" distance={12} />
      <pointLight position={[-3, -2, 1]} intensity={12} color="#702f48" distance={10} />
      <CharacterScene />
    </>
  )
}
