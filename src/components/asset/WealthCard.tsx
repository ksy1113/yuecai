import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Landmark } from 'lucide-react';
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber';
import { totalWealth, assetAccounts } from '@/data/assets';

const WealthCard: React.FC = () => {
  const animatedValue = useAnimatedNumber(Math.round(totalWealth));

  // 从 assetAccounts 读取各项wealth的数值
  const wealthBank = assetAccounts.find((a) => a.id === 'wealth-1')?.balance ?? 1900000;
  const vehicle = assetAccounts.find((a) => a.id === 'vehicle')?.balance ?? 280000;
  const gold = assetAccounts.find((a) => a.id === 'gold')?.balance ?? 100000;
  const pension = assetAccounts.find((a) => a.id === 'pension')?.balance ?? 65000;

  const wealthDist = [
    { name: '银行理财', value: Math.round(wealthBank), color: '#083C2F' },
    { name: '车辆', value: Math.round(vehicle), color: '#1A705C' },
    { name: '黄金', value: Math.round(gold), color: '#FF7A3D' },
    { name: '养老金', value: Math.round(pension), color: '#B9C9C5' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-[#B9C9C5]/30 flex items-center justify-center">
          <Landmark className="w-6 h-6 text-[#1A705C]" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#00211A]">稳健理财</h3>
          <p className="text-sm text-[#00211A]/40">银行理财 + 车辆 + 黄金 + 养老金</p>
        </div>
      </div>

      <div className="mb-4">
        <span
          className="text-2xl lg:text-3xl font-bold text-[#00211A] tabular-nums"
          style={{ fontFamily: "'Roboto Mono', monospace" }}
        >
          ¥{new Intl.NumberFormat('zh-CN').format(animatedValue)}
        </span>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-[#1A705C] font-medium">稳健收益</span>
        </div>
      </div>

      <div className="h-[100px] mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={wealthDist}
              cx="50%"
              cy="50%"
              innerRadius={30}
              outerRadius={45}
              paddingAngle={4}
              dataKey="value"
              stroke="none"
            >
              {wealthDist.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="flex gap-4 mt-2">
        {wealthDist.map((item) => (
          <div key={item.name} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-xs text-[#00211A]/50">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WealthCard;
