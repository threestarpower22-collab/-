import React, { useState } from 'react';
import {
  Compass,
  Wrench,
  AlertTriangle,
  BookOpen,
  Calculator,
  Bot,
} from 'lucide-react';

interface BottomBarItem {
  id: string;
  target: string;
  label: string;
  Icon: React.FC<{ className?: string; 'aria-hidden'?: boolean }>;
}

const BOTTOM_ITEMS: BottomBarItem[] = [
  { id: 'departments', target: 'departments', label: 'شعبہ جات', Icon: Compass },
  { id: 'mechanic', target: 'mechanic-atoz', label: 'مکینک A–Z', Icon: Wrench },
  { id: 'ustad', target: 'ustad-masterclass', label: 'استاد لیب', Icon: AlertTriangle },
  { id: 'systems', target: 'systems', label: '1–20kW', Icon: BookOpen },
  { id: 'calculator', target: 'calculator', label: 'کیلکولیٹر', Icon: Calculator },
  { id: 'support', target: 'support', label: 'سمارٹ بوٹ', Icon: Bot },
];

interface BottomBarProps {
  isSmartChatOpen?: boolean;
  onOpenSmartChat?: () => void;
}

export const BottomBar: React.FC<BottomBarProps> = ({
  isSmartChatOpen = false,
  onOpenSmartChat,
}) => {
  const [activeId, setActiveId] = useState<string>('departments');

  const handleNavigate = (item: BottomBarItem) => {
    setActiveId(item.id);
    if (item.id === 'support' && onOpenSmartChat) {
      onOpenSmartChat();
      return;
    }
    const el = document.getElementById(item.target);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav
      aria-label="علیحدہ نچلی نیویگیشن بار"
      className="fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] print:hidden"
    >
      <div className="max-w-5xl mx-auto px-2 sm:px-4 h-16 grid grid-cols-6 gap-1 items-center">
        {BOTTOM_ITEMS.map((item) => {
          const isActive =
            item.id === 'support' ? isSmartChatOpen : activeId === item.id && !isSmartChatOpen;
          const Icon = item.Icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item)}
              className={`min-h-[48px] px-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 text-[10px] sm:text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden={true} />
              <span className="truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
