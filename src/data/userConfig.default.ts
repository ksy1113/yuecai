// ============================================================
// 悦财 - 默认示例配置文件（脱敏版）
// 
// 使用说明：
// 1. 复制此文件为 userConfig.ts
// 2. 填入你自己的真实资产数据
// 3. userConfig.ts 不会被提交到 GitHub（已在 .gitignore 中）
//
// 你也可以通过自然语言或截图让 AI 帮你生成此文件
// ============================================================

// ---- 实时参考数据（股价/汇率/金价等，可通过编辑面板修改） ----
export const REFERENCE_DATA = {
  stockAPriceUSD: 22,      // 美股A 股价（美元）
  stockBPriceHKD: 460,     // 港股B 股价（港币）
  goldPriceCNY: 1000,      // 黄金 AU9999（元/克）
  hkdCny: 0.92,            // HKD/CNY 汇率
  usdCny: 7.2,             // USD/CNY 汇率
  vehicleValue: 280000,    // 车辆估值（元）
  house1Value: 2700000,    // 房产1估值（元）
  house2Value: 1500000,    // 房产2估值（元）
  lastUpdated: '2026-05-17',
};

// ---- 资产区域分类 ----
export type AssetRegion = 'cn' | 'hk' | 'us';

// ---- 资产账户 ----
export interface AssetAccount {
  id: string;
  name: string;
  type: 'cash' | 'fund' | 'wealth' | 'stock';
  balance: number;
  change: number;
  changePercent: number;
  icon: string;
  color: string;
  bank?: string;
  accountTail?: string;
  region?: AssetRegion;
  cashSubType?: 'checking' | 'broker_cash';
  note?: string;
}

export const assetAccounts: AssetAccount[] = [
  // ===== 现金（银行活期）=====
  { id: 'cash-1', name: '银行活期A', type: 'cash', balance: 6000, change: 0, changePercent: 0, icon: 'Wallet', color: '#1A705C', bank: '银行A', region: 'cn', cashSubType: 'checking' },
  { id: 'cash-2', name: '银行活期B', type: 'cash', balance: 6000, change: 0, changePercent: 0, icon: 'Wallet', color: '#1A705C', bank: '银行B', region: 'cn', cashSubType: 'checking' },
  { id: 'cash-3', name: '银行活期C', type: 'cash', balance: 27000, change: 0, changePercent: 0, icon: 'Wallet', color: '#1A705C', bank: '银行C', region: 'cn', cashSubType: 'checking' },
  { id: 'cash-4', name: '银行活期D(含货基)', type: 'cash', balance: 79000, change: 0, changePercent: 0, icon: 'Wallet', color: '#1A705C', bank: '银行D', region: 'cn', cashSubType: 'checking' },

  // ===== 海外现金 =====
  { id: 'cash-hk-1', name: '海外银行A存款', type: 'cash', balance: 37000, change: 0, changePercent: 0, icon: 'Landmark', color: '#1A705C', bank: '海外银行A', region: 'hk', cashSubType: 'checking' },
  { id: 'cash-hk-2', name: '海外银行B存款', type: 'cash', balance: 8000, change: 0, changePercent: 0, icon: 'Landmark', color: '#1A705C', bank: '海外银行B', region: 'hk', cashSubType: 'checking' },
  { id: 'cash-broker', name: '券商现金', type: 'cash', balance: 54000, change: 0, changePercent: 0, icon: 'Landmark', color: '#1A705C', bank: '券商A', region: 'hk', cashSubType: 'broker_cash' },

  // ===== 稳健理财 =====
  { id: 'wealth-1', name: '银行理财', type: 'wealth', balance: 1900000, change: 200, changePercent: 0.2, icon: 'PiggyBank', color: '#083C2F', bank: '银行D', region: 'cn' },

  // ===== 基金 =====
  { id: 'fund-1', name: '银行D基金', type: 'fund', balance: 38000, change: 5000, changePercent: 14, icon: 'TrendingUp', color: '#FF7A3D', bank: '银行D', region: 'cn' },

  // ===== 股票持仓 =====
  { id: 'stock-1', name: '海外银行A 港股A(200股)', type: 'stock', balance: 5600, change: -600, changePercent: -10, icon: 'BarChart3', color: '#FF7A3D', bank: '海外银行A', region: 'hk' },
  { id: 'stock-2', name: '券商A 港股B(100股)', type: 'stock', balance: 42000, change: 0, changePercent: 0, icon: 'BarChart3', color: '#FF7A3D', bank: '券商A', region: 'hk' },

  // ===== 车辆 =====
  { id: 'vehicle', name: '私家车', type: 'wealth', balance: 280000, change: -20000, changePercent: -7, icon: 'Car', color: '#1A705C' },

  // ===== 家庭成员现金 =====
  { id: 'family-cash', name: '家庭成员现金', type: 'cash', balance: 100000, change: 0, changePercent: 0, icon: 'Wallet', color: '#1A705C', bank: '家庭成员个人账户', region: 'cn', cashSubType: 'checking' },

  // ===== 黄金 =====
  { id: 'gold', name: '黄金(100g)', type: 'wealth', balance: 100000, change: 0, changePercent: 0, icon: 'Coins', color: '#FF7A3D' },

  // ===== 养老金 =====
  { id: 'pension', name: '个人养老金', type: 'wealth', balance: 65000, change: 0, changePercent: 0, icon: 'Lock', color: '#1A705C', note: '已投产品+活期（待定投），锁定至退休' },
];

