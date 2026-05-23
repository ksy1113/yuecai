import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * WavyYieldShader - 动态资产波浪背景
 * 用于"资产沉淀卡片"内的装饰性波浪效果
 * 深青蓝与薄荷绿的柔和波动
 */
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  varying vec2 vUv;

  void main() {
    // 双正弦波叠加
    float wave = sin(vUv.x * 5.0 + uTime) * 0.1 + sin(vUv.y * 10.0 + uTime * 0.5) * 0.05;
    
    // 颜色混合
    vec3 color = mix(uColor2, uColor1, vUv.y + wave);
    
    gl_FragColor = vec4(color, uOpacity);
  }
`;

const WavyYieldShader: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 0.25 },
      uColor1: { value: new THREE.Color('#083C2F') },
      uColor2: { value: new THREE.Color('#B9C9C5') },
    }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      material.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[4, 3, 32, 32]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent={true}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
};

export default WavyYieldShader;
