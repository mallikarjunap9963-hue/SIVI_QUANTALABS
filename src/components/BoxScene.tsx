import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Grid, Float, Center, Sparkles } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import type { DielinePanel } from '../types/dieline';
import { calculateHingeRotation } from '../lib/foldMath';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

interface BoxSceneProps {
  panels: DielinePanel[];
  progress: number;
  resetCameraToggle: boolean;
}

// Ultra-premium glossy carton material (MeshPhysicalMaterial)
const cartonMaterial = new THREE.MeshPhysicalMaterial({ 
  color: '#ffffff',
  roughness: 0.2,
  metalness: 0.1,
  clearcoat: 1.0,
  clearcoatRoughness: 0.1,
  side: THREE.DoubleSide
});

// A single Panel Component
const Panel3D: React.FC<{
  panel: DielinePanel;
  allPanels: DielinePanel[];
  progress: number;
}> = ({ panel, allPanels, progress }) => {
  const groupRef = useRef<THREE.Group>(null);

  const childrenPanels = allPanels.filter(p => p.hinge?.parentPanelId === panel.id);

  useEffect(() => {
    if (groupRef.current && panel.hinge) {
      const rotation = calculateHingeRotation(panel.hinge, progress);
      if (panel.hinge.edge === 'left' || panel.hinge.edge === 'right') {
        groupRef.current.rotation.y = rotation;
        groupRef.current.rotation.x = 0;
        groupRef.current.rotation.z = 0;
      } else {
        groupRef.current.rotation.x = rotation;
        groupRef.current.rotation.y = 0;
        groupRef.current.rotation.z = 0;
      }
    }
  }, [progress, panel.hinge]);

  const meshPosition = useMemo(() => {
    if (!panel.hinge) return new THREE.Vector3(0, 0, 0); 
    switch (panel.hinge.edge) {
      case 'left': return new THREE.Vector3(panel.width / 2, 0, 0);
      case 'right': return new THREE.Vector3(-panel.width / 2, 0, 0);
      case 'top': return new THREE.Vector3(0, -panel.height / 2, 0);
      case 'bottom': return new THREE.Vector3(0, panel.height / 2, 0);
      default: return new THREE.Vector3(0, 0, 0);
    }
  }, [panel]);

  return (
    <group ref={groupRef}>
      <mesh 
        position={meshPosition} 
        material={cartonMaterial} 
        castShadow 
        receiveShadow
      >
        {/* Slightly bevelled edges would be ideal, but standard box geometry works fine with clearcoat */}
        <boxGeometry args={[panel.width, panel.height, 0.05]} />
      </mesh>

      {childrenPanels.map(childPanel => {
        let childPivotOffset = new THREE.Vector3(0, 0, 0);
        if (childPanel.hinge) {
          switch (childPanel.hinge.edge) {
            case 'left': 
              childPivotOffset = new THREE.Vector3(panel.width / 2, 0, 0);
              break;
            case 'right':
              childPivotOffset = new THREE.Vector3(-panel.width / 2, 0, 0);
              break;
            case 'top':
              childPivotOffset = new THREE.Vector3(0, panel.height / 2, 0);
              break;
            case 'bottom':
              childPivotOffset = new THREE.Vector3(0, -panel.height / 2, 0);
              break;
          }
        }
        
        const actualChildPivotPosition = new THREE.Vector3().addVectors(meshPosition, childPivotOffset);

        return (
          <group key={childPanel.id} position={actualChildPivotPosition}>
            <Panel3D 
              panel={childPanel} 
              allPanels={allPanels} 
              progress={progress} 
            />
          </group>
        );
      })}
    </group>
  );
};

export const BoxScene: React.FC<BoxSceneProps> = ({ panels, progress, resetCameraToggle }) => {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const basePanel = panels.find(p => p.isBase);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  }, [resetCameraToggle]);

  return (
    <div className="viewport-container">
      <Canvas shadows camera={{ position: [-12, 18, 25], fov: 35 }} gl={{ antialias: false }}>
        <color attach="background" args={['#020202']} />
        
        {/* Complex Premium Lighting */}
        <ambientLight intensity={0.2} />
        
        <spotLight 
          position={[30, 40, 30]} 
          intensity={2.5} 
          angle={0.4} 
          penumbra={1} 
          castShadow 
          shadow-mapSize={[4096, 4096]}
          shadow-bias={-0.0001}
          color="#ffffff"
        />

        <spotLight 
          position={[-30, 10, -30]} 
          intensity={4} 
          angle={0.6} 
          penumbra={1} 
          color="#0070f3"
        />

        <spotLight 
          position={[30, -10, -30]} 
          intensity={3} 
          angle={0.6} 
          penumbra={1} 
          color="#32d74b"
        />
        
        <Environment preset="studio" />

        {/* Ambient floating tech particles */}
        <Sparkles count={150} scale={30} size={2} speed={0.4} opacity={0.3} color="#0070f3" />

        {/* Futuristic Floor Grid */}
        <Grid 
          infiniteGrid 
          fadeDistance={60} 
          sectionColor="#0070f3" 
          cellColor="#ffffff" 
          position={[0, -5, 0]} 
          cellThickness={0.3} 
          sectionThickness={1.2} 
          sectionSize={10} 
          cellSize={2} 
          opacity={0.2} 
          transparent 
        />

        <Float speed={2} rotationIntensity={0.1} floatIntensity={0.8} floatingRange={[-0.2, 0.2]}>
          <Center top>
            <group position={[0, -2, 0]}>
              {basePanel && (
                <Panel3D panel={basePanel} allPanels={panels} progress={progress} />
              )}
            </group>
          </Center>
        </Float>

        <ContactShadows 
          position={[0, -4.9, 0]} 
          opacity={0.9} 
          scale={40} 
          blur={3} 
          far={20} 
          resolution={1024}
          color="#000000"
        />
        
        <OrbitControls 
          ref={controlsRef} 
          makeDefault 
          target={[0, 0, 0]}
          minDistance={8}
          maxDistance={50}
          enableDamping
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 2 - 0.1}
          autoRotate
          autoRotateSpeed={0.5}
        />

        {/* Cinematic Post-Processing */}
        <EffectComposer disableNormalPass multisampling={4}>
          <Bloom 
            luminanceThreshold={0.5} 
            mipmapBlur 
            intensity={1.2} 
          />
          <Noise opacity={0.02} blendFunction={BlendFunction.OVERLAY} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} blendFunction={BlendFunction.NORMAL} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};
