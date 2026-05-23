import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  REFERENCE_DATA,
  assetAccounts as DEFAULT_ACCOUNTS,
} from '@/data/assets';

// ========== 实时参考数据类型 ==========
export interface ReferenceData {
  stockAPriceUSD: number;
  stockBPriceHKD: number;
  goldPriceCNY: number;
  hkdCny: number;
  usdCny: number;
  vehicleValue: number;
  house1Value: number;
  house2Value: number;
  lastUpdated: string;
}

const DEFAULT_REFERENCE: ReferenceData = {
  stockAPriceUSD: REFERENCE_DATA.stockAPriceUSD,
  stockBPriceHKD: REFERENCE_DATA.stockBPriceHKD,
  goldPriceCNY: REFERENCE_DATA.goldPriceCNY,
  hkdCny: REFERENCE_DATA.hkdCny,
  usdCny: REFERENCE_DATA.usdCny,
  vehicleValue: REFERENCE_DATA.vehicleValue,
  house1Value: REFERENCE_DATA.house1Value,
  house2Value: REFERENCE_DATA.house2Value,
  lastUpdated: REFERENCE_DATA.lastUpdated,
};

// ========== 可编辑账户数据 ==========
export interface EditableAccount {
  id: string;
  name: string;
  balance: number;
  type: 'cash' | 'fund' | 'wealth' | 'stock';
  region?: string;
  bank?: string;
}

// ========== Context 类型 ==========
interface DataEditContextType {
  // 参考数据
  reference: ReferenceData;
  updateReference: (updates: Partial<ReferenceData>) => void;
  resetReference: () => void;

  // 账户数据
  editableAccounts: EditableAccount[];
  updateAccount: (id: string, balance: number) => void;

  // 编辑模式
  isEditMode: boolean;
  setIsEditMode: (v: boolean) => void;
  isRealtime: boolean;
  setIsRealtime: (v: boolean) => void;

  // 保存/加载
  saveToStorage: () => void;
  loadFromStorage: () => void;
  hasLocalData: boolean;

  // 恢复实时数据
  switchToRealtime: () => void;
}

const STORAGE_KEY = 'yuecai_edited_data';

const DataEditContext = createContext<DataEditContextType | null>(null);

export const DataEditProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [reference, setReference] = useState<ReferenceData>(DEFAULT_REFERENCE);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isRealtime, setIsRealtime] = useState(false);
  const [hasLocalData, setHasLocalData] = useState(false);

  // 从默认账户初始化可编辑列表
  const [editableAccounts, setEditableAccounts] = useState<EditableAccount[]>(
    DEFAULT_ACCOUNTS.map((a) => ({
      id: a.id,
      name: a.name,
      balance: a.balance,
      type: a.type,
      region: a.region,
      bank: a.bank,
    }))
  );

  // 加载本地存储的数据
  const loadFromStorage = useCallback(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.reference) setReference({ ...DEFAULT_REFERENCE, ...parsed.reference });
        if (parsed.accounts) setEditableAccounts(parsed.accounts);
        setHasLocalData(true);
      }
    } catch {
      // ignore
    }
  }, []);

  // 保存到本地存储
  const saveToStorage = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        reference,
        accounts: editableAccounts,
        savedAt: new Date().toISOString(),
      }));
      setHasLocalData(true);
    } catch {
      // ignore
    }
  }, [reference, editableAccounts]);

  // 初始化时尝试加载
  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  // 自动保存
  useEffect(() => {
    if (hasLocalData) {
      saveToStorage();
    }
  }, [reference, editableAccounts, hasLocalData, saveToStorage]);

  const updateReference = useCallback((updates: Partial<ReferenceData>) => {
    setReference((prev) => ({ ...prev, ...updates, lastUpdated: new Date().toLocaleString('zh-CN') }));
    setHasLocalData(true);
  }, []);

  const resetReference = useCallback(() => {
    setReference(DEFAULT_REFERENCE);
    setEditableAccounts(DEFAULT_ACCOUNTS.map((a) => ({
      id: a.id, name: a.name, balance: a.balance, type: a.type, region: a.region, bank: a.bank,
    })));
    localStorage.removeItem(STORAGE_KEY);
    setHasLocalData(false);
  }, []);

  const updateAccount = useCallback((id: string, balance: number) => {
    setEditableAccounts((prev) => prev.map((a) => a.id === id ? { ...a, balance } : a));
    setHasLocalData(true);
  }, []);

  // 一键恢复实时数据（清除本地修改，回到 assets.ts 中的默认值）
  const switchToRealtime = useCallback(() => {
    setReference({
      ...DEFAULT_REFERENCE,
      lastUpdated: new Date().toLocaleString('zh-CN') + ' (已恢复实时)',
    });
    setEditableAccounts(DEFAULT_ACCOUNTS.map((a) => ({
      id: a.id, name: a.name, balance: a.balance, type: a.type, region: a.region, bank: a.bank,
    })));
    localStorage.removeItem(STORAGE_KEY);
    setHasLocalData(false);
    setIsRealtime(true);
  }, []);

  return (
    <DataEditContext.Provider value={{
      reference, updateReference, resetReference,
      editableAccounts, updateAccount,
      isEditMode, setIsEditMode,
      isRealtime, setIsRealtime,
      saveToStorage, loadFromStorage, hasLocalData,
      switchToRealtime,
    }}>
      {children}
    </DataEditContext.Provider>
  );
};

export const useDataEdit = (): DataEditContextType => {
  const ctx = useContext(DataEditContext);
  if (!ctx) throw new Error('useDataEdit must be used within DataEditProvider');
  return ctx;
};
