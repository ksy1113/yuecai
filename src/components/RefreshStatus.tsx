import React, { useState, useEffect } from 'react';
import { RefreshCw, Clock, AlertCircle } from 'lucide-react';
import {
  defaultRefreshRecord,
  loadPriceRecord,
  savePriceRecord,
  refreshPrices,
  shouldRefresh,
  type PriceRefreshRecord,
} from '@/data/prices';

const RefreshStatus: React.FC = () => {
  const [record, setRecord] = useState<PriceRefreshRecord>(defaultRefreshRecord);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const saved = loadPriceRecord();
    if (saved) {
      setRecord(saved);
    }

    // 如果页面打开时检测到需要刷新，自动触发
    if (shouldRefresh()) {
      handleRefresh();
    }
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      const newRecord = await refreshPrices();
      setRecord(newRecord);
      savePriceRecord(newRecord);
    } catch {
      // 刷新失败保持原值
    } finally {
      setIsRefreshing(false);
    }
  };

  const formatDate = (iso: string) => {
    if (!iso) return '--';
    const d = new Date(iso);
    return d.toLocaleString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // 计算距下次刷新还有多久
  const getTimeUntilNext = () => {
    const next = new Date(record.nextRefreshDate);
    const now = new Date();
    const diff = next.getTime() - now.getTime();
    if (diff <= 0) return '已到期';
    const hours = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    return `${hours}小时${mins}分`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* 展开状态 */}
      {expanded && (
        <div className="mb-3 bg-white rounded-2xl shadow-lg p-5 w-72 border border-[#B9C9C5]/30">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-bold text-[#00211A]">价格刷新状态</h4>
            <button
              onClick={() => setExpanded(false)}
              className="text-[#00211A]/30 hover:text-[#00211A] text-xs"
            >
              收起
            </button>
          </div>

          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#00211A]/50 flex items-center gap-1.5">
                <Clock className="w-3 h-3" />
                上次刷新
              </span>
              <span className="text-xs text-[#00211A] tabular-nums">
                {formatDate(record.lastRefreshDate)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#00211A]/50 flex items-center gap-1.5">
                <Clock className="w-3 h-3" />
                下次刷新
              </span>
              <span className="text-xs text-[#00211A] tabular-nums">
                {formatDate(record.nextRefreshDate)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#00211A]/50">距下次</span>
              <span className="text-xs font-medium text-[#083C2F] tabular-nums">
                {getTimeUntilNext()}
              </span>
            </div>
          </div>

          {/* 当前价格 */}
          <div className="space-y-2 mb-4 pt-3 border-t border-[#F2F4F3]">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#00211A]/40">金价(AU9999)</span>
              <span className="text-xs font-medium text-[#00211A] tabular-nums">
                ¥{record.prices.gold}/g
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#00211A]/40">HSAI 股价</span>
              <span className="text-xs font-medium text-[#00211A] tabular-nums">
                ${record.prices.stockAUSD.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#00211A]/40">USD/CNY</span>
              <span className="text-xs font-medium text-[#00211A] tabular-nums">
                {record.prices.usdCny.toFixed(2)}
              </span>
            </div>
          </div>

          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="w-full py-2.5 rounded-xl bg-[#083C2F] text-white text-xs font-medium transition-all hover:bg-[#00211A] disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? '刷新中...' : '立即刷新'}
          </button>

          <div className="mt-3 flex items-start gap-1.5">
            <AlertCircle className="w-3 h-3 text-[#FF7A3D] flex-shrink-0 mt-0.5" />
            <p className="text-[10px] text-[#00211A]/30 leading-relaxed">
              静态网站无法后台定时运行。完整自动刷新方案见页面底部说明。
            </p>
          </div>
        </div>
      )}

      {/* 收缩状态按钮 */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-12 h-12 rounded-full bg-[#083C2F] text-white shadow-lg flex items-center justify-center transition-all hover:bg-[#00211A] hover:scale-105"
        title="价格刷新状态"
      >
        <RefreshCw className="w-5 h-5" />
      </button>
    </div>
  );
};

export default RefreshStatus;
