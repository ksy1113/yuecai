import React from 'react';
import { TrendingUp, TrendingDown, Eye, Newspaper, Target, Clock } from 'lucide-react';
import { trackedStocks } from '@/data/assets';
import { DATA_UPDATE_DATE } from '@/config';

const StockInsights: React.FC = () => {
  return (
    <section
      id="stocks"
      className="relative w-full py-24 lg:py-40"
      style={{ backgroundColor: '#F2F4F3' }}
    >
      <div className="w-full px-6 lg:px-12 max-w-7xl mx-auto">
        {/* 区域标题 */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#FF7A3D] flex items-center justify-center">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm text-[#00211A]/40 font-medium">基金经理洞察</span>
          </div>
          <h2
            className="text-3xl lg:text-4xl font-bold text-[#00211A] mb-4 tracking-tight"
            style={{
              fontFamily: "'Playfair Display', 'Source Han Serif CN', serif",
              letterSpacing: '-0.02em',
            }}
          >
            股票洞察
          </h2>
          <p className="text-sm text-[#00211A]/40">
            {trackedStocks.map((s) => `${s.ticker} · `).join('')} — 每日跟踪市场表现与关键事件
          </p>
        </div>

        {/* 股票卡片网格 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {trackedStocks.map((stock) => {
            const isUp =
              (stock.priceUSD > 0 ? stock.priceUSD > stock.prevClose : (stock as any).priceCNY > (stock as any).priceCNY * 0.99);
            const week52Range = stock.week52High - stock.week52Low;
            const week52Position =
              stock.priceUSD > 0
                ? ((stock.priceUSD - stock.week52Low) / week52Range) * 100
                : (((stock as any).priceCNY - stock.week52Low * (stock.ticker === '0700.HK' ? 0.92 : 1)) / week52Range) * 100;

            return (
              <div
                key={stock.ticker}
                className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
              >
                {/* 股票标题 */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold text-[#00211A]">{stock.ticker}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-[#F2F4F3] text-[#00211A]/50">
                        {stock.exchange}
                      </span>
                    </div>
                    <p className="text-sm text-[#00211A]/40">{stock.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                      {stock.priceUSD > 0 ? `$${stock.priceUSD}` : `¥${(stock as any).priceCNY?.toFixed(2) || '0.00'}`}
                    </p>
                    <div className="flex items-center gap-1 justify-end">
                      {isUp ? (
                        <TrendingUp className="w-3 h-3 text-[#1A705C]" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-[#FF7A3D]" />
                      )}
                      <span className={`text-xs ${isUp ? 'text-[#1A705C]' : 'text-[#FF7A3D]'}`}>
                        {stock.prevClose > 0
                          ? `${(((stock.priceUSD || (stock as any).priceCNY) - stock.prevClose) / stock.prevClose * 100).toFixed(2)}%`
                          : '0.00%'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 52周位置指示器 */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-[#00211A]/40">52周区间</span>
                    <span className="text-xs text-[#00211A]/40">
                      {stock.exchange === 'NASDAQ' ? '$' : '¥'}
                      {stock.week52Low} - {stock.week52High}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F2F4F3] overflow-hidden relative">
                    <div
                      className="absolute h-full rounded-full"
                      style={{
                        width: `${Math.min(100, Math.max(0, week52Position))}%`,
                        backgroundColor: isUp ? '#1A705C' : '#FF7A3D',
                      }}
                    />
                    <div
                      className="absolute w-3 h-3 rounded-full bg-white border-2 top-1/2 -translate-y-1/2"
                      style={{
                        left: `${Math.min(100, Math.max(0, week52Position))}%`,
                        borderColor: isUp ? '#1A705C' : '#FF7A3D',
                        transform: `translate(-50%, -50%)`,
                      }}
                    />
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-[10px] text-[#00211A]/30">低</span>
                    <span className="text-[10px] text-[#00211A]/30">高</span>
                  </div>
                </div>

                {/* 关键指标 */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-[#F2F4F3]">
                    <p className="text-[10px] text-[#00211A]/40 mb-1">市盈率</p>
                    <p className="text-sm font-bold text-[#00211A]">{stock.pe}x</p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F2F4F3]">
                    <p className="text-[10px] text-[#00211A]/40 mb-1">市值</p>
                    <p className="text-sm font-bold text-[#00211A]">{stock.marketCap}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F2F4F3]">
                    <div className="flex items-center gap-1 mb-1">
                      <Target className="w-3 h-3 text-[#FF7A3D]" />
                      <p className="text-[10px] text-[#00211A]/40">分析师目标</p>
                    </div>
                    <p className="text-sm font-bold text-[#FF7A3D]">
                      {stock.exchange === 'NASDAQ' ? '$' : '¥'}
                      {stock.analystTarget}
                    </p>
                    <p className="text-[10px] text-[#1A705C]">
                      +{((stock.analystTarget / (stock.priceUSD || (stock as any).priceCNY || 1) - 1) * 100).toFixed(0)}% 空间
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F2F4F3]">
                    <p className="text-[10px] text-[#00211A]/40 mb-1">评级 ({stock.analystCount}家)</p>
                    <p className="text-sm font-bold text-[#1A705C]">{stock.analystRating}</p>
                  </div>
                </div>

                {/* AI 洞察 */}
                <div className="mb-6 p-4 rounded-xl bg-[#083C2F]/5 border border-[#083C2F]/10">
                  <p className="text-xs text-[#00211A]/70 leading-relaxed">{stock.insight}</p>
                </div>

                {/* 新闻 */}
                <div>
                  <div className="flex items-center gap-1.5 mb-3">
                    <Newspaper className="w-3.5 h-3.5 text-[#00211A]/40" />
                    <span className="text-xs text-[#00211A]/40">近期要闻</span>
                  </div>
                  <div className="space-y-2">
                    {stock.news.map((n, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <div className="w-1 h-1 rounded-full bg-[#FF7A3D] mt-1.5 flex-shrink-0" />
                        <p className="text-xs text-[#00211A]/60 leading-relaxed">{n}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 更新日期 */}
        <div className="mt-8 flex items-center gap-2 justify-center">
          <Clock className="w-3.5 h-3.5 text-[#00211A]/30" />
          <span className="text-xs text-[#00211A]/30">数据截至 {DATA_UPDATE_DATE}，仅供参考不构成投资建议</span>
        </div>
      </div>
    </section>
  );
};

export default StockInsights;
