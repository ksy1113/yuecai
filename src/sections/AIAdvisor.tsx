import React, { useState } from 'react';
import {
  TrendingUp, Shield, Target, PieChart, AlertTriangle,
  Lightbulb, ChevronDown, ChevronUp, CheckCircle2
} from 'lucide-react';
import { calculateAdvisor } from '@/data/advisor';
import { totalLiabilities, netAssets, totalMonthlyPayment, income, calcOptionMarketValueUSD } from '@/data/assets';
import { useDataEdit } from '@/contexts/DataEditContext';

const formatMoney = (n: number) =>
  new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);

const iconMap: Record<string, any> = {
  TrendingUp, Shield, Target, PieChart, AlertTriangle, Lightbulb,
};

const AIAdvisor: React.FC = () => {
  const { reference } = useDataEdit();
  const optionMarketValueCNY = calcOptionMarketValueUSD(reference.stockAPriceUSD) * reference.usdCny;

  // 用实时期权市值计算所有分析数据
  const { assetAllocation, analysisItems, recommendations } = calculateAdvisor(optionMarketValueCNY);
  const totalAssetForAlloc = assetAllocation.reduce((s, a) => s + a.value, 0);

  const [expandedAnalysis, setExpandedAnalysis] = useState<string | null>(null);
  const [showAllocations, setShowAllocations] = useState(false);

  return (
    <section id="advisor" className="relative w-full py-24 lg:py-40" style={{ backgroundColor: '#F2F4F3' }}>
      <div className="w-full px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#083C2F] flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm text-[#00211A]/40 font-medium">AI 投资顾问</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#00211A] mb-4 tracking-tight"
            style={{ fontFamily: "'Playfair Display', 'Source Han Serif CN', serif", letterSpacing: '-0.02em' }}>
            资产配置诊断
          </h1>
          <p className="text-[#00211A]/50 text-base max-w-lg">
            模拟20年投资经验、稳健略偏激进风格、目标年化收益5%
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* 左侧：资产分布 */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm">
              <h3 className="text-lg font-bold text-[#00211A] mb-6">当前资产分布</h3>

              <div className="relative w-48 h-48 mx-auto mb-6">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  {(() => {
                    let cumulative = 0;
                    const circumference = 2 * Math.PI * 40;
                    return assetAllocation.map((slice) => {
                      const pct = slice.value / totalAssetForAlloc;
                      const dashLength = pct * circumference;
                      const gapLength = circumference - dashLength;
                      const offset = cumulative * circumference;
                      cumulative += pct;
                      return (
                        <circle key={slice.name} cx="50" cy="50" r="40" fill="none" stroke={slice.color}
                          strokeWidth="12" strokeDasharray={`${dashLength} ${gapLength}`} strokeDashoffset={-offset} />
                      );
                    });
                  })()}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                    ¥{formatMoney(totalAssetForAlloc / 10000)}
                  </span>
                  <span className="text-xs text-[#00211A]/40">万元</span>
                </div>
              </div>

              <div className="space-y-2">
                {assetAllocation.map((item) => {
                  const pct = ((item.value / totalAssetForAlloc) * 100).toFixed(1);
                  if (+pct < 0.5) return null;
                  return (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-xs text-[#00211A]/60">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-[#00211A]/40">{pct}%</span>
                        <span className="text-xs font-medium text-[#00211A] tabular-nums w-16 text-right">
                          ¥{formatMoney(item.value / 10000)}万
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button onClick={() => setShowAllocations(!showAllocations)}
                className="w-full mt-6 py-2.5 text-xs text-[#083C2F] font-medium border border-[#083C2F]/20 rounded-xl hover:bg-[#083C2F]/5 transition-colors flex items-center justify-center gap-1">
                {showAllocations ? '收起' : '查看推荐配置对比'}
                {showAllocations ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>

              {showAllocations && (
                <div className="mt-4 space-y-3 pt-4 border-t border-[#F2F4F3]">
                  <p className="text-xs text-[#00211A]/40 mb-2">推荐配置（稳进略偏激进 · 目标5%年化）</p>
                  {assetAllocation.map((item) => {
                    const currentPct = (item.currentPct * 100).toFixed(0);
                    const diff = (item.recommended * 100) - +currentPct;
                    return (
                      <div key={item.name} className="flex items-center justify-between">
                        <span className="text-xs text-[#00211A]/60">{item.name}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-1.5 rounded-full bg-[#F2F4F3] overflow-hidden">
                            <div className="h-full rounded-full transition-all"
                              style={{ width: `${Math.min(item.recommended * 300, 100)}%`,
                                backgroundColor: diff > 0 ? '#1A705C' : diff < 0 ? '#FF7A3D' : '#B9C9C5' }} />
                          </div>
                          <span className="text-xs font-medium tabular-nums w-8 text-right">{(item.recommended * 100).toFixed(0)}%</span>
                          {diff > 0 && <span className="text-[10px] text-[#1A705C]">+{diff}%</span>}
                          {diff < 0 && <span className="text-[10px] text-[#FF7A3D]">{diff}%</span>}
                          {diff === 0 && <CheckCircle2 className="w-3 h-3 text-[#1A705C]" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* 右侧：诊断分析 */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <p className="text-xs text-[#00211A]/40 mb-1">净资产</p>
                <p className="text-xl font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                  ¥{formatMoney(Math.abs(netAssets))}
                </p>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <p className="text-xs text-[#00211A]/40 mb-1">负债率</p>
                <p className="text-xl font-bold text-[#FF7A3D] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                  {((totalLiabilities / totalAssetForAlloc) * 100).toFixed(0)}%
                </p>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <p className="text-xs text-[#00211A]/40 mb-1">月供/收入比</p>
                <p className="text-xl font-bold text-[#1A705C] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                  {((totalMonthlyPayment / income.monthlyNet) * 100).toFixed(0)}%
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {analysisItems.map((item) => {
                const Icon = iconMap[item.icon] || Lightbulb;
                const isExpanded = expandedAnalysis === item.title;
                const statusColor = item.status === 'positive' ? '#1A705C' : item.status === 'warning' ? '#FF7A3D' : '#083C2F';
                return (
                  <div key={item.title} className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer"
                    onClick={() => setExpandedAnalysis(isExpanded ? null : item.title)}>
                    <div className="flex items-center gap-4 p-5">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${statusColor}10` }}>
                        <Icon className="w-5 h-5" style={{ color: statusColor }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-[#00211A]">{item.title}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                            style={{ backgroundColor: `${statusColor}15`, color: statusColor }}>
                            {item.status === 'positive' ? '健康' : item.status === 'warning' ? '关注' : '建议'}
                          </span>
                        </div>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-[#00211A]/20 flex-shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </div>
                    {isExpanded && (
                      <div className="px-5 pb-5 pt-0">
                        <p className="text-sm text-[#00211A]/60 leading-relaxed pl-14">{item.detail}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm">
              <h3 className="text-lg font-bold text-[#00211A] mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-[#083C2F]" />
                行动建议清单
              </h3>
              <div className="space-y-3">
                {recommendations.map((rec, i) => {
                  const priorityColor = rec.priority === '高' ? '#FF7A3D' : rec.priority === '中' ? '#083C2F' : '#B9C9C5';
                  return (
                    <div key={i} className="flex items-start gap-3 py-3 border-b border-[#F2F4F3] last:border-0">
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-medium flex-shrink-0 mt-0.5"
                        style={{ backgroundColor: `${priorityColor}15`, color: priorityColor }}>
                        {rec.priority}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-[#00211A]">{rec.action}</p>
                        <p className="text-xs text-[#00211A]/40 mt-0.5">{rec.rationale}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAdvisor;
