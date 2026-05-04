import { HomeIcon, ProfileIcon, RecordIcon, TrendIcon } from './Icons';
import { cn } from '../utils/style';

const tabs = [
  { key: 'home', label: '首页', Icon: HomeIcon },
  { key: 'records', label: '记录', Icon: RecordIcon },
  { key: 'trends', label: '趋势', Icon: TrendIcon },
  { key: 'profile', label: '我的', Icon: ProfileIcon },
];

export function TabBar({ activeTab, onChange }) {
  return (
    <nav className="sticky bottom-0 left-0 right-0 border-t border-slate-200/70 bg-white/90 px-3 pb-4 pt-2 backdrop-blur">
      <div className="mx-auto flex max-w-[430px] items-center justify-between">
        {tabs.map(({ key, label, Icon }) => {
          const active = activeTab === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onChange(key)}
              className={cn(
                'flex min-w-[56px] flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[0.44rem] font-medium transition',
                active ? 'text-brand-600' : 'text-slate-500',
              )}
            >
              <Icon active={active} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
