// ============================================================
// 悦财 - 核心资产数据模型与计算函数
// 
// 数据不在此文件中维护。
// 个人数据请写入 src/data/userConfig.ts（不上传GitHub）
// 默认示例数据见 src/data/userConfig.default.ts
//
// 使用方式：
//   1. 复制 userConfig.default.ts 为 userConfig.ts
//   2. 在 userConfig.ts 中填入你的真实资产数据
//   3. 所有组件自动读取你的个人配置
// ============================================================

// ---- 从用户配置或默认配置导入所有数据 ----
// 注意：实际项目中请创建 userConfig.ts，GitHub版本使用默认配置

import {
  REFERENCE_DATA,
  assetAccounts,
  fundHoldings,
  loanList,
  stockOptionList,
  receivableList,
  realEstateList,
  income,
  familyIncome,
  monthlyFlows,
  trackedStocks,
  type AssetAccount, type AssetRegion,
  type FundHolding,
  type Loan,
  type StockOption,
  type Receivable,
  type RealEstate,
  type IncomeSummary, type FamilyIncome,
  type MonthlyFlow,
} from './userConfig.default';

// 重新导出类型
export type {
  AssetAccount, AssetRegion,
  FundHolding,
  Loan,
  StockOption,
  Receivable,
  RealEstate,
  IncomeSummary, FamilyIncome,
  MonthlyFlow,
};

// 重新导出数据
export {
  REFERENCE_DATA,
  assetAccounts,
  fundHoldings,
  loanList,
  stockOptionList,
  receivableList,
  realEstateList,
  income,
  familyIncome,
  monthlyFlows,
  trackedStocks,
};

// ---- 实时参考数据快捷导出 ----
export const HSAI_PRICE_USD = REFERENCE_DATA.stockAPriceUSD;
export const TENCENT_PRICE_HKD = REFERENCE_DATA.stockBPriceHKD;
export const GOLD_PRICE_CNY = REFERENCE_DATA.goldPriceCNY;
export const FX_RATES = {
  HKD_CNY: REFERENCE_DATA.hkdCny,
  USD_CNY: REFERENCE_DATA.usdCny,
};

// ---- 汇总计算 ----
export const totalCash = assetAccounts.filter((a) => a.type === 'cash').reduce((s, a) => s + a.balance, 0);
export const totalCashCN = assetAccounts.filter((a) => a.type === 'cash' && a.region === 'cn').reduce((s, a) => s + a.balance, 0);
export const totalCashHK = assetAccounts.filter((a) => a.type === 'cash' && a.region === 'hk' && a.cashSubType === 'checking').reduce((s, a) => s + a.balance, 0);
export const totalCashBroker = assetAccounts.filter((a) => a.type === 'cash' && a.cashSubType === 'broker_cash').reduce((s, a) => s + a.balance, 0);

export const totalWealth = assetAccounts.filter((a) => a.type === 'wealth').reduce((s, a) => s + a.balance, 0);
export const totalFunds = assetAccounts.filter((a) => a.type === 'fund').reduce((s, a) => s + a.balance, 0);
export const totalStocks = assetAccounts.filter((a) => a.type === 'stock').reduce((s, a) => s + a.balance, 0);

export const totalLiabilities = loanList.reduce((s, l) => s + l.remainingPrincipal, 0);
export const totalMonthlyPayment = loanList.reduce((s, l) => s + l.monthlyPayment, 0);
export const totalReceivables = receivableList.reduce((s, r) => s + r.amount, 0);
export const totalRealEstateValue = realEstateList.reduce((s, h) => s + h.estimatedValue, 0);

// 总资产
export const totalAssets = totalCash + totalWealth + totalFunds + totalStocks + totalReceivables + totalRealEstateValue
  + assetAccounts.reduce((s, a) => s + (a.type === 'wealth' && a.id === 'vehicle' ? a.balance : 0), 0)
  + assetAccounts.reduce((s, a) => s + (a.type === 'wealth' && a.id === 'pension' ? a.balance : 0), 0);

// 净资产
export const netAssets = totalAssets - totalLiabilities;

// ---- 期权汇总 ----
export const optionTotalShares = stockOptionList.reduce((s, o) => s + o.totalShares, 0);
export const optionTotalVested = stockOptionList.reduce((s, o) => s + o.vested, 0);
export const optionTotalUnvested = stockOptionList.reduce((s, o) => s + o.unvested, 0);
export const optionTotalExercisable = stockOptionList.reduce((s, o) => s + o.exercisable, 0);
export const optionTotalExercised = stockOptionList.reduce((s, o) => s + o.exercised, 0);
export const optionAvgStrike = stockOptionList.reduce((s, o) => s + o.strikePrice * o.totalShares, 0) / optionTotalShares;

// ---- 计算函数 ----
export const calcOptionMarketValueUSD = (stockAPrice: number = REFERENCE_DATA.stockAPriceUSD) =>
  stockOptionList.reduce((sum, o) => sum + Math.max(0, stockAPrice - o.strikePrice) * o.vested, 0);

export const calcStockBValueCNY = (stockBPriceHKD: number = REFERENCE_DATA.stockBPriceHKD, hkdCny: number = REFERENCE_DATA.hkdCny) =>
  100 * stockBPriceHKD * hkdCny;

// ---- 向后兼容的静态值 ----
export const optionMarketValueUSD = calcOptionMarketValueUSD(REFERENCE_DATA.stockAPriceUSD);
export const optionMarketValueCNY = optionMarketValueUSD * REFERENCE_DATA.usdCny;

// ---- 月度收支 ----
export const thisMonthIncome = monthlyFlows[monthlyFlows.length - 1].income + familyIncome.monthlyNet;
export const thisMonthExpense = monthlyFlows[monthlyFlows.length - 1].expense;
export const thisMonthBalance = thisMonthIncome - thisMonthExpense;
export const savingsRate = Math.round((thisMonthBalance / thisMonthIncome) * 100);

// 月度到手收入
export const monthlyNetIncome = income.monthlyNet + familyIncome.monthlyNet + income.providentFundMonthly;

// 年度总收入估算
export const annualIncomeEstimate = income.monthlyGross * 12 + familyIncome.monthlyGross * 12 + income.annualBonusAvg + income.providentFundMonthly * 12;

// 固定月度支出（贷款月供）
export const fixedMonthlyExpense = totalMonthlyPayment;

// 本月支出
export const thisMonthTotalExpense = thisMonthExpense + fixedMonthlyExpense;
