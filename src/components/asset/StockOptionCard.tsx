import React, { useState } from 'react';
import { BarChart3, ChevronRight } from 'lucide-react';
import {
  FX_RATES, HSAI_PRICE_USD,
  stockOptionList, optionTotalShares, optionTotalVested, optionTotalUnvested, optionTotalExercised,
} from '@/data/assets';

const formatMoney = (num: number): string =>
  new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num);

const StockOptionCard: React.FC = () => {
  const [expandedGrant, setExpandedGrant] = useState<string | null>(null);
  const usdCny = FX_RATES.USD_CNY;
  const hsaiPrice = HSAI_PRICE_USD;

  const optionMarketValue = (opt: typeof stockOptionList[0]) => {
    const intrinsic = Math.max(0, hsaiPrice - opt.strikePrice);
    return intrinsic * opt.vested;
  };

  const exercisedGain = stockOptionList.reduce((sum, opt) => {
    if (opt.exercised === 0) return sum;
    return sum + (hsaiPrice - opt.strikePrice) * opt.exercised;
  }, 0);

  const unexercisedValue = stockOptionList.reduce((sum, opt) => {
    if (opt.exercisable === 0) return sum;
    return sum + (hsaiPrice - opt.strikePrice) * opt.exercisable;
  }, 0);

  const totalOptionValueUSD = stockOptionList.reduce((s, o) => s + optionMarketValue(o), 0);
  const totalOptionValueCNY = totalOptionValueUSD * usdCny;
  const exercisedGainCNY = exercisedGain * usdCny;
  const unexercisedValueCNY = unexercisedValue * usdCny;

  return (
    <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#00211A]/10 flex items-center justify-center">
            <BarChart3 className="w-6 h-6 text-[#00211A]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#00211A]">HSAI 美股期权</h3>
            <p className="text-sm text-[#00211A]/40">${hsaiPrice} x {usdCny} = ${(hsaiPrice * usdCny).toFixed(0)}CNY/股</p>
          </div>
        </div>
        <span className="text-xs text-[#00211A]/30">{stockOptionList.length}笔授予</span>
      </div>

      <div className="p-4 rounded-xl bg-[#083C2F]/5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-[#00211A]/60">期权总市值</span>
          <span className="text-2xl font-bold text-[#083C2F] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ¥{formatMoney(totalOptionValueCNY)}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#00211A]/40">
            已行权浮盈 <span className="text-[#1A705C] font-medium">¥{formatMoney(exercisedGainCNY)}</span>
          </span>
          <span className="text-[#00211A]/40">
            未行权归属 <span className="text-[#FF7A3D] font-medium">¥{formatMoney(unexercisedValueCNY)}</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-6">
        {[
          { label: '总授予', value: optionTotalShares, color: '#00211A', sub: '股' },
          { label: '已归属', value: optionTotalVested, color: '#1A705C', sub: `${((optionTotalVested / optionTotalShares) * 100).toFixed(0)}%` },
          { label: '未归属', value: optionTotalUnvested, color: '#FF7A3D', sub: `${((optionTotalUnvested / optionTotalShares) * 100).toFixed(0)}%` },
          { label: '已行权', value: optionTotalExercised, color: '#083C2F', sub: '股' },
        ].map((item) => (
          <div key={item.label} className="text-center p-3 rounded-xl bg-[#F2F4F3]">
            <p className="text-xs text-[#00211A]/40 mb-1">{item.label}</p>
            <p className="text-lg font-bold tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace", color: item.color }}>
              {item.value.toLocaleString()}
            </p>
            <p className="text-xs" style={{ color: item.color }}>{item.sub}</p>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {stockOptionList.map((opt) => {
          const mvUSD = optionMarketValue(opt);
          const mvCNY = mvUSD * usdCny;
          const spread = hsaiPrice - opt.strikePrice;
          return (
            <div key={opt.grantId} className="group">
              <div className="flex items-center justify-between py-3 px-4 rounded-xl hover:bg-[#F2F4F3] transition-colors duration-200 cursor-pointer"
                onClick={() => setExpandedGrant(expandedGrant === opt.grantId ? null : opt.grantId)}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#00211A]">授予 #{opt.grantId}</span>
                    <span className="text-xs text-[#00211A]/30">{opt.grantDate}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-[#00211A]/40">行权价 ${opt.strikePrice.toFixed(2)}</span>
                    <span className="text-xs text-[#1A705C]">价差 ${spread.toFixed(2)}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <p className="text-sm font-bold text-[#083C2F] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                    ¥{formatMoney(mvCNY)}
                  </p>
                  <p className="text-xs text-[#00211A]/40">{opt.vested.toLocaleString()}股已归属</p>
                </div>
                <ChevronRight className={`w-4 h-4 text-[#00211A]/20 flex-shrink-0 ml-3 transition-transform duration-200 ${expandedGrant === opt.grantId ? 'rotate-90' : ''}`} />
              </div>

              {expandedGrant === opt.grantId && (
                <div className="px-4 pb-4 pt-1">
                  <div className="grid grid-cols-3 gap-3 mb-3">
                    {[
                      { label: '可行权', value: opt.exercisable },
                      { label: '已行权', value: opt.exercised },
                      { label: '未归属', value: opt.unvested, color: '#FF7A3D' },
                    ].map((item) => (
                      <div key={item.label} className="text-center p-2 rounded-lg bg-[#F2F4F3]">
                        <p className="text-xs text-[#00211A]/40">{item.label}</p>
                        <p className="text-sm font-bold text-[#00211A] tabular-nums" style={{ color: item.color }}>{item.value}</p>
                      </div>
                    ))}
                  </div>
                  {opt.vestingSchedule.length > 0 && (
                    <div>
                      <p className="text-xs text-[#00211A]/40 mb-2">归属明细</p>
                      {opt.vestingSchedule.map((v, i) => (
                        <div key={i} className="flex items-center justify-between py-1.5 border-b border-[#F2F4F3] last:border-0">
                          <span className="text-xs text-[#00211A]/60">{v.date}</span>
                          <div className="flex items-center gap-4">
                            <span className="text-xs font-medium text-[#00211A] tabular-nums">{v.shares}股</span>
                            <span className={`text-xs ${v.exercisable > 0 ? 'text-[#1A705C]' : 'text-[#00211A]/30'}`}>
                              {v.exercisable > 0 ? `可行权${v.exercisable}` : '待解锁'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StockOptionCard;