// ---- 基金持仓 ----
export interface FundHolding {
  id: string;
  name: string;
  code: string;
  category: string;
  value: number;
  cost: number;
  profit: number;
  profitPercent: number;
  trend: number[];
  hasSIP: boolean;
  sipAmount?: number;
}

export const fundHoldings: FundHolding[] = [
  { id: 'f1', name: '养老FOF-A', code: 'F001', category: 'FOF-偏债混合型', value: 4700, cost: 4000, profit: 700, profitPercent: 16, trend: [4000, 4050, 4120, 4200, 4350, 4520, 4700], hasSIP: false },
  { id: 'f2', name: '指数ETF-A', code: 'F002', category: '指数型-股票被动', value: 3100, cost: 3000, profit: 100, profitPercent: 4, trend: [3000, 3020, 2990, 3050, 3080, 3100, 3100], hasSIP: true, sipAmount: 200 },
  { id: 'f3', name: '养老FOF-B', code: 'F003', category: 'FOF-平衡混合型', value: 17000, cost: 15000, profit: 2000, profitPercent: 13, trend: [15000, 15100, 15300, 15500, 16000, 16500, 17000], hasSIP: false },
  { id: 'f4', name: '指数ETF-B', code: 'F004', category: '指数型-股票被动', value: 1600, cost: 1400, profit: 200, profitPercent: 15, trend: [1400, 1380, 1410, 1450, 1500, 1580, 1600], hasSIP: false },
  { id: 'f5', name: '养老FOF-C', code: 'F005', category: 'FOF-偏股混合型', value: 5200, cost: 4000, profit: 1200, profitPercent: 31, trend: [4000, 4100, 4250, 4400, 4650, 4900, 5200], hasSIP: false },
  { id: 'f6', name: '养老FOF-D', code: 'F006', category: 'FOF-平衡混合型', value: 7000, cost: 6400, profit: 600, profitPercent: 9, trend: [6400, 6420, 6500, 6580, 6700, 6850, 7000], hasSIP: true, sipAmount: 200 },
];

// ---- 贷款负债 ----
export interface Loan {
  id: string;
  name: string;
  bank: string;
  type: 'mortgage' | 'car' | 'consumer';
  totalAmount: number;
  remainingPrincipal: number;
  monthlyPayment: number;
  interestRate: number;
  rateType: string;
  startDate: string;
  endDate: string;
  totalPeriods: number;
  paidPeriods: number;
  remainingPeriods: number;
  nextPaymentDate: string;
  status: string;
}

