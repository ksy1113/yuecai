import React, { useState, useEffect } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { ACCESS_PASSWORD, PASSWORD_ENABLED } from '@/config';

const STORAGE_KEY = 'yuecai_auth';

interface PasswordGateProps {
  children: React.ReactNode;
}

const PasswordGate: React.FC<PasswordGateProps> = ({ children }) => {
  const [input, setInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    // 未设置密码时直接通过
    if (!PASSWORD_ENABLED) {
      setAuthenticated(true);
      return;
    }
    // 检查 sessionStorage 中是否有认证标记
    const auth = sessionStorage.getItem(STORAGE_KEY);
    if (auth === '1') {
      setAuthenticated(true);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!PASSWORD_ENABLED) {
      setAuthenticated(true);
      return;
    }
    if (input === ACCESS_PASSWORD) {
      sessionStorage.setItem(STORAGE_KEY, '1');
      setAuthenticated(true);
      setError(false);
    } else {
      setError(true);
      setInput('');
    }
  };

  if (authenticated) {
    return <>{children}</>;
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6"
      style={{ backgroundColor: '#F2F4F3' }}
    >
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-10">
          <h1
            className="text-3xl font-bold text-[#083C2F] mb-2"
            style={{
              fontFamily: "'Playfair Display', 'Source Han Serif CN', serif",
              letterSpacing: '-0.02em',
            }}
          >
            悦财
          </h1>
          <p className="text-sm text-[#00211A]/40">家庭资产管理</p>
        </div>

        {/* 密码输入卡片 */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <div className="flex items-center justify-center mb-6">
            <div className="w-14 h-14 rounded-full bg-[#083C2F]/10 flex items-center justify-center">
              <Lock className="w-6 h-6 text-[#083C2F]" />
            </div>
          </div>

          <h2 className="text-center text-lg font-bold text-[#00211A] mb-2">
            请输入访问密码
          </h2>
          <p className="text-center text-xs text-[#00211A]/40 mb-6">
            此页面包含家庭财务隐私数据
          </p>

          <form onSubmit={handleSubmit}>
            <div className="relative mb-4">
              <input
                type={showPassword ? 'text' : 'password'}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setError(false);
                }}
                placeholder="输入密码"
                className={`w-full px-4 py-3 pr-12 rounded-xl border text-sm text-[#00211A] placeholder:text-[#00211A]/30 outline-none transition-colors ${
                  error
                    ? 'border-[#FF7A3D] bg-[#FF7A3D]/5'
                    : 'border-[#B9C9C5]/50 bg-[#F2F4F3] focus:border-[#083C2F] focus:bg-white'
                }`}
                style={{ fontFamily: "'Roboto Mono', monospace" }}
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#00211A]/30 hover:text-[#00211A]/60 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {error && (
              <p className="text-xs text-[#FF7A3D] text-center mb-4">
                密码不正确，请重试
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#083C2F] text-white text-sm font-medium transition-all duration-300 hover:bg-[#00211A] hover:-translate-y-0.5"
            >
              进入
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-[#00211A]/20 mt-6">
          悦财 · 私人财务工具
        </p>
      </div>
    </div>
  );
};

export default PasswordGate;
