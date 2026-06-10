import {
  Award,
  BarChart3,
  Brain,
  Code2,
  Flame,
  GraduationCap,
  LineChart,
  MessageSquareText,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';

export const courses = [
  {
    id: 'basico',
    level: 'Basico',
    title: 'Fundamentos de IA Aplicada',
    duration: '4 semanas',
    lessons: 24,
    accent: '#3B82F6',
    summary: 'Modelos, prompts, datasets y primeros experimentos guiados.',
    outcomes: ['Prompting efectivo', 'Analisis de datos', 'Prototipos con IA'],
  },
  {
    id: 'intermedio',
    level: 'Intermedio',
    title: 'Machine Learning en Produccion',
    duration: '7 semanas',
    lessons: 38,
    accent: '#8B5CF6',
    summary: 'Entrena, evalua y despliega modelos con buenas practicas.',
    outcomes: ['Pipelines ML', 'Validacion', 'MLOps inicial'],
  },
  {
    id: 'avanzado',
    level: 'Avanzado',
    title: 'Agentes y Deep Learning',
    duration: '10 semanas',
    lessons: 52,
    accent: '#10B981',
    summary: 'Laboratorios de agentes, vision, NLP y arquitecturas neuronales.',
    outcomes: ['RAG y agentes', 'Computer Vision', 'Fine tuning'],
  },
];

export const testimonials = [
  {
    quote: 'Pase de leer teoria a construir laboratorios utiles en la primera semana.',
    name: 'Mariana Torres',
    role: 'Product Manager',
  },
  {
    quote: 'El dashboard me ayudo a detectar mis huecos en NLP y reforzarlos con proyectos.',
    name: 'Diego Ramos',
    role: 'Data Analyst',
  },
  {
    quote: 'La simulacion de entrenamiento hizo que los hiperparametros por fin hicieran click.',
    name: 'Lucia Navarro',
    role: 'Frontend Engineer',
  },
];

export const kpis = [
  { label: 'Horas de estudio', value: '128', delta: '+14%', icon: BarChart3, tone: 'blue' },
  { label: 'Cursos completados', value: '9', delta: '+2 este mes', icon: GraduationCap, tone: 'violet' },
  { label: 'Racha de aprendizaje', value: '21 dias', delta: 'Record personal', icon: Flame, tone: 'green' },
  { label: 'Certificaciones', value: '4', delta: '1 pendiente', icon: Award, tone: 'blue' },
];

export const weeklyProgress = [
  { day: 'Lun', study: 2.2, practice: 1.4 },
  { day: 'Mar', study: 1.8, practice: 2.1 },
  { day: 'Mie', study: 2.6, practice: 2.8 },
  { day: 'Jue', study: 3.1, practice: 2.4 },
  { day: 'Vie', study: 2.4, practice: 3.2 },
  { day: 'Sab', study: 3.6, practice: 3.8 },
  { day: 'Dom', study: 2.9, practice: 2.6 },
];

export const skillRadar = [
  { skill: 'NLP', score: 82 },
  { skill: 'Computer Vision', score: 68 },
  { skill: 'Machine Learning', score: 88 },
  { skill: 'Deep Learning', score: 74 },
  { skill: 'MLOps', score: 61 },
];

export const aiRecommendations = [
  {
    title: 'Refuerza matrices de confusion',
    detail: 'Tu precision subio, pero recall en clase B necesita practica.',
    icon: Target,
  },
  {
    title: 'Completa el laboratorio de CNN',
    detail: 'Te faltan 18 minutos para desbloquear el certificado de vision.',
    icon: Brain,
  },
  {
    title: 'Prueba batch size 64',
    detail: 'Tus simulaciones recientes muestran mejor estabilidad con lotes medianos.',
    icon: Sparkles,
  },
];

export const syllabus = [
  {
    title: 'Modulo 1: Datos y preparacion',
    items: ['Limpieza de dataset', 'Normalizacion', 'Split train/test'],
  },
  {
    title: 'Modulo 2: Entrenamiento',
    items: ['Learning rate', 'Epochs', 'Batch size', 'Regularizacion'],
  },
  {
    title: 'Modulo 3: Evaluacion',
    items: ['Loss vs accuracy', 'Matriz de confusion', 'Decision tree'],
  },
];

export const videoLessons = [
  { title: 'Como aprende un modelo', time: '08:20' },
  { title: 'Hiperparametros sin misterio', time: '11:45' },
  { title: 'Debug visual del entrenamiento', time: '09:10' },
];

export const notes = [
  'Learning rate alto acelera, pero puede volver inestable la perdida.',
  'Mas epochs no siempre significa mejor generalizacion.',
  'Batch size pequeno suele introducir ruido util en el entrenamiento.',
];

export const baseLossSeries = [
  { epoch: 1, loss: 0.92, accuracy: 0.48 },
  { epoch: 2, loss: 0.74, accuracy: 0.58 },
  { epoch: 3, loss: 0.61, accuracy: 0.66 },
  { epoch: 4, loss: 0.5, accuracy: 0.73 },
  { epoch: 5, loss: 0.42, accuracy: 0.79 },
  { epoch: 6, loss: 0.36, accuracy: 0.83 },
  { epoch: 7, loss: 0.31, accuracy: 0.86 },
  { epoch: 8, loss: 0.28, accuracy: 0.88 },
];

export const confusionMatrix = [
  [48, 4, 2],
  [5, 41, 6],
  [1, 7, 44],
];

export const treeNodes = [
  { label: 'features.mean > 0.62', depth: 0, tone: 'blue' },
  { label: 'entropy <= 0.38', depth: 1, tone: 'violet' },
  { label: 'class: Vision', depth: 2, tone: 'green' },
  { label: 'tokens.count > 420', depth: 1, tone: 'violet' },
  { label: 'class: NLP', depth: 2, tone: 'green' },
];

export const navItems = [
  { id: 'landing', label: 'Landing', icon: Zap },
  { id: 'dashboard', label: 'Dashboard', icon: LineChart },
  { id: 'lab', label: 'AI Lab', icon: Code2 },
];

export const dashboardMenu = [
  { label: 'Resumen', icon: BarChart3, active: true },
  { label: 'Mis cursos', icon: GraduationCap },
  { label: 'Laboratorios', icon: Code2 },
  { label: 'Comunidad', icon: MessageSquareText },
  { label: 'Logros', icon: Trophy },
];
