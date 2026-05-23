import React from 'react';
import {
  Shield, TrendingUp, TrendingDown, Landmark, Wallet,
} from 'lucide-react';
import {
  totalCash, totalCashCN, totalCashHK, totalCashBroker,
  totalWealth, totalFunds, totalStocks,
  totalLiabilities, netAssets, totalMonthlyPayment, totalReceivables, totalRealEstateValue,
  loanList, income, receivableList, familyIncome,
} from '@/data/assets';

import WealthCard from '@/components/asset/WealthCard';
import RiskCard from '@/components/asset/RiskCard';
import BankAccountsList from '@/components/asset/BankAccountsList';
import RealEstateCard from '@/components/asset/RealEstateCard';
import EquityPortfolio from '@/components/asset/EquityPortfolio';

const formatMoney = (num: number): string =>
  new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num);

const AssetDetails: React.FC = () => (
  <section id="assets" className="relative w-full py-24 lg:py-40" style={{ backgroundColor: '#F2F4F3' }}>
    <div className="w-full px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* 左侧：大标题 + 概览 */}
        <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
          <div className="p-8 rounded-3xl" style={{ backgroundColor: '#083C2F' }}>
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4 leading-snug tracking-tight"
              style={{ fontFamily: "'Playfair Display', 'Source Han Serif CN', serif", letterSpacing: '-0.02em' }}>
              让每一分资产<br /><span className="text-[#B9C9C5]">都在合适的位置</span>
            </h2>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              整合大陆与香港资产，覆盖现金、理财、基金、股票、房产与贷款。
            </p>

            {/* 收入概览 - 家庭月度总收入 */}
            <div className="mb-6 p-4 rounded-xl bg-white/5">
              <p className="text-xs text-white/30 mb-2">家庭月度总收入</p>
              <p className="text-2xl font-bold text-white tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                ¥{formatMoney(income.monthlyGross + familyIncome.monthlyGross)}
              </p>
              <div className="mt-3 space-y-2">
                {/* 本人收入 */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40">本人税前</span>
                  <span className="text-xs text-white/60 tabular-nums">¥{formatMoney(income.monthlyGross)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40">本人税后</span>
                  <span className="text-xs text-[#1A705C] tabular-nums">¥{formatMoney(income.monthlyNet)}</span>
                </div>
                {/* 家庭成员收入 */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40">家庭成员税前</span>
                  <span className="text-xs text-white/60 tabular-nums">¥{formatMoney(familyIncome.monthlyGross)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40">家庭成员税后（估）</span>
                  <span className="text-xs text-[#1A705C] tabular-nums">¥{formatMoney(familyIncome.monthlyNet)}</span>
                </div>
                {/* 公积金 */}
                <div className="flex items-center justify-between pt-1 border-t border-white/10">
                  <span className="text-xs text-white/40">家庭公积金</span>
                  <span className="text-xs text-[#B9C9C5] tabular-nums">+¥{formatMoney(income.providentFundMonthly)}</span>
                </div>
              </div>
              <p className="text-xs text-white/30 mt-3">本人年终奖 ¥{formatMoney(income.annualBonusMin)}-{formatMoney(income.annualBonusMax)} &middot; 家庭成员13薪</p>
            </div>

            {/* 资产概览 - 按大类规整 */}
            <div className="space-y-1.5">
              {[
                { icon: Shield, label: '房产', value: totalRealEstateValue },
                { icon: Landmark, label: '现金资产', value: totalCash },
                { icon: Shield, label: '稳健理财', value: totalWealth },
                { icon: TrendingUp, label: '权益投资', value: totalFunds + totalStocks },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-1.5 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-[#B9C9C5]" />
                    <span className="text-sm text-white/60">{item.label}</span>
                  </div>
                  <span className="text-sm font-semibold text-white tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                    ¥{formatMoney(item.value)}
                  </span>
                </div>
              ))}
              {/* 现金细分 */}
              <div className="py-1.5 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Landmark className="w-4 h-4 text-[#B9C9C5]" />
                    <span className="text-sm text-white/60">现金资产</span>
                  </div>
                  <span className="text-sm font-bold text-white tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                    ¥{formatMoney(totalCash)}
                  </span>
                </div>
                <div className="mt-1 ml-6 space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/40">大陆活期</span>
                    <span className="text-xs text-white/60 tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>¥{formatMoney(totalCashCN)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/40">海外活期</span>
                    <span className="text-xs text-white/60 tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>¥{formatMoney(totalCashHK)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/40">证券现金</span>
                    <span className="text-xs text-white/60 tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>¥{formatMoney(totalCashBroker)}</span>
                  </div>
                </div>
              </div>
              {/* 债权 + 负债 + 净资产 */}
              {[
                { icon: Wallet, label: '对外债权', value: totalReceivables },
                { icon: TrendingDown, label: '总负债', value: totalLiabilities, color: '#FF7A3D' },
                { icon: Wallet, label: '净资产', value: Math.abs(netAssets), color: netAssets >= 0 ? '#B9C9C5' : '#FF7A3D' },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-1.5 border-b border-white/10 last:border-0">
                  <div className="flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-[#B9C9C5]" />
                    <span className="text-sm text-white/60">{item.label}</span>
                  </div>
                  <span className="text-sm font-semibold tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace", color: item.color || '#fff' }}>
                    {item.label === '总负债' ? '-' : ''}¥{formatMoney(item.value)}
                  </span>
                </div>
              ))}
            </div>

            {/* 月供概览 */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="text-xs text-white/40 mb-3">月供汇总 ({loanList.length}笔贷款)</p>
              {loanList.map((loan) => (
                <div key={loan.id} className="flex items-center justify-between py-1.5">
                  <span className="text-xs text-white/50">{loan.bank}{loan.type === 'mortgage' ? '·房贷' : loan.type === 'car' ? '·车贷' : ''}</span>
                  <span className="text-xs font-medium text-white/70 tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                    ¥{formatMoney(loan.monthlyPayment)}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between pt-2 border-t border-white/10 mt-2">
                <span className="text-xs text-white/60 font-medium">月供合计</span>
                <span className="text-sm font-bold text-[#FF7A3D] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                  ¥{formatMoney(totalMonthlyPayment)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 右侧：资产卡片列表 - 按大类规整 */}
        <div className="lg:col-span-8 space-y-6">
          {/* 1. 现金资产（全部现金统一） */}
          <BankAccountsList />

          {/* 2. 投资理财（稳健理财 + 风险分析） */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <WealthCard />
            <RiskCard />
          </div>

          {/* 3. 权益投资（基金 + 港股 + 期权 统一板块） */}
          <EquityPortfolio />

          {/* 6. 房产 */}
          <RealEstateCard />

          {/* 7. 债权 */}
          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#00211A]">对外债权</h3>
              <span className="text-sm text-[#00211A]/40">{receivableList.length} 笔</span>
            </div>
            <div className="space-y-2">
              {receivableList.map((r) => (
                <div key={r.id} className="flex items-center justify-between py-3 px-4 rounded-xl bg-[#F2F4F3]">
                  <div>
                    <p className="text-sm font-semibold text-[#00211A]">{r.debtor} <span className="text-xs text-[#00211A]/40">({r.relation})</span></p>
                    <p className="text-xs text-[#00211A]/40">{r.note}</p>
                  </div>
                  <span className="text-sm font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                    ¥{formatMoney(r.amount)}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#F2F4F3]">
              <span className="text-sm text-[#00211A]/40">债权合计</span>
              <span className="text-lg font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                ¥{formatMoney(totalReceivables)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AssetDetails;
