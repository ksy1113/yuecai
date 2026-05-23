import React from 'react';
import { Wallet, Globe, Building2 } from 'lucide-react';
import {
  assetAccounts,
  totalCash,
  totalCashCN,
  totalCashHK,
  totalCashBroker,
} from '@/data/assets';

const formatMoney = (num: number): string =>
  new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num);

const BankAccountsList: React.FC = () => {
  // 获取所有现金账户
  const cashAccounts = assetAccounts.filter((a) => a.type === 'cash');

  // 按地区分组
  const cnAccounts = cashAccounts.filter((a) => a.region === 'cn');
  const hkAccounts = cashAccounts.filter((a) => a.region === 'hk');

  return (
    <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-[#00211A]">现金资产</h3>
        <span className="text-sm text-[#00211A]/40">{cashAccounts.length} 个账户</span>
      </div>

      {/* 现金汇总 */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="text-center p-3 rounded-xl bg-[#F2F4F3]">
          <p className="text-xs text-[#00211A]/40 mb-1">大陆现金</p>
          <p className="text-base font-bold text-[#1A705C] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ¥{formatMoney(totalCashCN)}
          </p>
        </div>
        <div className="text-center p-3 rounded-xl bg-[#F2F4F3]">
          <p className="text-xs text-[#00211A]/40 mb-1">海外现金</p>
          <p className="text-base font-bold text-[#083C2F] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ¥{formatMoney(totalCashHK)}
          </p>
        </div>
        <div className="text-center p-3 rounded-xl bg-[#F2F4F3]">
          <p className="text-xs text-[#00211A]/40 mb-1">证券现金</p>
          <p className="text-base font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ¥{formatMoney(totalCashBroker)}
          </p>
        </div>
      </div>

      {/* 大陆现金 */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-3">
          <Building2 className="w-4 h-4 text-[#1A705C]" />
          <span className="text-sm font-medium text-[#00211A]/70">大陆银行活期（人民币）</span>
        </div>
        <div className="space-y-2">
          {cnAccounts.map((account) => (
            <div
              key={account.id}
              className="flex items-center justify-between py-3 px-4 rounded-xl hover:bg-[#F2F4F3] transition-colors duration-200"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1A705C]/10 flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-[#1A705C]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#00211A]">{account.bank}</p>
                  <p className="text-xs text-[#00211A]/40">
                    {account.name}
                    {account.cashSubType === 'broker_cash' ? ' · 证券现金' : ''}
                  </p>
                </div>
              </div>
              <span
                className="text-sm font-bold text-[#00211A] tabular-nums"
                style={{ fontFamily: "'Roboto Mono', monospace" }}
              >
                ¥{formatMoney(account.balance)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 海外现金 */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Globe className="w-4 h-4 text-[#083C2F]" />
          <span className="text-sm font-medium text-[#00211A]/70">海外现金（港币/美金）</span>
        </div>
        <div className="space-y-2">
          {hkAccounts.map((account) => (
            <div
              key={account.id}
              className="flex items-center justify-between py-3 px-4 rounded-xl hover:bg-[#F2F4F3] transition-colors duration-200"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#083C2F]/10 flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-[#083C2F]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#00211A]">{account.bank}</p>
                  <p className="text-xs text-[#00211A]/40">
                    {account.name}
                    {account.cashSubType === 'broker_cash' ? ' · 可动用资金' : ' · 储蓄存款'}
                  </p>
                </div>
              </div>
              <span
                className="text-sm font-bold text-[#00211A] tabular-nums"
                style={{ fontFamily: "'Roboto Mono', monospace" }}
              >
                ¥{formatMoney(account.balance)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 现金合计 */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#F2F4F3]">
        <span className="text-sm text-[#00211A]/40">现金资产合计</span>
        <span
          className="text-xl font-bold text-[#00211A] tabular-nums"
          style={{ fontFamily: "'Roboto Mono', monospace" }}
        >
          ¥{formatMoney(totalCash)}
        </span>
      </div>
    </div>
  );
};

export default BankAccountsList;
