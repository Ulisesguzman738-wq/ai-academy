import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, PlayCircle, Sparkles } from 'lucide-react';
import { courses, testimonials } from '../../data/mockData.js';
import { Button } from '../../components/ui/Button.jsx';
import { Panel } from '../../components/ui/Panel.jsx';
import { SectionHeading } from '../../components/ui/SectionHeading.jsx';
import { cn } from '../../lib/cn.js';

export function LandingPage({ onStart }) {
  const [selectedCourse, setSelectedCourse] = useState(courses[1]);

  return (
    <div className="grid-mask">
      <section className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-2 text-sm font-semibold text-blue-100">
            <Sparkles className="h-4 w-4 text-academy-green" />
            Plataforma EdTech para aprender IA construyendo
          </div>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            AI Academy
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Domina inteligencia artificial con rutas practicas, laboratorios dinamicos y feedback personalizado.
            Cada modulo termina en una simulacion, un proyecto o una decision tecnica real.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button className="sm:w-auto" onClick={onStart}>
              Entrar al dashboard
            </Button>
            <Button icon={PlayCircle} variant="secondary">
              Ver demo del laboratorio
            </Button>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-3 text-center sm:max-w-xl">
            {[
              ['42+', 'labs guiados'],
              ['91%', 'retencion practica'],
              ['24/7', 'mentor IA'],
            ].map(([value, label]) => (
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3" key={label}>
                <strong className="block text-2xl text-white">{value}</strong>
                <span className="text-xs text-slate-400">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <Panel className="relative overflow-hidden p-4 sm:p-5">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-academy-blue via-academy-violet to-academy-green" />
          <div className="rounded-lg border border-white/10 bg-slate-950/70 p-4">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Laboratorio activo</p>
                <h3 className="text-xl font-bold">Entrenamiento visual</h3>
              </div>
              <span className="rounded-full bg-academy-green/15 px-3 py-1 text-xs font-bold text-academy-green">Live</span>
            </div>
            <div className="space-y-4">
              {['Dataset', 'Modelo', 'Evaluacion'].map((step, index) => (
                <div className="flex items-center gap-3" key={step}>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/15 text-sm font-bold text-blue-200">
                    {index + 1}
                  </span>
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-academy-blue to-academy-violet"
                      style={{ width: `${72 + index * 8}%` }}
                    />
                  </div>
                  <span className="w-20 text-right text-sm text-slate-300">{step}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-white/[0.04] p-4">
                <p className="text-xs text-slate-400">Loss</p>
                <p className="mt-2 text-3xl font-bold text-academy-blue">0.28</p>
              </div>
              <div className="rounded-lg bg-white/[0.04] p-4">
                <p className="text-xs text-slate-400">Accuracy</p>
                <p className="mt-2 text-3xl font-bold text-academy-green">88%</p>
              </div>
            </div>
          </div>
        </Panel>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading
          description="Rutas progresivas con ejercicios, proyectos y simulaciones para consolidar criterio tecnico."
          eyebrow="Catalogo"
          title="Cursos por nivel"
        />
        <div className="mt-7 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-3">
            {courses.map((course) => (
              <button
                className={cn(
                  'rounded-lg border p-4 text-left transition',
                  selectedCourse.id === course.id
                    ? 'border-blue-400/60 bg-blue-500/15'
                    : 'border-white/10 bg-white/[0.04] hover:bg-white/[0.07]',
                )}
                key={course.id}
                onClick={() => setSelectedCourse(course)}
                type="button"
              >
                <span className="text-sm font-bold" style={{ color: course.accent }}>
                  {course.level}
                </span>
                <h3 className="mt-1 text-lg font-bold text-white">{course.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{course.summary}</p>
              </button>
            ))}
          </div>
          <Panel>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-bold" style={{ color: selectedCourse.accent }}>
                  {selectedCourse.level}
                </p>
                <h3 className="mt-1 text-2xl font-bold">{selectedCourse.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">{selectedCourse.summary}</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <p className="text-2xl font-bold">{selectedCourse.duration}</p>
                <p className="text-sm text-slate-400">{selectedCourse.lessons} lecciones</p>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {selectedCourse.outcomes.map((outcome) => (
                <div className="flex items-center gap-2 rounded-lg bg-slate-950/50 p-3" key={outcome}>
                  <CheckCircle2 className="h-4 w-4 text-academy-green" />
                  <span className="text-sm text-slate-200">{outcome}</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <Panel key={item.name}>
              <p className="text-sm leading-6 text-slate-300">"{item.quote}"</p>
              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="font-bold text-white">{item.name}</p>
                <p className="text-sm text-slate-400">{item.role}</p>
              </div>
            </Panel>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-blue-400/30 bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-emerald-500/20 p-6 sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold">Construye tu primer modelo hoy.</h2>
              <p className="mt-2 text-sm text-slate-300">Dashboard, rutas, laboratorios y metricas listos para aprender haciendo.</p>
            </div>
            <Button icon={ArrowUpRight} onClick={onStart}>
              Comenzar ahora
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
