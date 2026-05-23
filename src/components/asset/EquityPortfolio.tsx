import React, { useState } from 'react';
import { ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, TrendingDown, ChevronRight, BarChart3 } from 'lucide-react';
import {
  calcOptionMarketValueUSD, calcStockBValueCNY,
  fundHoldings,
  assetAccounts,
  stockOptionList, optionTotalShares, optionTotalVested, optionTotalUnvested, optionTotalExercised,
} from '@/data/assets';
import { useDataEdit } from '@/contexts/DataEditContext';

const formatMoney = (num: number): string =>
  new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num);

const EquityPortfolio: React.FC = () => {
  const [expandedFund, setExpandedFund] = useState<string | null>(null);
  const [expandedGrant, setExpandedGrant] = useState<string | null>(null);
  const { reference } = useDataEdit();

  const hsaiPrice = reference.stockAPriceUSD;
  const tencentPriceHKD = reference.stockBPriceHKD;
  const usdCny = reference.usdCny;
  const hkdCny = reference.hkdCny;

  // 港股B实时市值
  const tencentValueCNY = calcStockBValueCNY(tencentPriceHKD, hkdCny);
  const stockCValueCNY = assetAccounts.find((a) => a.id === 'stock-1')?.balance ?? 5600;
  const hkStocksTotal = stockCValueCNY + tencentValueCNY;

  // 基金
  const fundsTotal = fundHoldings.reduce((s, f) => s + f.value, 0);

  // 期权实时市值
  const totalOptionValueUSD = calcOptionMarketValueUSD(hsaiPrice);
  const totalOptionValueCNY = totalOptionValueUSD * usdCny;

  // 单期权的市值计算
  const optionMarketValue = (opt: typeof stockOptionList[0]) => {
    const intrinsic = Math.max(0, hsaiPrice - opt.strikePrice);
    return intrinsic * opt.vested;
  };

  const equityTotal = fundsTotal + hkStocksTotal + totalOptionValueCNY;

  return (
    <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm">
      {/* 标题 */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FF7A3D]/10 flex items-center justify-center">
            <BarChart3 className="w-6 h-6 text-[#FF7A3D]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#00211A]">权益投资</h3>
            <p className="text-sm text-[#00211A]/40">基金 + 港股 + 期权</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs text-[#00211A]/40 block">合计</span>
          <span className="text-lg font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ¥{formatMoney(equityTotal)}
          </span>
        </div>
      </div>

      {/* 三类汇总 */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="text-center p-3 rounded-xl bg-[#F2F4F3]">
          <p className="text-xs text-[#00211A]/40 mb-1">基金配置</p>
          <p className="text-base font-bold text-[#1A705C] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ¥{formatMoney(fundsTotal)}
          </p>
        </div>
        <div className="text-center p-3 rounded-xl bg-[#F2F4F3]">
          <p className="text-xs text-[#00211A]/40 mb-1">港股持仓</p>
          <p className="text-base font-bold text-[#083C2F] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ¥{formatMoney(hkStocksTotal)}
          </p>
        </div>
        <div className="text-center p-3 rounded-xl bg-[#F2F4F3]">
          <p className="text-xs text-[#00211A]/40 mb-1">期权市值 @${hsaiPrice}</p>
          <p className="text-base font-bold text-[#FF7A3D] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ¥{formatMoney(totalOptionValueCNY)}
          </p>
        </div>
      </div>

      {/* 基金 */}
      <div className="mb-6">
        <p className="text-sm font-medium text-[#00211A]/70 mb-3">基金配置 ({fundHoldings.length}只)</p>
        <div className="space-y-2">
          {fundHoldings.map((fund) => (
            <div key={fund.id} className="group cursor-pointer"
              onClick={() => setExpandedFund(expandedFund === fund.id ? null : fund.id)}>
              <div className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-[#F2F4F3] transition-colors duration-200">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#00211A] truncate">{fund.name}</span>
                    <span className="text-xs text-[#00211A]/30 flex-shrink-0">{fund.code}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-[#00211A]/30">{fund.category}</span>
                    {fund.hasSIP && (
                      <span className="text-xs px-1.5 py-0.5 rounded-full bg-[#1A705C]/10 text-[#1A705C]">定投</span>
                    )}
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-3">
                  <p className="text-sm font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                    ¥{formatMoney(fund.value)}
                  </p>
                  <p className={`text-xs ${fund.profit >= 0 ? 'text-[#1A705C]' : 'text-[#FF7A3D]'}`}>
                    {fund.profit >= 0 ? '+' : ''}{fund.profitPercent.toFixed(2)}%
                  </p>
                </div>
                <ChevronRight className={`w-4 h-4 text-[#00211A]/20 flex-shrink-0 ml-2 transition-transform duration-200 ${expandedFund === fund.id ? 'rotate-90' : ''}`} />
              </div>
              {expandedFund === fund.id && (
                <div className="px-3 pb-3 pt-1">
                  <div className="h-[60px] bg-[#F2F4F3] rounded-xl p-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={fund.trend.map((v, i) => ({ day: i, value: v }))}>
                        <Line type="monotone" dataKey="value" stroke={fund.profit >= 0 ? '#1A705C' : '#FF7A3D'} strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-between mt-2 px-1">
                    <span className="text-xs text-[#00211A]/40">成本 ¥{formatMoney(fund.cost)}</span>
                    <span className={`text-xs ${fund.profit >= 0 ? 'text-[#1A705C]' : 'text-[#FF7A3D]'}`}>
                      盈亏 {fund.profit >= 0 ? '+' : ''}¥{formatMoney(fund.profit)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 港股（港股B用实时股价） */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium text-[#00211A]/70">港股持仓 (2只)</p>
          <span className="text-xs text-[#00211A]/30">1HKD≈{hkdCny} CNY &middot; 港股B{tencentPriceHKD}HKD</span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between py-2 px-3 rounded-xl bg-[#F2F4F3]">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-[#FF7A3D]" />
              <span className="text-sm text-[#00211A]/80">海外银行A 港股A(200股)</span>
            </div>
            <div className="text-right">
              <span className="text-sm font-bold text-[#00211A] tabular-nums block" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                ¥{formatMoney(stockCValueCNY)}
              </span>
              <span className="text-xs text-[#FF7A3D]">-10%</span>
            </div>
          </div>
          <div className="flex items-center justify-between py-2 px-3 rounded-xl bg-[#F2F4F3]">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#1A705C]" />
              <span className="text-sm text-[#00211A]/80">券商A 港股B(100股)</span>
            </div>
            <div className="text-right">
              <span className="text-sm font-bold text-[#00211A] tabular-nums block" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                ¥{formatMoney(tencentValueCNY)}
              </span>
              <span className="text-xs text-[#1A705C]">实时@{tencentPriceHKD}HKD</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between mt-2 px-3">
          <span className="text-xs text-[#00211A]/40">港股小计</span>
          <span className="text-sm font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ¥{formatMoney(hkStocksTotal)}
          </span>
        </div>
      </div>

      {/* 期权（实时股价计算） */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium text-[#00211A]/70">
            HSAI 美股期权 ({stockOptionList.length}笔授予)
          </p>
          <span className="text-xs text-[#FF7A3D] font-medium">${hsaiPrice}USD &times; {usdCny}</span>
        </div>

        <div className="grid grid-cols-4 gap-2 mb-3">
          {[
            { label: '总授予', value: optionTotalShares, sub: '股' },
            { label: '已归属', value: optionTotalVested, sub: `${((optionTotalVested / optionTotalShares) * 100).toFixed(0)}%` },
            { label: '未归属', value: optionTotalUnvested, sub: `${((optionTotalUnvested / optionTotalShares) * 100).toFixed(0)}%` },
            { label: '已行权', value: optionTotalExercised, sub: '股' },
          ].map((item) => (
            <div key={item.label} className="text-center p-2 rounded-xl bg-[#F2F4F3]">
              <p className="text-xs text-[#00211A]/40">{item.label}</p>
              <p className="text-sm font-bold text-[#00211A] tabular-nums">{item.value.toLocaleString()}</p>
              <p className="text-xs text-[#00211A]/40">{item.sub}</p>
            </div>
          ))}
        </div>

        <div className="space-y-1">
          {stockOptionList.map((opt) => {
            const mvUSD = optionMarketValue(opt);
            const mvCNY = mvUSD * usdCny;
            const spread = hsaiPrice - opt.strikePrice;
            return (
              <div key={opt.grantId} className="group">
                <div className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-[#F2F4F3] transition-colors duration-200 cursor-pointer"
                  onClick={() => setExpandedGrant(expandedGrant === opt.grantId ? null : opt.grantId)}>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#00211A]">授予 #{opt.grantId}</span>
                      <span className="text-xs text-[#00211A]/30">{opt.grantDate}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-[#00211A]/30">行权价 ${opt.strikePrice.toFixed(2)} &middot; 价差 ${spread.toFixed(2)}</span>
                      <span className="text-xs text-[#1A705C]">{opt.vested.toLocaleString()}股已归属</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 ml-3">
                    <p className="text-sm font-bold text-[#083C2F] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                      ¥{formatMoney(mvCNY)}
                    </p>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-[#00211A]/20 flex-shrink-0 ml-2 transition-transform duration-200 ${expandedGrant === opt.grantId ? 'rotate-90' : ''}`} />
                </div>
                {expandedGrant === opt.grantId && (
                  <div className="px-3 pb-3 pt-1">
                    <div className="grid grid-cols-3 gap-2 mb-2">
                      {[
                        { label: '可行权', value: opt.exercisable },
                        { label: '已行权', value: opt.exercised },
                        { label: '未归属', value: opt.unvested },
                      ].map((item) => (
                        <div key={item.label} className="text-center p-2 rounded-lg bg-[#F2F4F3]">
                          <p className="text-xs text-[#00211A]/40">{item.label}</p>
                          <p className="text-sm font-bold text-[#00211A]">{item.value}</p>
                        </div>
                      ))}
                    </div>
                    {opt.vestingSchedule.length > 0 && (
                      <div>
                        <p className="text-xs text-[#00211A]/40 mb-1">归属明细</p>
                        {opt.vestingSchedule.map((v, i) => (
                          <div key={i} className="flex items-center justify-between py-1 border-b border-[#F2F4F3] last:border-0">
                            <span className="text-xs text-[#00211A]/60">{v.date}</span>
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-medium">{v.shares}股</span>
                              <span className={`text-xs ${v.exercisable > 0 ? 'text-[#1A705C]' : 'text-[#00211A]/30'}`}>
                                {v.exercisable > 0 ? '可行权' : '待解锁'}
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
    </div>
  );
};

export default EquityPortfolio;
