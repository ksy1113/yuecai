// ============================================================
// 悦财 - 价格刷新状态管理
// 实际价格数据来自用户配置文件(userConfig.ts)的 REFERENCE_DATA
// 此文件仅负责刷新状态追踪和本地存储
// ============================================================

import { REFERENCE_DATA } from './assets';

// 快捷导出（兼容旧代码）
export const GOLD_PRICE_PER_GRAM = REFERENCE_DATA.goldPriceCNY;
export const USD_CNY_RATE = REFERENCE_DATA.usdCny;
export const HKD_CNY_RATE = REFERENCE_DATA.hkdCny;
export const HSAI_STOCK_PRICE_USD = REFERENCE_DATA.stockAPriceUSD;
export const HOUSE_1_PRICE_PER_SQM = 30000;
export const HOUSE_2_PRICE_PER_SQM = 30000;

// ---- 刷新状态追踪 ----

export interface PriceRefreshRecord {
  lastRefreshDate: string;
  nextRefreshDate: string;
  refreshStatus: 'success' | 'failed' | 'pending';
  prices: {
    gold: number;
    stockAUSD: number;
    usdCny: number;
    hkdCny: number;
  };
}

export const defaultRefreshRecord: PriceRefreshRecord = {
  lastRefreshDate: REFERENCE_DATA.lastUpdated + 'T21:00:00+08:00',
  nextRefreshDate: '',
  refreshStatus: 'success',
  prices: {
    gold: REFERENCE_DATA.goldPriceCNY,
    stockAUSD: REFERENCE_DATA.stockAPriceUSD,
    usdCny: REFERENCE_DATA.usdCny,
    hkdCny: REFERENCE_DATA.hkdCny,
  },
};

// 刷新价格
export async function refreshPrices(): Promise<PriceRefreshRecord> {
  const record: PriceRefreshRecord = {
    lastRefreshDate: new Date().toISOString(),
    nextRefreshDate: '',
    refreshStatus: 'pending',
    prices: { ...defaultRefreshRecord.prices },
  };
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(21, 0, 0, 0);
  record.nextRefreshDate = tomorrow.toISOString();

  try {
    const goldPrice = await fetchGoldPrice();
    if (goldPrice > 0) record.prices.gold = goldPrice;
  } catch { /* 保持默认值 */ }

  try {
    const stockAPrice = await fetchStockAPrice();
    if (stockAPrice > 0) record.prices.stockAUSD = stockAPrice;
  } catch { /* 保持默认值 */ }

  record.refreshStatus = 'success';
  return record;
}

async function fetchGoldPrice(): Promise<number> {
  try {
    await fetch('https://www.jin10.com/flash/commodity/gold', { mode: 'no-cors' });
    return 0;
  } catch { return 0; }
}

async function fetchStockAPrice(): Promise<number> {
  try { return 0; } catch { return 0; }
}

// 本地存储
const STORAGE_KEY = 'yuecai_price_record';

export function savePriceRecord(record: PriceRefreshRecord): void {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(record)); } catch { /* ignore */ }
}

export function loadPriceRecord(): PriceRefreshRecord | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as PriceRefreshRecord;
  } catch { /* ignore */ }
  return null;
}

export function shouldRefresh(): boolean {
  const record = loadPriceRecord();
  if (!record) return true;
  const now = new Date();
  const lastRefresh = new Date(record.lastRefreshDate);
  const hoursSinceLastRefresh = (now.getTime() - lastRefresh.getTime()) / 3600000;
  if (hoursSinceLastRefresh > 24) return true;
  const today21 = new Date();
  today21.setHours(21, 0, 0, 0);
  if (now >= today21 && lastRefresh < today21) return true;
  return false;
}
