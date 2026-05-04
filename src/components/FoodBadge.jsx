import { cn } from '../utils/style';

const iconClasses = 'flex h-10 w-10 items-center justify-center rounded-[18px] text-[0.94rem]';

const iconMap = {
  rice: {
    emoji: '🍚',
    className: 'bg-[#fff0d8]',
  },
  protein: {
    emoji: '🥚',
    className: 'bg-[#e6f0ff]',
  },
  vegetable: {
    emoji: '🥬',
    className: 'bg-[#eaf6de]',
  },
  mixed: {
    emoji: '🥣',
    className: 'bg-[#f3efe6]',
  },
  lunch: {
    emoji: '🥗',
    className: 'bg-[#fff0df]',
  },
};

export function FoodBadge({ type = 'mixed', size = 'md' }) {
  const entry = iconMap[type];
  return (
    <div
      className={cn(
        iconClasses,
        entry.className,
        size === 'lg' && 'h-14 w-14 rounded-[20px] text-[1.1rem]',
        size === 'sm' && 'h-8 w-8 rounded-[14px] text-[0.56rem]',
      )}
    >
      <span aria-hidden="true">{entry.emoji}</span>
    </div>
  );
}
