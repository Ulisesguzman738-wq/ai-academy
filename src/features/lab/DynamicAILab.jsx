import { useMemo, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BookOpen, FileText, Play, RotateCcw, Video } from 'lucide-react';
import { baseLossSeries, confusionMatrix, notes, syllabus, treeNodes, videoLessons } from '../../data/mockData.js';
import { Button } from '../../components/ui/Button.jsx';
import { Panel } from '../../components/ui/Panel.jsx';
import { cn } from '../../lib/cn.js';

function SliderControl({ label, max, min, onChange, step = 1, value, suffix = '' }) {
  return (
    <label className="block rounded-lg border border-white/10 bg-white/[0.04] p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-slate-200">{label}</span>
        <span className="rounded-md bg-slate-950/70 px-2 py-1 text-sm font-bold text-academy-blue">
          {value}
          {suffix}
        </span>
      </div>
      <input
        className="h-2 w-full accent-academy-blue"
        max={max}
        min={min}
        onChange={(event) => onChange(Number(event.target.value))}
        step={step}
        type="range"
        value={value}
      />
    </label>
  );
}

function LabSidebar() {
  return (
    <aside className="space-y-4">
      <Panel>
        <div className="mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-academy-blue" />
          <h2 className="font-bold">Temario</h2>
        </div>
        <div className="space-y-4">
          {syllabus.map((module) => (
            <div key={module.title}>
              <h3 className="text-sm font-bold text-white">{module.title}</h3>
              <ul className="mt-2 space-y-2">
                {module.items.map((item) => (
                  <li className="text-sm text-slate-400" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <div className="mb-4 flex items-center gap-2">
          <Video className="h-5 w-5 text-academy-violet" />
          <h2 className="font-bold">Videos</h2>
        </div>
        <div className="space-y-2">
          {videoLessons.map((lesson) => (
            <button className="flex w-full items-center justify-between rounded-lg bg-white/[0.04] p-3 text-left text-sm hover:bg-white/[0.07]" key={lesson.title} type="button">
              <span>{lesson.title}</span>
              <span className="text-slate-500">{lesson.time}</span>
            </button>
          ))}
        </div>
      </Panel>

      <Panel>
        <div className="mb-4 flex items-center gap-2">
          <FileText className="h-5 w-5 text-academy-green" />
          <h2 className="font-bold">Notas</h2>
        </div>
        <div className="space-y-3">
          {notes.map((note) => (
            <p className="rounded-lg bg-white/[0.04] p-3 text-sm leading-6 text-slate-300" key={note}>
              {note}
            </p>
          ))}
        </div>
      </Panel>
    </aside>
  );
}

function TrainingSimulation({ accuracy, batchSize, epochs, learningRate, loss }) {
  const nodes = Array.from({ length: 12 }, (_, index) => index);
  const speed = Math.max(0.8, 3.5 - learningRate * 18);

  return (
    <div className="rounded-lg border border-white/10 bg-slate-950/70 p-4">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold">Laboratorio Dinamico IA</h2>
          <p className="text-sm text-slate-400">Simulacion visual de entrenamiento supervisado</p>
        </div>
        <span className="rounded-full bg-academy-green/15 px-3 py-1 text-xs font-bold text-academy-green">
          Entrenando
        </span>
      </div>

      <div className="relative min-h-72 overflow-hidden rounded-lg border border-blue-400/20 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.2),rgba(5,8,22,0.1)_38%,rgba(5,8,22,0.82)_80%)] p-5">
        <div className="grid h-full min-h-60 grid-cols-3 items-center gap-3">
          {['Input', 'Hidden', 'Output'].map((layer, layerIndex) => (
            <div className="flex flex-col items-center gap-3" key={layer}>
              <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-bold text-slate-300">{layer}</span>
              <div className="grid gap-3">
                {nodes.slice(0, layerIndex === 1 ? 6 : 4).map((node) => (
                  <span
                    className={cn(
                      'block h-5 w-5 rounded-full shadow-lg',
                      layerIndex === 0 && 'bg-academy-blue shadow-blue-500/40',
                      layerIndex === 1 && 'bg-academy-violet shadow-violet-500/40',
                      layerIndex === 2 && 'bg-academy-green shadow-emerald-500/40',
                    )}
                    key={`${layer}-${node}`}
                    style={{ animation: `pulse ${speed + node * 0.04}s ease-in-out infinite` }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-white/[0.04] p-3">
          <p className="text-xs text-slate-400">Loss estimado</p>
          <p className="mt-1 text-2xl font-bold text-academy-blue">{loss.toFixed(2)}</p>
        </div>
        <div className="rounded-lg bg-white/[0.04] p-3">
          <p className="text-xs text-slate-400">Accuracy estimada</p>
          <p className="mt-1 text-2xl font-bold text-academy-green">{Math.round(accuracy * 100)}%</p>
        </div>
        <div className="rounded-lg bg-white/[0.04] p-3">
          <p className="text-xs text-slate-400">Configuracion</p>
          <p className="mt-1 text-sm font-semibold text-slate-200">
            {epochs} epochs, batch {batchSize}, lr {learningRate}
          </p>
        </div>
      </div>
    </div>
  );
}

function MiniLineChart({ color, dataKey, data, title }) {
  return (
    <Panel className="min-h-[240px]">
      <h2 className="text-lg font-bold">{title}</h2>
      <div className="mt-4 h-44">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ left: -25, right: 5, top: 8, bottom: 0 }}>
            <CartesianGrid stroke="#1F2A44" strokeDasharray="3 3" />
            <XAxis dataKey="epoch" stroke="#94A3B8" tickLine={false} />
            <YAxis stroke="#94A3B8" tickLine={false} />
            <Tooltip contentStyle={{ background: '#0B1020', border: '1px solid #1F2A44', borderRadius: 8 }} />
            <Line dataKey={dataKey} dot={false} stroke={color} strokeWidth={3} type="monotone" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}

function ConfusionMatrix() {
  const labels = ['NLP', 'Vision', 'ML'];

  return (
    <Panel>
      <h2 className="text-lg font-bold">Confusion Matrix</h2>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {confusionMatrix.flatMap((row, rowIndex) =>
          row.map((value, colIndex) => (
            <div
              className="flex aspect-square flex-col items-center justify-center rounded-lg border border-white/10 bg-blue-500/10"
              key={`${rowIndex}-${colIndex}`}
            >
              <span className="text-xl font-bold text-white">{value}</span>
              <span className="text-[10px] text-slate-400">
                {labels[rowIndex]} / {labels[colIndex]}
              </span>
            </div>
          )),
        )}
      </div>
    </Panel>
  );
}

function DecisionTreeViewer() {
  return (
    <Panel>
      <h2 className="text-lg font-bold">Decision Tree Viewer</h2>
      <div className="mt-4 space-y-3">
        {treeNodes.map((node) => (
          <div className="flex items-center gap-3" key={node.label} style={{ paddingLeft: `${node.depth * 18}px` }}>
            <span
              className={cn(
                'h-3 w-3 rounded-full',
                node.tone === 'blue' && 'bg-academy-blue',
                node.tone === 'violet' && 'bg-academy-violet',
                node.tone === 'green' && 'bg-academy-green',
              )}
            />
            <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-200">{node.label}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function DynamicAILab() {
  const [learningRate, setLearningRate] = useState(0.04);
  const [epochs, setEpochs] = useState(8);
  const [batchSize, setBatchSize] = useState(32);

  const simulatedSeries = useMemo(() => {
    const lrFactor = Math.max(0.72, Math.min(1.2, 1.05 - learningRate * 2.5));
    const batchFactor = batchSize <= 32 ? 0.95 : 1.04;
    return baseLossSeries.slice(0, epochs).map((point, index) => ({
      epoch: index + 1,
      loss: Number(Math.max(0.12, point.loss * lrFactor * batchFactor - index * 0.01).toFixed(2)),
      accuracy: Number(Math.min(0.96, point.accuracy + learningRate * 1.2 + (epochs - 6) * 0.01).toFixed(2)),
    }));
  }, [batchSize, epochs, learningRate]);

  const latest = simulatedSeries[simulatedSeries.length - 1];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-5">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-academy-green">Entorno de aprendizaje</p>
        <h1 className="mt-2 text-3xl font-bold">Dynamic AI Lab</h1>
      </div>

      <div className="grid gap-4 xl:grid-cols-[270px_minmax(0,1fr)_330px]">
        <LabSidebar />

        <section className="space-y-4">
          <TrainingSimulation
            accuracy={latest.accuracy}
            batchSize={batchSize}
            epochs={epochs}
            learningRate={learningRate}
            loss={latest.loss}
          />

          <Panel>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold">Hiperparametros</h2>
                <p className="text-sm text-slate-400">Ajusta y observa como cambia la curva de aprendizaje</p>
              </div>
              <div className="flex gap-2">
                <Button icon={Play} className="px-3">Run</Button>
                <Button
                  icon={RotateCcw}
                  onClick={() => {
                    setLearningRate(0.04);
                    setEpochs(8);
                    setBatchSize(32);
                  }}
                  variant="secondary"
                >
                  Reset
                </Button>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <SliderControl label="Learning Rate" max={0.1} min={0.01} onChange={setLearningRate} step={0.01} value={learningRate} />
              <SliderControl label="Epochs" max={8} min={3} onChange={setEpochs} value={epochs} />
              <SliderControl label="Batch Size" max={128} min={16} onChange={setBatchSize} step={16} value={batchSize} />
            </div>
          </Panel>
        </section>

        <aside className="space-y-4">
          <MiniLineChart color="#3B82F6" data={simulatedSeries} dataKey="loss" title="Loss Chart" />
          <MiniLineChart color="#10B981" data={simulatedSeries} dataKey="accuracy" title="Accuracy Chart" />
          <ConfusionMatrix />
          <DecisionTreeViewer />
        </aside>
      </div>
    </div>
  );
}
