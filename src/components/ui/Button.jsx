import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/cn.js';

export function Button({ children, className = '', icon: Icon = ArrowRight, variant = 'primary', ...props }) {
  const styles =
    variant === 'secondary'
      ? 'border border-white/10 bg-white/5 text-slate-100 hover:bg-white/10'
      : 'bg-academy-blue text-white hover:bg-blue-400';

  return (
    <button
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-academy-blue/70',
        styles,
        className,
      )}
      {...props}
    >
      {children}
      {Icon ? <Icon className="h-4 w-4" /> : null}
    </button>
  );
}
