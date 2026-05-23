import React, { useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import OrbitalCylinder from '@/components/three/OrbitalCylinder';

interface HeroSectionProps {
  lenisRef: React.MutableRefObject<any>;
}

const HeroSection: React.FC<HeroSectionProps> = ({ lenisRef }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#083C2F' }}
    >
      {/* 3D Canvas - 消费记录圆柱 */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 45 }}
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} />
          <Suspense fallback={null}>
            <OrbitalCylinder lenisRef={lenisRef} />
          </Suspense>
        </Canvas>
      </div>

      {/* 文案叠加层 */}
      <div className="relative z-10 text-center px-6 pointer-events-none select-none">
        <h1
          className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 tracking-tight"
          style={{
            fontFamily: "'Playfair Display', 'Source Han Serif CN', serif",
            letterSpacing: '-0.02em',
            textShadow: '0 2px 20px rgba(0,0,0,0.3)',
          }}
        >
          追踪每一笔
          <br />
          <span className="text-[#B9C9C5]">悦享生活流</span>
        </h1>

        <p className="text-white/60 text-base sm:text-lg max-w-md mx-auto mb-10 font-light leading-relaxed">
          整合分散的现金、理财与基金，一览资产全貌
        </p>

        <a
          href="#overview"
          className="pointer-events-auto inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-sm"
          style={{ backdropFilter: 'blur(12px)' }}
        >
          开启复盘
        </a>
      </div>

      {/* 底部渐变过渡 */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, #F2F4F3)',
        }}
      />
    </section>
  );
};

export default HeroSection;
