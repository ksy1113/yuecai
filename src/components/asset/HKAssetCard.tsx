import React from 'react';
import { Landmark, TrendingUp } from 'lucide-react';
import { FX_RATES, assetAccounts, totalCashHK, totalCashBroker } from '@/data/assets';

const formatMoney = (num: number): string =>
  new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num);

const HKAssetCard: React.FC = () => {
  // 获取海外现金账户
  const hkCashAccounts = assetAccounts.filter(
    (a) => a.type === 'cash' && a.region === 'hk'
  );

  // 获取港股持仓
  const hkStockAccounts = assetAccounts.filter(
    (a) => a.type === 'stock' && a.region === 'hk'
  );

  const hkTotalValue = [...hkCashAccounts, ...hkStockAccounts].reduce(
    (s, a) => s + a.balance,
    0
  );

  return (
    <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#083C2F]/10 flex items-center justify-center">
            <Landmark className="w-6 h-6 text-[#083C2F]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#00211A]">香港资产</h3>
            <p className="text-sm text-[#00211A]/40">已按汇率换算为CNY</p>
          </div>
        </div>
        <span className="text-xs text-[#00211A]/30">1HKD≈{FX_RATES.HKD_CNY}CNY</span>
      </div>

      {/* 现金部分 */}
      <div className="mb-4">
        <p className="text-xs text-[#00211A]/40 mb-2 font-medium">现金部分</p>
        <div className="space-y-2">
          {hkCashAccounts.map((account) => (
            <div key={account.id} className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#F2F4F3]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#1A705C]" />
                <span className="text-sm text-[#00211A]/70">{account.bank}</span>
                <span className="text-xs text-[#00211A]/30">
                  {account.cashSubType === 'broker_cash' ? '(证券现金)' : '(储蓄)'}
                </span>
              </div>
              <span className="text-sm font-semibold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                ¥{formatMoney(account.balance)}
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between mt-2 px-3">
          <span className="text-xs text-[#00211A]/40">现金小计</span>
          <span className="text-sm font-bold text-[#1A705C] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ¥{formatMoney(totalCashHK + totalCashBroker)}
          </span>
        </div>
      </div>

      {/* 持仓部分 */}
      <div>
        <p className="text-xs text-[#00211A]/40 mb-2 font-medium">股票持仓</p>
        <div className="space-y-2">
          {hkStockAccounts.map((account) => (
            <div key={account.id} className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#F2F4F3]">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-3 h-3 text-[#FF7A3D]" />
                <span className="text-sm text-[#00211A]/70">{account.name}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold text-[#00211A] tabular-nums block" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                  ¥{formatMoney(account.balance)}
                </span>
                {account.changePercent !== 0 && (
                  <span className={`text-xs ${account.changePercent >= 0 ? 'text-[#1A705C]' : 'text-[#FF7A3D]'}`}>
                    {account.changePercent >= 0 ? '+' : ''}{account.changePercent.toFixed(2)}%
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#F2F4F3]">
        <span className="text-sm text-[#00211A]/40">香港资产合计</span>
        <span className="text-lg font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
          ¥{formatMoney(hkTotalValue)}
        </span>
      </div>
    </div>
  );
};

export default HKAssetCard;
