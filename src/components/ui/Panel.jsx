import { cn } from '../../lib/cn.js';

export function Panel({ children, className = '' }) {
  return <section className={cn('glass rounded-lg p-4 shadow-glow', className)}>{children}</section>;
}