export const loanList: Loan[] = [
  { id: 'loan-1', name: '住房贷款A', bank: '银行A', type: 'mortgage', totalAmount: 1200000, remainingPrincipal: 830000, monthlyPayment: 5300, interestRate: 3.0, rateType: 'LPR浮动', startDate: '2022-01-01', endDate: '2042-01-01', totalPeriods: 240, paidPeriods: 40, remainingPeriods: 200, nextPaymentDate: '2026-06-01', status: '正常' },
  { id: 'loan-2', name: '住房贷款B', bank: '银行B', type: 'mortgage', totalAmount: 900000, remainingPrincipal: 730000, monthlyPayment: 7500, interestRate: 2.9, rateType: '公积金', startDate: '2020-01-01', endDate: '2035-01-01', totalPeriods: 180, paidPeriods: 65, remainingPeriods: 115, nextPaymentDate: '2026-06-01', status: '正常' },
  { id: 'loan-3', name: '车贷', bank: '银行B', type: 'car', totalAmount: 200000, remainingPrincipal: 160000, monthlyPayment: 6600, interestRate: 3.5, rateType: '固定', startDate: '2025-01-01', endDate: '2028-01-01', totalPeriods: 36, paidPeriods: 12, remainingPeriods: 24, nextPaymentDate: '2026-06-12', status: '正常' },
];

// ---- 股票期权 ----
export interface StockOption {
  grantId: string;
  grantDate: string;
  expiryDate: string;
  totalShares: number;
  vested: number;
  unvested: number;
  exercisable: number;
  exercised: number;
  strikePrice: number;
  type: string;
  vestingSchedule: { date: string; shares: number; exercisable: number }[];
}

export const stockOptionList: StockOption[] = [
  {
    grantId: 'G001', grantDate: '2021-11-22', expiryDate: '2028-11-22',
    totalShares: 8000, vested: 8000, unvested: 0, exercisable: 2000, exercised: 6000,
    strikePrice: 3.30, type: 'NQ',
    vestingSchedule: [
      { date: '2022-11-22', shares: 2000, exercisable: 2000 },
      { date: '2023-11-22', shares: 2000, exercisable: 2000 },
      { date: '2024-11-22', shares: 2000, exercisable: 2000 },
      { date: '2025-11-22', shares: 2000, exercisable: 2000 },
    ],
  },
  {
    grantId: 'G002', grantDate: '2023-05-30', expiryDate: '2030-05-30',
    totalShares: 1600, vested: 1200, unvested: 400, exercisable: 1200, exercised: 0,
    strikePrice: 1.75, type: 'NQ',
    vestingSchedule: [
      { date: '2024-03-01', shares: 400, exercisable: 400 },
      { date: '2025-03-01', shares: 400, exercisable: 400 },
      { date: '2026-03-01', shares: 400, exercisable: 400 },
      { date: '2027-03-01', shares: 400, exercisable: 400 },
    ],
  },
  {
    grantId: 'G003', grantDate: '2023-06-05', expiryDate: '2030-06-05',
    totalShares: 1200, vested: 900, unvested: 300, exercisable: 900, exercised: 0,
    strikePrice: 1.60, type: 'NQ',
    vestingSchedule: [
      { date: '2024-05-01', shares: 300, exercisable: 300 },
      { date: '2025-05-01', shares: 300, exercisable: 300 },
      { date: '2026-05-01', shares: 300, exercisable: 300 },
      { date: '2027-05-01', shares: 300, exercisable: 300 },
    ],
  },
  {
    grantId: 'G004', grantDate: '2024-06-21', expiryDate: '2031-06-21',
    totalShares: 1200, vested: 600, unvested: 600, exercisable: 600, exercised: 0,
    strikePrice: 0.85, type: 'NQ',
    vestingSchedule: [
      { date: '2025-05-01', shares: 300, exercisable: 300 },
      { date: '2026-05-01', shares: 300, exercisable: 300 },
      { date: '2027-05-01', shares: 300, exercisable: 300 },
      { date: '2028-05-01', shares: 300, exercisable: 300 },
    ],
  },
  {
    grantId: 'G005', grantDate: '2024-11-18', expiryDate: '2031-11-18',
    totalShares: 2200, vested: 700, unvested: 1500, exercisable: 700, exercised: 0,
    strikePrice: 0.90, type: 'NQ',
    vestingSchedule: [
      { date: '2025-02-01', shares: 46, exercisable: 46 },
      { date: '2025-03-01', shares: 46, exercisable: 46 },
      { date: '2025-04-01', shares: 46, exercisable: 46 },
      { date: '2025-05-01', shares: 46, exercisable: 46 },
      { date: '2025-06-01', shares: 46, exercisable: 46 },
      { date: '2025-07-01', shares: 46, exercisable: 46 },
      { date: '2025-08-01', shares: 46, exercisable: 46 },
      { date: '2025-09-01', shares: 46, exercisable: 46 },
      { date: '2025-10-01', shares: 46, exercisable: 46 },
      { date: '2025-11-01', shares: 46, exercisable: 46 },
      { date: '2025-12-01', shares: 46, exercisable: 46 },
      { date: '2026-01-01', shares: 46, exercisable: 46 },
      { date: '2026-02-01', shares: 46, exercisable: 46 },
      { date: '2026-03-01', shares: 46, exercisable: 46 },
      { date: '2026-04-01', shares: 46, exercisable: 46 },
      { date: '2026-05-01', shares: 46, exercisable: 46 },
    ],
  },
  {
    grantId: 'G006', grantDate: '2025-03-10', expiryDate: '2032-03-10',
    totalShares: 6000, vested: 1500, unvested: 4500, exercisable: 1500, exercised: 0,
    strikePrice: 3.50, type: 'NQ',
    vestingSchedule: [
      { date: '2025-12-01', shares: 1500, exercisable: 1500 },
      { date: '2026-12-01', shares: 1500, exercisable: 0 },
      { date: '2027-12-01', shares: 1500, exercisable: 0 },
      { date: '2028-12-01', shares: 1500, exercisable: 0 },
    ],
  },
  {
    grantId: 'G007', grantDate: '2025-04-22', expiryDate: '2032-04-22',
    totalShares: 4000, vested: 1000, unvested: 3000, exercisable: 1000, exercised: 0,
    strikePrice: 2.60, type: 'NQ',
    vestingSchedule: [
      { date: '2026-05-01', shares: 1000, exercisable: 1000 },
      { date: '2027-05-01', shares: 1000, exercisable: 0 },
      { date: '2028-05-01', shares: 1000, exercisable: 0 },
      { date: '2029-05-01', shares: 1000, exercisable: 0 },
    ],
  },
];

