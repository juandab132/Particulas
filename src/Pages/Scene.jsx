import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { Physics } from '@react-three/cannon';
import { useState } from 'react';
import Floor from '../components/Floor';
import Sphere from '../components/Sphere';
import Particles from '../components/Particles';

export default function Scene() {
  const [spheres, setSpheres] = useState([]);
  const [particleEffects, setParticleEffects] = useState([]);

  const handleAddSphere = () => {
    const newSphere = {
      id: Date.now(),
      position: [
        (Math.random() - 0.5) * 8,
        Math.random() * 5 + 5,
        (Math.random() - 0.5) * 8,
      ],
    };
    setSpheres([...spheres, newSphere]);
  };

  const handleCollision = (position) => {
    const newEffect = {
      id: Date.now(),
      position: [position[0], position[1], position[2]],
      active: true,
    };
    setParticleEffects([...particleEffects, newEffect]);

    setTimeout(() => {
      setParticleEffects((prev) => prev.filter((e) => e.id !== newEffect.id));
    }, 3000);
  };

  const handleCanvasClick = (event) => {
    if (event.delta < 2 && event.eventObject.type === 'Scene') {
      handleAddSphere();
    }
  };

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#0d0d0d' }}>

      {/* Panel de controles - rediseñado */}
      <div style={{
        position: 'absolute',
        top: 20,
        left: 20,
        zIndex: 1000,
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        padding: '18px 22px',
        borderRadius: '14px',
        boxShadow: '0 0 20px rgba(0, 200, 255, 0.15), 0 4px 20px rgba(0,0,0,0.5)',
        border: '1px solid rgba(0, 200, 255, 0.2)',
        minWidth: '210px',
      }}>
        <h2 style={{
          margin: '0 0 4px 0',
          fontSize: '15px',
          color: '#00c8ff',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          fontFamily: 'monospace',
        }}>
          ⚙️ PANEL DE CONTROL
        </h2>

        {/* Firma del autor */}
        <p style={{
          margin: '0 0 14px 0',
          fontSize: '11px',
          color: 'rgba(0,200,255,0.5)',
          fontFamily: 'monospace',
          letterSpacing: '1px',
        }}>
          by Juan David Sánchez · Mar 2025
        </p>

        <button
          onClick={handleAddSphere}
          style={{
            padding: '10px 20px',
            fontSize: '14px',
            background: 'linear-gradient(90deg, #00c8ff, #0077ff)',
            color: '#0d0d0d',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            marginBottom: '14px',
            width: '100%',
            fontWeight: 'bold',
            letterSpacing: '1px',
            fontFamily: 'monospace',
            boxShadow: '0 0 12px rgba(0, 200, 255, 0.4)',
            transition: 'all 0.2s',
          }}
          onMouseOver={(e) => {
            e.target.style.boxShadow = '0 0 20px rgba(0, 200, 255, 0.8)';
            e.target.style.transform = 'scale(1.03)';
          }}
          onMouseOut={(e) => {
            e.target.style.boxShadow = '0 0 12px rgba(0, 200, 255, 0.4)';
            e.target.style.transform = 'scale(1)';
          }}
        >
          ＋ CREAR ESFERA
        </button>

        <div style={{
          fontSize: '12px',
          color: 'rgba(255,255,255,0.55)',
          lineHeight: '1.9',
          fontFamily: 'monospace',
          borderTop: '1px solid rgba(0,200,255,0.15)',
          paddingTop: '12px',
        }}>
          <p style={{ margin: '3px 0' }}>🖱️ <span style={{ color: '#00c8ff' }}>Click escena:</span> Crear esfera</p>
          <p style={{ margin: '3px 0' }}>👆 <span style={{ color: '#00c8ff' }}>Click esfera:</span> Aplicar fuerza</p>
          <p style={{ margin: '3px 0' }}>💥 <span style={{ color: '#00c8ff' }}>Colisión:</span> Genera partículas</p>
          <p style={{ margin: '8px 0 0 0', color: '#00c8ff', fontSize: '13px' }}>
            ◉ Esferas activas: <strong style={{ color: '#fff' }}>{spheres.length}</strong>
          </p>
        </div>
      </div>

      {/* Badge firma esquina inferior derecha */}
      <div style={{
        position: 'absolute',
        bottom: 18,
        right: 22,
        zIndex: 1000,
        fontFamily: 'monospace',
        fontSize: '11px',
        color: 'rgba(0,200,255,0.4)',
        letterSpacing: '1px',
        pointerEvents: 'none',
      }}>
        Juan David Sánchez · Física & Partículas · 2025
      </div>

      <Canvas
        shadows
        camera={{ position: [10, 8, 10], fov: 55 }}
        onClick={handleCanvasClick}
      >
        {/* Cielo con estrellas en lugar de Sky */}
        <color attach="background" args={['#0d0d0d']} />
        <Stars radius={100} depth={50} count={4000} factor={4} saturation={0} fade speed={1} />

        {/* Iluminación cambiada: tono azul/cyan */}
        <ambientLight intensity={0.3} color="#1a3a5c" />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1.2}
          color="#00c8ff"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[-8, 6, -8]} intensity={0.8} color="#7b2fff" />
        <pointLight position={[8, 3, 8]} intensity={0.4} color="#00ffaa" />

        {/* Mundo físico */}
        <Physics gravity={[0, -9.8, 0]}>
          <Floor />
          {spheres.map((sphere) => (
            <Sphere
              key={sphere.id}
              position={sphere.position}
              onCollision={handleCollision}
              onClick={() => console.log('Fuerza aplicada a esfera')}
            />
          ))}
        </Physics>

        {/* Sistema de partículas */}
        {particleEffects.map((effect) => (
          <Particles
            key={effect.id}
            position={effect.position}
            active={effect.active}
          />
        ))}

        <OrbitControls />
      </Canvas>
    </div>
  );
}
