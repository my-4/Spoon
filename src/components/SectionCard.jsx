import { cn } from '../utils/style';

export function SectionCard({ className, children }) {
  return (
    <section className={cn('rounded-[22px] border border-white/70 bg-white/90 p-4 shadow-card', className)}>
      {children}
    </section>
  );
}