// ---- 对外债权 ----
export interface Receivable {
  id: string;
  debtor: string;
  relation: string;
  amount: number;
  currency: string;
  note: string;
}

export const receivableList: Receivable[] = [
  { id: 'rec-1', debtor: '借款人A', relation: '其他', amount: 20000, currency: 'CNY', note: '个人借款' },
  { id: 'rec-2', debtor: '借款人B', relation: '其他', amount: 2000, currency: 'CNY', note: '个人借款' },
];

// ---- 房产 ----
export interface RealEstate {
  id: string;
  address: string;
  area: number;
  unitPrice: number;
  estimatedValue: number;
  yearBuilt: number;
  hasMortgage: boolean;
  mortgageLoanId?: string;
  note: string;
}

export const realEstateList: RealEstate[] = [
  {
    id: 'house-1',
    address: '某小区住宅',
    area: 100,
    unitPrice: 30000,
    estimatedValue: 2700000,
    yearBuilt: 1995,
    hasMortgage: true,
    mortgageLoanId: 'loan-1',
    note: '多层住宅',
  },
  {
    id: 'house-2',
    address: '某小区住宅',
    area: 50,
    unitPrice: 34000,
    estimatedValue: 1500000,
    yearBuilt: 2012,
    hasMortgage: true,
    mortgageLoanId: 'loan-2',
    note: '电梯住宅',
  },
];

// ---- 收入 ----
export interface IncomeSummary {
  monthlyGross: number;
  monthlyTax: number;
  monthlyNet: number;
  annualBonusMin: number;
  annualBonusMax: number;
  annualBonusAvg: number;
  providentFundMonthly: number;
  employer: string;
  ytdIncome: number;
  ytdTax: number;
}

