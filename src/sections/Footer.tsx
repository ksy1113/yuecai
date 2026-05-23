import React from 'react';
import { Heart, Calendar } from 'lucide-react';
import { DATA_UPDATE_DATE } from '@/config';

const Footer: React.FC = () => {
  return (
    <footer
      className="w-full py-12 lg:py-16"
      style={{ backgroundColor: '#F2F4F3' }}
    >
      <div className="w-full px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span
              className="text-xl font-bold text-[#083C2F]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              悦财
            </span>
            <span className="text-sm text-[#00211A]/30">个人资产管理</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-[#00211A]/40 hover:text-[#00211A] transition-colors">
              隐私政策
            </a>
            <a href="#" className="text-sm text-[#00211A]/40 hover:text-[#00211A] transition-colors">
              使用条款
            </a>
            <a href="#" className="text-sm text-[#00211A]/40 hover:text-[#00211A] transition-colors">
              帮助中心
            </a>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-3 text-sm text-[#00211A]/30">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              数据更新于 {DATA_UPDATE_DATE}
            </span>
            <span>|</span>
            <span className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-[#FF7A3D]" />
              构建
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
