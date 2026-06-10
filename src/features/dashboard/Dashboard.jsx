import {
  Area,
  AreaChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Bell, Menu, Search } from 'lucide-react';
import { aiRecommendations, dashboardMenu, kpis, skillRadar, weeklyProgress } from '../../data/mockData.js';
import { Panel } from '../../components/ui/Panel.jsx';
import { cn } from '../../lib/cn.js';

const toneClasses = {
  blue: 'bg-blue-500/15 text-academy-blue ring-blue-400/30',
  violet: 'bg-violet-500/15 text-academy-violet ring-violet-400/30',
  green: 'bg-emerald-500/15 text-academy-green ring-emerald-400/30',
};

function StudentSidebar() {
  return (
    <aside className="hidden border-r border-white/10 bg-slate-950/40 p-4 lg:block">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Estudiante</p>
        <h2 className="mt-2 text-lg font-bold">Ruta ML Engineer</h2>
      </div>
      <nav className="space-y-2">
        {dashboardMenu.map((item) => {
          const Icon = item.icon;
          return (
            <button
              className={cn(
                'flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-semibold text-slate-300 transition',
                item.active ? 'bg-academy-blue text-white' : 'hover:bg-white/[0.06]',
              )}
              key={item.label}
              type="button"
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

function DashboardHeader() {
  return (
    <div className="flex flex-col gap-4 border-b border-white/10 bg-slate-950/20 p-4 sm:flex-row sm:items-center sm:justify-between lg:p-6">
      <div className="flex items-center gap-3">
        <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] lg:hidden" type="button">
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <p className="text-sm text-slate-400">Bienvenido de vuelta</p>
          <h1 className="text-2xl font-bold">Dashboard del estudiante</h1>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <label className="relative flex min-h-11 flex-1 items-center sm:w-72">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-500" />
          <input
            className="h-11 w-full rounded-lg border border-white/10 bg-white/[0.04] pl-10 pr-3 text-sm text-white outline-none focus:border-academy-blue"
            placeholder="Buscar cursos o labs"
            type="search"
          />
        </label>
        <button className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]" type="button">
          <Bell className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

function KpiCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi) => {
        const Icon = kpi.icon;
        return (
          <Panel className="p-4" key={kpi.label}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-slate-400">{kpi.label}</p>
                <p className="mt-2 text-3xl font-bold text-white">{kpi.value}</p>
              </div>
              <span className={cn('flex h-11 w-11 items-center justify-center rounded-lg ring-1', toneClasses[kpi.tone])}>
                <Icon className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-4 text-sm font-semibold text-academy-green">{kpi.delta}</p>
          </Panel>
        );
      })}
    </div>
  );
}

function ProgressChart() {
  return (
    <Panel className="min-h-[330px]">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Progreso semanal</h2>
          <p className="text-sm text-slate-400">Horas de estudio y practica aplicada</p>
        </div>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={weeklyProgress} margin={{ left: -20, right: 10, top: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="study" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.55} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.04} />
              </linearGradient>
              <linearGradient id="practice" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0.04} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" stroke="#94A3B8" tickLine={false} />
            <YAxis stroke="#94A3B8" tickLine={false} />
            <Tooltip contentStyle={{ background: '#0B1020', border: '1px solid #1F2A44', borderRadius: 8 }} />
            <Area dataKey="study" name="Estudio" stroke="#3B82F6" fill="url(#study)" strokeWidth={3} type="monotone" />
            <Area dataKey="practice" name="Practica" stroke="#10B981" fill="url(#practice)" strokeWidth={3} type="monotone" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}

function SkillsRadar() {
  return (
    <Panel className="min-h-[330px]">
      <h2 className="text-lg font-bold">Radar de habilidades</h2>
      <p className="text-sm text-slate-400">Dominio actual por area</p>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={skillRadar}>
            <PolarGrid stroke="#26324D" />
            <PolarAngleAxis dataKey="skill" stroke="#CBD5E1" tick={{ fontSize: 11 }} />
            <Radar dataKey="score" fill="#8B5CF6" fillOpacity={0.35} stroke="#8B5CF6" strokeWidth={3} />
            <Tooltip contentStyle={{ background: '#0B1020', border: '1px solid #1F2A44', borderRadius: 8 }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}

function Recommendations() {
  return (
    <Panel>
      <div className="mb-5">
        <h2 className="text-lg font-bold">Recomendaciones personalizadas por IA</h2>
        <p className="text-sm text-slate-400">Priorizadas con base en rendimiento y habitos</p>
      </div>
      <div className="grid gap-3">
        {aiRecommendations.map((item) => {
          const Icon = item.icon;
          return (
            <div className="flex gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4" key={item.title}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-academy-violet">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-400">{item.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

export function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl overflow-hidden border-x border-white/10 bg-academy-bg/55 lg:grid lg:grid-cols-[260px_1fr]">
      <StudentSidebar />
      <section>
        <DashboardHeader />
        <div className="space-y-4 p-4 lg:p-6">
          <KpiCards />
          <div className="grid gap-4 xl:grid-cols-[1.35fr_0.85fr]">
            <ProgressChart />
            <SkillsRadar />
          </div>
          <Recommendations />
        </div>
      </section>
    </div>
  );
}
