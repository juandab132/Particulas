import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending } from "three";

export default function Particles({ position, active }) {
  const materialRef = useRef();
  const pointsRef = useRef();
  const startTimeRef = useRef(0);
  const count = 800;

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      array[i] = (Math.random() - 0.5) * 1.5;
    }
    return array;
  }, [count]);

  const sizes = useMemo(() => {
    const array = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      array[i] = Math.random() * 0.5;
    }
    return array;
  }, [count]);

  useEffect(() => {
    if (active) {
      startTimeRef.current = performance.now() / 1000;
    }
  }, [active]);

  useFrame((state) => {
    if (!materialRef.current || !active || !pointsRef.current) return;
    const currentTime = state.clock.getElapsedTime();
    const localTime = currentTime - startTimeRef.current;
    materialRef.current.uniforms.uTime.value = localTime;
    if (localTime > 2) {
      pointsRef.current.visible = false;
    }
  });

  if (!active) return null;

  return (
    <points ref={pointsRef} position={position}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>

      <shaderMaterial
        ref={materialRef}
        uniforms={{
          uTime: { value: 0 },
          uSize: { value: 22 },
        }}
        vertexShader={`
uniform float uTime;
uniform float uSize;
attribute float size;
varying float vHeight;

void main(){
    vec3 pos = position;
    pos.y = mod(position.y + uTime * 1.5, 2.0);
    float noise =
        sin(pos.y * 5.0 + uTime * 3.0) *
        cos(pos.x * 5.0 + uTime * 2.0);
    pos.x += noise * 0.2;
    pos.z += noise * 0.2;
    vHeight = pos.y / 2.0;
    vec4 modelPosition = modelMatrix * vec4(pos, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = size * uSize * (1.0 / -viewPosition.z);
}
`}
        fragmentShader={`
varying float vHeight;

void main(){
    float dist = distance(gl_PointCoord, vec2(0.5));
    float strength = 1.0 - smoothstep(0.4, 0.5, dist);

    // Colores cyan/violeta en lugar de rojo/naranja
    vec3 bottom = vec3(0.0, 0.5, 1.0);   // azul
    vec3 middle = vec3(0.2, 0.8, 1.0);   // cyan
    vec3 top    = vec3(0.7, 0.3, 1.0);   // violeta

    vec3 color = mix(bottom, middle, vHeight * 0.3);
    color = mix(color, top, vHeight * 0.7);

    gl_FragColor = vec4(color, strength);
}
`}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}
