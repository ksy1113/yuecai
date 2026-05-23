import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { BarChart3 } from 'lucide-react';
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber';
import {
  totalFunds,
  fundHoldings,
  assetAccounts,
  calcOptionMarketValueUSD,
  calcStockBValueCNY,
} from '@/data/assets';
import { useDataEdit } from '@/contexts/DataEditContext';

const RiskCard: React.FC = () => {
  const { reference } = useDataEdit();
  const stockAPrice = reference.stockAPriceUSD;
  const stockBPriceHKD = reference.stockBPriceHKD;
  const usdCny = reference.usdCny;
  const hkdCny = reference.hkdCny;

  // 实时计算期权市值
  const optionMarketValueCNY = calcOptionMarketValueUSD(stockAPrice) * usdCny;

  // 实时计算港股市值（港股B实时 + 港股C静态）
  const stockBValueCNY = calcStockBValueCNY(stockBPriceHKD, hkdCny);
  const stockCValueCNY = assetAccounts.find((a) => a.id === 'stock-1')?.balance ?? 5600;
  const hkTotal = stockBValueCNY + stockCValueCNY;

  // 基金
  const fundTotalValue = fundHoldings.reduce((s, f) => s + f.value, 0);

  const riskDist = [
    { name: '基金组合', value: Math.round(fundTotalValue), color: '#FF7A3D' },
    { name: '期权市值', value: Math.round(optionMarketValueCNY), color: '#083C2F' },
    { name: '港股', value: Math.round(hkTotal), color: '#00211A' },
  ];

  const fundValue = useAnimatedNumber(Math.round(totalFunds));
  const optionValue = useAnimatedNumber(Math.round(optionMarketValueCNY));

  return (
    <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-[#FF7A3D]/10 flex items-center justify-center">
          <BarChart3 className="w-6 h-6 text-[#FF7A3D]" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#00211A]">风险配置</h3>
          <p className="text-sm text-[#00211A]/40">基金 + 期权 + 港股</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-xs text-[#00211A]/40 mb-1">基金</p>
          <p className="text-lg font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ¥{new Intl.NumberFormat('zh-CN').format(fundValue)}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#00211A]/40 mb-1">期权 @${stockAPrice}</p>
          <p className="text-lg font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ¥{new Intl.NumberFormat('zh-CN').format(optionValue)}
          </p>
        </div>
      </div>

      <div className="h-[100px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={riskDist}
              cx="50%"
              cy="50%"
              innerRadius={30}
              outerRadius={45}
              paddingAngle={4}
              dataKey="value"
              stroke="none"
            >
              {riskDist.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="flex gap-4 mt-2">
        {riskDist.map((item) => (
          <div key={item.name} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-xs text-[#00211A]/50">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RiskCard;
