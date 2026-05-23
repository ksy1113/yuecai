// ============================================================
// 悦财 - AI投资顾问分析逻辑（基于实时资产数据动态计算）
// 所有导出均为函数，需要传入实时期权市值
// ============================================================

import {
  totalAssets, totalRealEstateValue, totalLiabilities, netAssets,
  totalMonthlyPayment, totalCash, totalWealth, totalFunds, totalStocks,
  income, fundHoldings,
} from './assets';

export interface AnalysisItem {
  icon: string;
  title: string;
  status: 'positive' | 'warning' | 'info';
  detail: string;
}

export interface Recommendation {
  priority: string;
  action: string;
  rationale: string;
}

export interface AssetAllocationItem {
  name: string;
  value: number;
  color: string;
  currentPct: number;
  recommended: number;
  diff: number;
}

// 计算函数 - 接受实时期权市值
export const calculateAdvisor = (optionMarketValueCNY: number) => {
  const realEstatePct = totalRealEstateValue / totalAssets;
  const wealthPct = totalWealth / totalAssets;
  const optionPct = optionMarketValueCNY / totalAssets;
  const fundPct = totalFunds / totalAssets;
  const cashPct = totalCash / totalAssets;
  const stockPct = totalStocks / totalAssets;
  const otherPct = 1 - realEstatePct - wealthPct - optionPct - fundPct - cashPct - stockPct;
  const debtRatio = totalLiabilities / totalAssets;
  const coverageRatio = income.monthlyNet / totalMonthlyPayment;
  const optionConcentration = Math.abs(netAssets) > 0 ? optionMarketValueCNY / Math.abs(netAssets) : 0;
  const avgFundReturn = fundHoldings.reduce((s, f) => s + f.profitPercent, 0) / (fundHoldings.length || 1);

  // 资产分布数据
  const assetAllocation: AssetAllocationItem[] = [
    { name: '房产', value: totalRealEstateValue, color: '#083C2F', currentPct: realEstatePct, recommended: 0.40, diff: 0.40 - realEstatePct },
    { name: '理财', value: totalWealth, color: '#1A705C', currentPct: wealthPct, recommended: 0.25, diff: 0.25 - wealthPct },
    { name: '期权', value: optionMarketValueCNY, color: '#FF7A3D', currentPct: optionPct, recommended: 0.10, diff: 0.10 - optionPct },
    { name: '基金', value: totalFunds, color: '#B9C9C5', currentPct: fundPct, recommended: 0.08, diff: 0.08 - fundPct },
    { name: '现金', value: totalCash, color: '#00211A', currentPct: cashPct, recommended: 0.05, diff: 0.05 - cashPct },
    { name: '股票', value: totalStocks, color: '#FF7A3D', currentPct: stockPct, recommended: 0.05, diff: 0.05 - stockPct },
    { name: '其他', value: Math.max(0, totalAssets * otherPct), color: '#E8ECEA', currentPct: Math.max(0, otherPct), recommended: 0.07, diff: 0.07 - Math.max(0, otherPct) },
  ];

  // AI诊断分析
  const analysisItems: AnalysisItem[] = [
    {
      icon: 'Shield',
      title: '资产安全垫充足',
      status: 'positive',
      detail: `房产占比 ${(realEstatePct * 100).toFixed(0)}%，银行理财 ¥${(totalWealth / 10000).toFixed(0)}万 构成稳健基石。`,
    },
    {
      icon: 'Target',
      title: '期权集中度偏高',
      status: 'warning',
      detail: `期权市值 ¥${(optionMarketValueCNY / 10000).toFixed(0)}万，占净资产 ${(optionConcentration * 100).toFixed(0)}%。建议行权后分批卖出 diversify。`,
    },
    {
      icon: 'AlertTriangle',
      title: '负债覆盖率良好',
      status: 'positive',
      detail: `月供 ¥${totalMonthlyPayment.toFixed(0)} / 月收入 ¥${income.monthlyNet.toFixed(0)}，覆盖率 ${(coverageRatio * 100).toFixed(0)}%。`,
    },
    {
      icon: 'TrendingUp',
      title: '5% 年化目标可行性',
      status: 'info',
      detail: `净资产 ¥${(Math.abs(netAssets) / 10000).toFixed(0)}万，5% 年化需年增值 ¥${(Math.abs(netAssets) * 0.05 / 10000).toFixed(0)}万。`,
    },
    {
      icon: 'PieChart',
      title: '基金配置偏保守',
      status: 'info',
      detail: `${fundHoldings.length}只FOF养老基金（平均收益 ${avgFundReturn.toFixed(1)}%），建议增配指数型ETF。`,
    },
    {
      icon: 'Lightbulb',
      title: '资产配置整体合理',
      status: 'positive',
      detail: `负债率 ${(debtRatio * 100).toFixed(0)}% 健康，现金覆盖 ${(totalCash / totalMonthlyPayment).toFixed(1)} 个月月供。`,
    },
  ];

  // 行动建议
  const recommendations: Recommendation[] = [
    { priority: '高', action: 'HSAI期权行权后分批卖出', rationale: `占净资产${(optionConcentration * 100).toFixed(0)}%，降低单一标的集中度` },
    { priority: '高', action: '增配指数基金ETF', rationale: '在FOF基础上增加权益敞口，追求5%+收益' },
    { priority: '中', action: '保留银行理财作为压舱石', rationale: `¥${(totalWealth / 10000).toFixed(0)}万理财提供稳定现金流` },
    { priority: '中', action: '关注港股B逢低布局', rationale: 'PE仅16x，股息率1.16%，估值具有吸引力' },
    { priority: '低', action: '基金定投持续执行', rationale: '当前2个定投计划（月供¥800），长期坚持可平滑成本' },
    { priority: '低', action: '家庭成员资产逐步并入', rationale: '完善家庭资产全貌，统一规划' },
  ];

  return { assetAllocation, analysisItems, recommendations };
};

// 向后兼容：默认用静态optionMarketValueCNY的导出（首次加载用）
import { optionMarketValueCNY as DEFAULT_OPTION_VALUE } from './assets';
const defaultResult = calculateAdvisor(DEFAULT_OPTION_VALUE);
export const assetAllocation = defaultResult.assetAllocation;
export const analysisItems = defaultResult.analysisItems;
export const recommendations = defaultResult.recommendations;