export interface FamilyIncome {
  monthlyGross: number;
  monthsPerYear: number;
  annualGross: number;
  annualNet: number;
  monthlyNet: number;
}

export const income: IncomeSummary = {
  monthlyGross: 35000,
  monthlyTax: 2500,
  monthlyNet: 27000,
  annualBonusMin: 100000,
  annualBonusMax: 300000,
  annualBonusAvg: 200000,
  providentFundMonthly: 6000,
  employer: '某科技公司',
  ytdIncome: 350000,
  ytdTax: 45000,
};

export const familyIncome: FamilyIncome = {
  monthlyGross: 12000,
  monthsPerYear: 13,
  annualGross: 156000,
  annualNet: 144000,
  monthlyNet: 11000,
};

// ---- 月度收支趋势 ----
export interface MonthlyFlow {
  month: string;
  income: number;
  expense: number;
}

export const monthlyFlows: MonthlyFlow[] = [
  { month: '2025-12', income: 36000, expense: 27000 },
  { month: '2026-01', income: 36000, expense: 26000 },
  { month: '2026-02', income: 36000, expense: 28000 },
  { month: '2026-03', income: 36000, expense: 22000 },
  { month: '2026-04', income: 36000, expense: 27000 },
  { month: '2026-05', income: 36000, expense: 28000 },
];

// ---- 股票追踪配置 ----
export interface TrackedStock {
  ticker: string;
  name: string;
  exchange: string;
  priceUSD: number;
  prevClose: number;
  dayLow: number;
  dayHigh: number;
  week52Low: number;
  week52High: number;
  marketCap: string;
  pe: number;
  analystTarget: number;
  analystRating: string;
  analystCount: number;
  insight: string;
  news: string[];
  priceCNY: number;
}

export const trackedStocks: TrackedStock[] = [
  {
    ticker: 'STOCK-A',
    name: '美股A',
    exchange: 'NASDAQ',
    priceUSD: 22,
    prevClose: 24,
    dayLow: 22,
    dayHigh: 23,
    week52Low: 15,
    week52High: 31,
    marketCap: '35亿美元',
    pe: 50,
    analystTarget: 30,
    analystRating: '买入',
    analystCount: 20,
    insight: '行业龙头，2025年实现盈利，建议关注行权窗口期，避免单一标的过度集中。',
    news: [
      '2025全年GAAP盈利',
      '新产品亮相行业展会',
      '即将发布Q1财报',
    ],
    priceCNY: 22 * 7.2,
  },
  {
    ticker: 'NVDA',
    name: '英伟达',
    exchange: 'NASDAQ',
    priceUSD: 138,
    prevClose: 137,
    dayLow: 135,
    dayHigh: 140,
    week52Low: 75,
    week52High: 196,
    marketCap: '3.4万亿美元',
    pe: 39,
    analystTarget: 175,
    analystRating: '强力买入',
    analystCount: 50,
    insight: 'AI芯片需求强劲，数据中心收入创纪录。估值合理，适合作为科技配置核心持仓。',
    news: [
      'AI推理需求将超训练',
      '与台积电合作3nm芯片',
      '即将发布Q1财报',
    ],
    priceCNY: 138 * 7.2,
  },
  {
    ticker: '0700.HK',
    name: '腾讯控股',
    exchange: 'HKEX',
    priceUSD: 0,
    prevClose: 0,
    dayLow: 0,
    dayHigh: 0,
    week52Low: 360,
    week52High: 540,
    marketCap: '4.3万亿港币',
    pe: 16,
    analystTarget: 520,
    analystRating: '强力买入',
    analystCount: 40,
    insight: 'AI投资加速，微信生态推动电商闭环，视频号广告增长强劲。PE仅16x，估值有吸引力。',
    news: [
      'AI资本开支预计大幅增长',
      '微信小店+视频号推动社交电商',
      '游戏业务复苏强劲',
    ],
    priceCNY: 460 * 0.92,
  },
];
