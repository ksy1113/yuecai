import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const ScrollToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 left-6 z-40 w-10 h-10 rounded-full bg-white shadow-md border border-[#B9C9C5]/30 flex items-center justify-center transition-all hover:shadow-lg hover:-translate-y-0.5"
      title="回到顶部"
    >
      <ArrowUp className="w-4 h-4 text-[#083C2F]" />
    </button>
  );
};

export default ScrollToTop;
