import { useSphere } from '@react-three/cannon';
import { useRef, useEffect } from 'react';

export default function Sphere({ position, onCollision, onClick }) {
  const [ref, api] = useSphere(() => ({
    mass: 1,
    position,
    args: [0.5],
  }));

  const velocity = useRef([0, 0, 0]);

  useEffect(() => {
    const unsubscribe = api.velocity.subscribe((v) => {
      velocity.current = v;
    });
    return unsubscribe;
  }, [api]);

  useEffect(() => {
    const unsubscribe = api.position.subscribe((p) => {
      if (p[1] <= 0.51 && p[1] >= 0.49 && Math.abs(velocity.current[1]) > 0.5) {
        onCollision(p);
      }
    });
    return unsubscribe;
  }, [api, onCollision]);

  const handleClick = () => {
    const force = [
      (Math.random() - 0.5) * 10,
      Math.random() * 8 + 2,
      (Math.random() - 0.5) * 10,
    ];
    api.applyImpulse(force, [0, 0, 0]);
    onClick && onClick();
  };

  return (
    <mesh ref={ref} castShadow onClick={handleClick}>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial
        color="#00c8ff"
        metalness={0.7}
        roughness={0.1}
        emissive="#003a55"
        emissiveIntensity={0.4}
      />
    </mesh>
  );
}
