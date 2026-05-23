import React, { useRef, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { CurvedPlaneGeometry } from './CurvedPlaneGeometry';

// 圆柱配置
const CYLINDER_CONFIG = {
  cylinderRadius: 3.2,
  imageHeight: 1.8,
  gap: 0.08,
  numSlices: 12,
  rotationSpeed: 0.002,
};

// 消费图片集 - 使用已生成的图片和占位色块交替
const imageUrls = [
  '/images/receipt-coffee.jpg',
  '/images/payment-phone.jpg',
  '/images/texture-green.jpg',
  '/images/receipt-coffee.jpg',
  '/images/payment-phone.jpg',
  '/images/texture-green.jpg',
  '/images/receipt-coffee.jpg',
  '/images/payment-phone.jpg',
  '/images/texture-green.jpg',
  '/images/receipt-coffee.jpg',
  '/images/payment-phone.jpg',
  '/images/texture-green.jpg',
];

/**
 * 单个弯曲图片切片组件
 */
const SliceImage: React.FC<{
  url: string;
  index: number;
  sliceAngle: number;
  sliceWidth: number;
}> = ({ url, index, sliceAngle, sliceWidth }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  const texture = useLoader(THREE.TextureLoader, url);
  
  // 设置纹理参数
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearFilter;

  const geometry = useMemo(() => {
    return new CurvedPlaneGeometry(
      sliceWidth - CYLINDER_CONFIG.gap,
      CYLINDER_CONFIG.imageHeight,
      CYLINDER_CONFIG.cylinderRadius,
      24
    );
  }, [sliceWidth]);

  // 每个网格的位置：按等分扇形角度围绕Y轴旋转
  const rotationY = index * sliceAngle;

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      rotation={[0, rotationY, 0]}
      position={[0, 0, 0]}
    >
      <meshBasicMaterial
        map={texture}
        side={THREE.DoubleSide}
        toneMapped={false}
      />
    </mesh>
  );
};

/**
 * OrbitalCylinder - 3D消费记录圆柱
 * 位于Hero区域中心，缓慢自动旋转，带有Lenis滚动联动
 */
const OrbitalCylinder: React.FC<{ lenisRef: React.MutableRefObject<any> }> = ({ lenisRef }) => {
  const groupRef = useRef<THREE.Group>(null);

  const { sliceAngle, sliceWidth } = useMemo(() => {
    const angle = (2 * Math.PI) / CYLINDER_CONFIG.numSlices;
    const width = CYLINDER_CONFIG.cylinderRadius * Math.sin(angle / 2) * 2;
    return { sliceAngle: angle, sliceWidth: width };
  }, []);

  // 动画循环
  useFrame((state) => {
    if (!groupRef.current) return;

    const time = state.clock.elapsedTime;

    // 1. Lenis滚动联动 - 滚动速度驱动X轴旋转
    if (lenisRef.current) {
      groupRef.current.rotation.x += lenisRef.current.velocity * 0.005;
    }

    // 2. 持续匀速自转
    groupRef.current.rotation.y += CYLINDER_CONFIG.rotationSpeed;

    // 3. Z轴轻微摇摆
    groupRef.current.rotation.z = Math.sin(time * 0.001) * 0.05;
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* 顶部圆环装饰 */}
      <mesh position={[0, CYLINDER_CONFIG.imageHeight / 2 + 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[CYLINDER_CONFIG.cylinderRadius - 0.1, 0.02, 8, 48]} />
        <meshBasicMaterial color="#B9C9C5" transparent opacity={0.4} />
      </mesh>

      {/* 底部圆环装饰 */}
      <mesh position={[0, -CYLINDER_CONFIG.imageHeight / 2 - 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[CYLINDER_CONFIG.cylinderRadius - 0.1, 0.02, 8, 48]} />
        <meshBasicMaterial color="#B9C9C5" transparent opacity={0.4} />
      </mesh>

      {/* 图片切片 */}
      {imageUrls.map((url, i) => (
        <SliceImage
          key={i}
          url={url}
          index={i}
          sliceAngle={sliceAngle}
          sliceWidth={sliceWidth}
        />
      ))}
    </group>
  );
};

export default OrbitalCylinder;
