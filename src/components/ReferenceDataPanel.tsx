import React, { useState } from 'react';
import { Settings, RotateCcw, Save, TrendingUp, Clock, Globe } from 'lucide-react';
import { useDataEdit } from '@/contexts/DataEditContext';

const formatMoney = (n: number) => new Intl.NumberFormat('zh-CN').format(n);

const ReferenceDataPanel: React.FC = () => {
  const {
    reference, updateReference, resetReference,
    isEditMode, setIsEditMode, isRealtime, setIsRealtime,
    hasLocalData, saveToStorage,
    switchToRealtime,
  } = useDataEdit();

  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState<Record<string, string>>({});

  const handleEdit = (key: string, value: string) => {
    setEditing((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = (key: keyof typeof reference) => {
    const val = parseFloat(editing[key]);
    if (!isNaN(val) && val > 0) {
      updateReference({ [key]: val });
    }
    setEditing((prev) => {
      const n = { ...prev };
      delete n[key];
      return n;
    });
  };

  const items = [
    { key: 'stockAPriceUSD' as const, label: '美股A 股价', unit: 'USD', icon: '$', color: '#1A705C' },
    { key: 'stockBPriceHKD' as const, label: '港股B 股价', unit: 'HKD', icon: '$', color: '#083C2F' },
    { key: 'goldPriceCNY' as const, label: '黄金 AU9999', unit: 'CNY/g', icon: 'g', color: '#FF7A3D' },
    { key: 'hkdCny' as const, label: 'HKD/CNY 汇率', unit: '', icon: 'fx', color: '#1A705C' },
    { key: 'usdCny' as const, label: 'USD/CNY 汇率', unit: '', icon: 'fx', color: '#083C2F' },
    { key: 'vehicleValue' as const, label: '车辆估值', unit: 'CNY', icon: '¥', color: '#FF7A3D' },
    { key: 'house1Value' as const, label: '房产1', unit: 'CNY', icon: '¥', color: '#1A705C' },
    { key: 'house2Value' as const, label: '房产2', unit: 'CNY', icon: '¥', color: '#1A705C' },
  ];

  return (
    <>
      {/* 浮动按钮 - 放在刷新按钮左侧避免重叠 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-20 z-50 w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
        style={{ backgroundColor: isOpen ? '#FF7A3D' : '#1A705C' }}
        title="数据编辑"
      >
        {isOpen ? <Settings className="w-5 h-5 text-white" /> : <TrendingUp className="w-5 h-5 text-white" />}
      </button>

      {/* 面板 */}
      {isOpen && (
        <div className="fixed bottom-20 right-20 z-50 w-80 max-h-[70vh] overflow-y-auto rounded-2xl shadow-2xl bg-white border border-[#F2F4F3]">
          {/* 头部 */}
          <div className="p-4 rounded-t-2xl" style={{ backgroundColor: '#083C2F' }}>
            <h3 className="text-white font-bold text-sm">实时参考数据</h3>
            <div className="flex items-center gap-1 mt-1">
              <Clock className="w-3 h-3 text-white/50" />
              <span className="text-xs text-white/50">{reference.lastUpdated}</span>
            </div>
          </div>

          {/* 模式切换 */}
          <div className="flex gap-2 p-3 border-b border-[#F2F4F3]">
            <button
              onClick={() => { setIsRealtime(!isRealtime); }}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium transition-colors ${
                isRealtime ? 'bg-[#1A705C] text-white' : 'bg-[#F2F4F3] text-[#00211A]/60'
              }`}
            >
              {isRealtime ? '实时模式 ON' : '实时模式 OFF'}
            </button>
            <button
              onClick={() => setIsEditMode(!isEditMode)}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium transition-colors ${
                isEditMode ? 'bg-[#FF7A3D] text-white' : 'bg-[#F2F4F3] text-[#00211A]/60'
              }`}
            >
              {isEditMode ? '编辑 ON' : '编辑 OFF'}
            </button>
          </div>

          {/* 恢复实时数据按钮 - 有本地修改时显示 */}
          {hasLocalData && (
            <div className="px-3 pt-3">
              <button
                onClick={() => { if (confirm('确定恢复到实时默认数据？手动修改将被清除。')) switchToRealtime(); }}
                className="w-full py-2 rounded-xl bg-[#083C2F] text-white text-xs font-medium hover:bg-[#1A705C] transition-colors flex items-center justify-center gap-1.5"
              >
                <Globe className="w-3.5 h-3.5" />
                恢复实时数据（清除手动修改）
              </button>
              <p className="text-[10px] text-[#00211A]/30 text-center mt-1">已加载本地手动修改的数据</p>
            </div>
          )}

          {/* 数据项 */}
          <div className="p-3 space-y-2">
            {items.map((item) => (
              <div key={item.key} className="flex items-center justify-between py-2 px-3 rounded-xl bg-[#F2F4F3]">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: item.color }}>
                    {item.icon === 'fx' ? 'fx' : item.icon}
                  </div>
                  <span className="text-xs text-[#00211A]/70">{item.label}</span>
                </div>

                {isEditMode ? (
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      value={editing[item.key] ?? reference[item.key].toString()}
                      onChange={(e) => handleEdit(item.key, e.target.value)}
                      className="w-20 py-0.5 px-1.5 rounded text-xs border border-[#B9C9C5] text-right tabular-nums"
                      step={item.key.includes('Price') || item.key.includes('Value') ? 0.01 : 0.0001}
                    />
                    <button onClick={() => handleSave(item.key)} className="p-0.5 rounded bg-[#1A705C] text-white">
                      <Save className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <div className="text-right">
                    <span className="text-xs font-bold text-[#00211A] tabular-nums" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                      {item.key.includes('Price') || item.key.includes('Value') ? '¥' : ''}
                      {formatMoney(reference[item.key] as number)}
                      {item.unit && <span className="text-[10px] text-[#00211A]/40 ml-0.5">{item.unit}</span>}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* 操作按钮 */}
          {isEditMode && (
            <div className="p-3 border-t border-[#F2F4F3] space-y-2">
              <button
                onClick={saveToStorage}
                className="w-full py-2 rounded-xl bg-[#1A705C] text-white text-xs font-medium hover:bg-[#083C2F] transition-colors"
              >
                保存到本地
              </button>
              <button
                onClick={() => { if (confirm('确定重置所有数据为默认值？')) resetReference(); }}
                className="w-full py-2 rounded-xl bg-[#F2F4F3] text-[#00211A]/60 text-xs font-medium hover:bg-[#FF7A3D]/10 hover:text-[#FF7A3D] transition-colors flex items-center justify-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                重置为默认值
              </button>
            </div>
          )}

          {hasLocalData && !isEditMode && (
            <div className="px-3 pb-3">
              <span className="text-[10px] text-[#1A705C]">已加载本地保存的数据</span>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ReferenceDataPanel;
