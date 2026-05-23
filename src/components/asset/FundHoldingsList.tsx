import React, { useState } from 'react';
import { ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, TrendingDown, ChevronRight } from 'lucide-react';
import { fundHoldings } from '@/data/assets';

const formatMoney = (num: number): string =>
  new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num);

const FundHoldingsList: React.FC = () => {
  const [expandedFund, setExpandedFund] = useState<string | null>(null);

  return (
    <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-[#00211A]">持仓明细</h3>
        <span className="text-sm text-[#00211A]/40">{fundHoldings.length} 只持仓</span>
      </div>

      <div className="space-y-3">
        {fundHoldings.map((fund) => (
          <div key={fund.id} className="group cursor-pointer"
            onClick={() => setExpandedFund(expandedFund === fund.id ? null : fund.id)}>
            <div className="flex items-center justify-between py-3 px-4 rounded-xl hover:bg-[#F2F4F3] transition-colors duration-200">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[#00211A] truncate">{fund.name}</span>
                  <span className="text-xs text-[#00211A]/30 flex-shrink-0">{fund.code}</span>
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#B9C9C5]/20 text-[#00211A]/50">{fund.category}</span>
                  {(fund as any).hasSIP && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#1A705C]/10 text-[#1A705C] font-medium">定投中</span>
                  )}
                </div>
              </div>
              <div className="text-right flex-shrink-0 ml-4">
                <p className="text-sm font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                  ¥{formatMoney(fund.value)}
                </p>
                <p className={`text-xs font-medium tabular-nums flex items-center justify-end gap-1 ${fund.profit >= 0 ? 'text-[#1A705C]' : 'text-[#FF7A3D]'}`}>
                  {fund.profit >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {fund.profit >= 0 ? '+' : ''}{fund.profitPercent.toFixed(2)}%
                </p>
              </div>
              <ChevronRight className={`w-4 h-4 text-[#00211A]/20 flex-shrink-0 ml-3 transition-transform duration-200 ${expandedFund === fund.id ? 'rotate-90' : ''}`} />
            </div>

            {expandedFund === fund.id && (
              <div className="px-4 pb-4 pt-1">
                <div className="h-[80px] bg-[#F2F4F3] rounded-xl p-3">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={fund.trend.map((v, i) => ({ day: i, value: v }))}>
                      <Line type="monotone" dataKey="value" stroke={fund.profit >= 0 ? '#1A705C' : '#FF7A3D'} strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-between mt-3 px-2">
                  <div>
                    <p className="text-xs text-[#00211A]/40">持仓成本</p>
                    <p className="text-sm font-semibold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>¥{formatMoney(fund.cost)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#00211A]/40">浮动盈亏</p>
                    <p className={`text-sm font-semibold tabular-nums ${fund.profit >= 0 ? 'text-[#1A705C]' : 'text-[#FF7A3D]'}`} style={{ fontFamily: "'Roboto Mono', monospace" }}>
                      {fund.profit >= 0 ? '+' : ''}¥{formatMoney(fund.profit)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FundHoldingsList;
