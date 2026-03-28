import { usePlane } from '@react-three/cannon';

export default function Floor() {
  const [ref] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, 0, 0],
  }));

  return (
    <mesh ref={ref} receiveShadow>
      <planeGeometry args={[30, 30]} />
      <meshStandardMaterial
        color="#0a0a1a"
        metalness={0.6}
        roughness={0.3}
        emissive="#001a2e"
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}
