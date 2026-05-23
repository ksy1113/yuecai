import React from 'react';
import { Landmark } from 'lucide-react';
import { realEstateList, totalRealEstateValue } from '@/data/assets';

const formatMoney = (num: number): string =>
  new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num);

const RealEstateCard: React.FC = () => (
  <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-[#1A705C]/10 flex items-center justify-center">
          <Landmark className="w-6 h-6 text-[#1A705C]" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#00211A]">房产</h3>
          <p className="text-sm text-[#00211A]/40">{realEstateList.length}套房产</p>
        </div>
      </div>
      <span className="text-xs text-[#00211A]/30">按二手行情估算</span>
    </div>

    <div className="space-y-4">
      {realEstateList.map((house) => (
        <div key={house.id} className="p-4 rounded-xl bg-[#F2F4F3]">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-semibold text-[#00211A]">{house.address}</p>
            {house.hasMortgage && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#FF7A3D]/10 text-[#FF7A3D]">有贷款</span>
            )}
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-[#00211A]/40">{house.area}㎡</span>
            <span className="text-xs text-[#00211A]/40">{house.yearBuilt}年建</span>
          </div>
          <p className="text-xl font-bold text-[#00211A] tabular-nums mt-2" style={{ fontFamily: "'Roboto Mono', monospace" }}>
            ¥{formatMoney(house.estimatedValue)}
          </p>
          <p className="text-xs text-[#00211A]/30 mt-1">{house.note}</p>
        </div>
      ))}
    </div>

    <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#F2F4F3]">
      <span className="text-sm text-[#00211A]/40">房产合计</span>
      <span className="text-lg font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
        ¥{formatMoney(totalRealEstateValue)}
      </span>
    </div>
  </div>
);

export default RealEstateCard;
