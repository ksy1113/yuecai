import React from 'react';
import { Wallet } from 'lucide-react';
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber';
import { familyIncome, assetAccounts } from '@/data/assets';

const formatMoney = (num: number): string =>
  new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num);

const SpouseAssetCard: React.FC = () => {
  const animatedCash = useAnimatedNumber(
    Math.round(assetAccounts.filter((a) => a.bank?.includes('家庭成员')).reduce((s, a) => s + a.balance, 0))
  );

  return (
    <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#B9C9C5]/30 flex items-center justify-center">
            <Wallet className="w-6 h-6 text-[#083C2F]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#00211A]">家庭成员收入</h3>
            <p className="text-sm text-[#00211A]/40">家庭其他成员</p>
          </div>
        </div>
        <span className="text-xs text-[#1A705C]">已纳入家庭资产</span>
      </div>

      <div className="p-4 rounded-xl bg-[#F2F4F3] mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-[#00211A]/60">税前月薪</span>
          <span className="text-sm font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ¥{formatMoney(familyIncome.monthlyGross)}
          </span>
        </div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-[#00211A]/60">年薪结构</span>
          <span className="text-sm text-[#00211A]/80">{familyIncome.monthsPerYear}薪</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#00211A]/60">年税前</span>
          <span className="text-sm font-bold text-[#083C2F] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ¥{formatMoney(familyIncome.annualGross)}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#F2F4F3]">
        <span className="text-sm text-[#00211A]/40">家庭资产合计</span>
        <span className="text-lg font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
          ¥{new Intl.NumberFormat('zh-CN').format(animatedCash)}
        </span>
      </div>

      <div className="mt-4 p-3 rounded-lg bg-[#1A705C]/10">
        <p className="text-xs text-[#1A705C] text-center">
          家庭成员现金资产已纳入家庭总资产
        </p>
      </div>
    </div>
  );
};

export default SpouseAssetCard;
