import { BrainCircuit } from 'lucide-react';
import { navItems } from '../../data/mockData.js';
import { cn } from '../../lib/cn.js';

export function AppShell({ activeView, onViewChange, children }) {
  return (
    <div className="min-h-screen text-slate-100">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-academy-bg/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <button className="flex items-center gap-3 text-left" onClick={() => onViewChange('landing')} type="button">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/15 text-academy-blue ring-1 ring-blue-400/30">
              <BrainCircuit className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-base font-bold">AI Academy</span>
              <span className="block text-xs text-slate-400">Learning by doing</span>
            </span>
          </button>

          <nav className="grid grid-cols-3 gap-2 rounded-lg border border-white/10 bg-white/[0.04] p-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeView === item.id;
              return (
                <button
                  className={cn(
                    'flex min-h-10 items-center justify-center gap-2 rounded-md px-3 text-sm font-semibold text-slate-300 transition',
                    active && 'bg-academy-blue text-white shadow-lg shadow-blue-500/20',
                  )}
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  type="button"
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
