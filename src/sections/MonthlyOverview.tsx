import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Wallet, ArrowRight } from 'lucide-react';
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber';
import {
  totalAssets,
  totalCash,
  totalWealth,
  totalFunds,
  totalStocks,
  totalLiabilities,
  totalMonthlyPayment,
  income,
  monthlyNetIncome,
  thisMonthExpense,
  thisMonthBalance,
  savingsRate,
  familyIncome,
} from '@/data/assets';

// 资产分布环形图数据
const assetDistribution = [
  { name: '流动资金', value: totalCash, color: '#1A705C' },
  { name: '稳健理财', value: totalWealth, color: '#083C2F' },
  { name: '基金配置', value: totalFunds, color: '#B9C9C5' },
  { name: '风险配置', value: totalStocks, color: '#FF7A3D' },
];

// 格式化金额
const formatMoney = (num: number): string => {
  return new Intl.NumberFormat('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
};

// 格式化大额金额（万元）
const formatWan = (num: number): string => {
  return (num / 10000).toFixed(2);
};

/**
 * 收入总览卡片
 */
const IncomeCard: React.FC = () => {
  const familyMonthlyGross = income.monthlyGross + familyIncome.monthlyGross;
  const familyMonthlyNet = income.monthlyNet + familyIncome.monthlyNet;
  const animatedGross = useAnimatedNumber(familyMonthlyGross);
  const animatedNet = useAnimatedNumber(Math.round(familyMonthlyNet));

  return (
    <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <span className="text-sm text-[#00211A]/60 font-medium">家庭月度收入</span>
        <div className="w-8 h-8 rounded-full bg-[#1A705C]/10 flex items-center justify-center">
          <TrendingUp className="w-4 h-4 text-[#1A705C]" />
        </div>
      </div>

      <div className="mb-2">
        <span
          className="text-3xl lg:text-4xl font-bold text-[#00211A] tabular-nums"
          style={{ fontFamily: "'Roboto Mono', 'Oxygen Mono', monospace" }}
        >
          ¥{new Intl.NumberFormat('zh-CN').format(animatedGross)}
        </span>
        <span className="text-sm text-[#00211A]/40 ml-2">税前</span>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <span className="text-sm text-[#00211A]/60">家庭税后到手 ≈ ¥{new Intl.NumberFormat('zh-CN').format(animatedNet)}</span>
      </div>

      {/* 收入构成 - 本人 */}
      <div className="mb-2">
        <p className="text-xs text-[#00211A]/30 mb-1.5">本人</p>
        <div className="flex items-center justify-between py-1.5 px-3 rounded-lg bg-[#F2F4F3]">
          <span className="text-xs text-[#00211A]/50">税前 ¥{formatMoney(income.monthlyGross)}</span>
          <span className="text-xs font-semibold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            税后 ¥{formatMoney(income.monthlyNet)}
          </span>
        </div>
      </div>

      {/* 收入构成 - 家庭成员 */}
      <div className="mb-2">
        <p className="text-xs text-[#00211A]/30 mb-1.5">家庭成员</p>
        <div className="flex items-center justify-between py-1.5 px-3 rounded-lg bg-[#F2F4F3]">
          <span className="text-xs text-[#00211A]/50">税前 ¥{formatMoney(familyIncome.monthlyGross)}</span>
          <span className="text-xs font-semibold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            税后 ¥{formatMoney(familyIncome.monthlyNet)}
          </span>
        </div>
      </div>

      {/* 公积金 + 月均现金流 */}
      <div className="space-y-2 mt-2">
        <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#F2F4F3]">
          <span className="text-xs text-[#00211A]/50">公积金(夫妻)</span>
          <span className="text-xs font-semibold text-[#1A705C] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            +¥{formatMoney(income.providentFundMonthly)}
          </span>
        </div>
        <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#1A705C]/10">
          <span className="text-xs text-[#1A705C] font-medium">家庭月均现金流</span>
          <span className="text-xs font-bold text-[#1A705C] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ≈¥{formatMoney(monthlyNetIncome)}
          </span>
        </div>
      </div>

      <div className="mt-auto pt-3 border-t border-[#F2F4F3]">
        <p className="text-xs text-[#00211A]/30">{income.employer} &middot; 家庭成员{familyIncome.monthsPerYear}薪</p>
      </div>
    </div>
  );
};

/**
 * 资产沉淀卡片
 */
const AssetCard: React.FC = () => {
  const animatedAssets = useAnimatedNumber(Math.round(totalAssets));

  return (
    <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <span className="text-sm text-[#00211A]/60 font-medium">净资产</span>
        <div className="w-8 h-8 rounded-full bg-[#1A705C]/10 flex items-center justify-center">
          <Wallet className="w-4 h-4 text-[#1A705C]" />
        </div>
      </div>

      <div className="mb-2">
        <span
          className="text-3xl lg:text-4xl font-bold text-[#00211A] tabular-nums"
          style={{ fontFamily: "'Roboto Mono', 'Oxygen Mono', monospace" }}
        >
          ¥{new Intl.NumberFormat('zh-CN').format(animatedAssets)}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-6">
        <span className="text-xs text-[#00211A]/40">≈ {formatWan(totalAssets)} 万元</span>
        <span className="text-xs font-medium text-[#00211A]/40">| 负债 {formatWan(totalLiabilities)}万</span>
      </div>

      {/* 环形图 */}
      <div className="flex-1 flex items-center justify-center min-h-[140px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={assetDistribution}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={65}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {assetDistribution.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* 图例 */}
      <div className="grid grid-cols-2 gap-2 mt-4">
        {assetDistribution.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs text-[#00211A]/50">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * 本月结余卡片
 */
const BalanceCard: React.FC = () => {
  const animatedBalance = useAnimatedNumber(thisMonthBalance);

  return (
    <div
      className="rounded-2xl p-6 lg:p-8 h-full flex flex-col justify-between"
      style={{ backgroundColor: '#083C2F' }}
    >
      <div>
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm text-white/60 font-medium">家庭本月结余</span>
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-[#B9C9C5]" />
          </div>
        </div>

        <div className="mb-2">
          <span
            className="text-3xl lg:text-4xl font-bold text-white tabular-nums"
            style={{ fontFamily: "'Roboto Mono', 'Oxygen Mono', monospace" }}
          >
            ¥{new Intl.NumberFormat('zh-CN').format(animatedBalance)}
          </span>
        </div>

        <div className="flex items-center gap-3 mb-8">
          <span className="text-sm text-white/50">结余率</span>
          <span
            className="text-2xl font-bold text-[#B9C9C5] tabular-nums"
            style={{ fontFamily: "'Roboto Mono', 'Oxygen Mono', monospace" }}
          >
            {savingsRate}%
          </span>
        </div>
      </div>

      {/* 收支概览 */}
      <div className="space-y-4">
        <div className="flex justify-between items-center py-3 border-b border-white/10">
          <span className="text-sm text-white/60">家庭月到手收入</span>
          <span
            className="text-sm font-semibold text-white tabular-nums"
            style={{ fontFamily: "'Roboto Mono', monospace" }}
          >
            +¥{formatMoney(monthlyNetIncome)}
          </span>
        </div>
        <div className="flex justify-between items-center py-3 border-b border-white/10">
          <span className="text-sm text-white/60">月供负债</span>
          <span
            className="text-sm font-semibold text-[#FF7A3D] tabular-nums"
            style={{ fontFamily: "'Roboto Mono', monospace" }}
          >
            -¥{formatMoney(totalMonthlyPayment)}
          </span>
        </div>
        <div className="flex justify-between items-center py-3 border-b border-white/10">
          <span className="text-sm text-white/60">本月支出</span>
          <span
            className="text-sm font-semibold text-white tabular-nums"
            style={{ fontFamily: "'Roboto Mono', monospace" }}
          >
            -¥{formatMoney(thisMonthExpense)}
          </span>
        </div>
        <div className="flex justify-between items-center py-2">
          <span className="text-sm text-white/60">总负债</span>
          <span
            className="text-sm font-semibold text-[#FF7A3D] tabular-nums"
            style={{ fontFamily: "'Roboto Mono', monospace" }}
          >
            ¥{formatWan(totalLiabilities)}万
          </span>
        </div>

        <a
          href="#assets"
          className="mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#083C2F] text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
        >
          查看资产负债
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

/**
 * MonthlyOverview - 月度资产速览
 * 三列等宽卡片网格：消费总览 / 资产沉淀 / 本月结余
 */
const MonthlyOverview: React.FC = () => {
  return (
    <section
      id="overview"
      className="relative w-full py-24 lg:py-40"
      style={{ backgroundColor: '#F2F4F3' }}
    >
      <div className="w-full px-6 lg:px-12 max-w-7xl mx-auto">
        {/* 区域标题 */}
        <div className="mb-16">
          <h2
            className="text-3xl lg:text-4xl font-bold text-[#00211A] mb-4 tracking-tight"
            style={{
              fontFamily: "'Playfair Display', 'Source Han Serif CN', serif",
              letterSpacing: '-0.02em',
            }}
          >
            月度资产速览
          </h2>
          <p className="text-[#00211A]/50 text-base max-w-lg">
            一目了然地掌握本月财务状况，追踪每一笔收支流向
          </p>
        </div>

        {/* 三列卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <IncomeCard />
          <AssetCard />
          <BalanceCard />
        </div>
      </div>
    </section>
  );
};

export default MonthlyOverview;
