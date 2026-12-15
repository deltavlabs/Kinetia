import { useEffect, useState } from 'react';
import {
  Activity,
  BookOpen,
  Calculator,
  Cpu,
  FlaskConical,
  LineChart,
  Rocket,
} from 'lucide-react';
import type { LabId, SubjectId } from '../types';
import { DeltaVOrbitalLab } from '../modules/labs/DeltaVOrbitalLab';
import { CircuitsOscilloscopeLab } from '../modules/labs/CircuitsOscilloscopeLab';
import { LogicGatesLab } from '../modules/labs/LogicGatesLab';
import { FunctionGrapherLab } from '../modules/labs/FunctionGrapherLab';
import { LiveFormulaSolverLab } from '../modules/labs/LiveFormulaSolverLab';

interface LabsViewProps {
  initialLab?: LabId | null;
  onClearInitialLab?: () => void;
  onOpenCoursesSubject?: (subjectId: SubjectId) => void;
}

const LAB_CATALOG: Array<{
  id: LabId;
  title: string;
  shortTitle: string;
  subtitle: string;
  subjectId: SubjectId;
  subjectLabel: string;
  icon: typeof Rocket;
}> = [
  {
    id: 'orbital',
    title: 'Simulador Orbital "DeltaV"',
    shortTitle: 'Orbital DeltaV',
    subtitle: 'Lanza satélites alrededor de la Tierra, Luna o Marte ajustando Δv, altitud y ángulo.',
    subjectId: 'aerospace',
    subjectLabel: 'Astronomía y Aeroespacial',
    icon: Rocket,
  },
  {
    id: 'circuits',
    title: 'Circuitos y Osciloscopio en Vivo',
    shortTitle: 'Circuitos & Scope',
    subtitle: 'Alterna entre Serie, Paralelo y RC con electrones animados y osciloscopio digital.',
    subjectId: 'electronics',
    subjectLabel: 'Tecnología y Electrónica',
    icon: Activity,
  },
  {
    id: 'logic',
    title: 'Puertas Lógicas y Álgebra Booleana',
    shortTitle: 'Puertas Lógicas',
    subtitle: 'Combina puertas AND, OR, NOT, NAND, NOR y XOR con tabla de verdad interactiva.',
    subjectId: 'computer_science',
    subjectLabel: 'Programación y Lógica',
    icon: Cpu,
  },
  {
    id: 'grapher',
    title: 'Graficadora Interactiva de Funciones',
    shortTitle: 'Graficadora',
    subtitle: 'Explora funciones con zoom/pan, derivada visual tangente e integrales de Riemann.',
    subjectId: 'matematicas',
    subjectLabel: 'Matemáticas',
    icon: LineChart,
  },
  {
    id: 'formulas',
    title: 'Formulario Vivo con Despeje Automático',
    shortTitle: 'Formulario Vivo',
    subtitle: 'Pulsa cualquier variable para despejar simbólicamente con KaTeX y conversión de unidades.',
    subjectId: 'fisica',
    subjectLabel: 'Física · Química · Ingeniería',
    icon: Calculator,
  },
];

export function LabsView({
  initialLab,
  onClearInitialLab,
  onOpenCoursesSubject,
}: LabsViewProps) {
  const [activeLab, setActiveLab] = useState<LabId>(initialLab ?? 'orbital');

  useEffect(() => {
    if (initialLab) {
      setActiveLab(initialLab);
      onClearInitialLab?.();
    }
  }, [initialLab, onClearInitialLab]);

  const currentMeta = LAB_CATALOG.find((l) => l.id === activeLab) ?? LAB_CATALOG[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            <FlaskConical className="w-4 h-4" />
            Suite de Laboratorios Interactivos STEM · 100% Tiempo Real
          </p>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
            {currentMeta.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl">
            {currentMeta.subtitle}
          </p>
        </div>

        {onOpenCoursesSubject && (
          <button
            type="button"
            onClick={() => onOpenCoursesSubject(currentMeta.subjectId)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-sky-500 px-4 py-2.5 text-xs font-extrabold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shrink-0"
          >
            <BookOpen className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            Ir al curso: {currentMeta.subjectLabel}
          </button>
        )}
      </div>

      {/* 5-Lab Switcher */}
      <div
        role="tablist"
        aria-label="Laboratorios interactivos"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5"
      >
        {LAB_CATALOG.map((lab) => {
          const Icon = lab.icon;
          const selected = lab.id === activeLab;
          return (
            <button
              key={lab.id}
              role="tab"
              aria-selected={selected}
              type="button"
              data-testid={`lab-tab-${lab.id}`}
              onClick={() => setActiveLab(lab.id)}
              className={`rounded-2xl border p-3.5 text-left transition-all cursor-pointer flex items-center gap-3 ${
                selected
                  ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-sky-100 shadow-xs'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-sky-400'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  selected
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Icon className="w-4.5 h-4.5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-black truncate">{lab.shortTitle}</div>
                <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                  {lab.subjectLabel}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Laboratory Workspace */}
      <div>
        {activeLab === 'orbital' && <DeltaVOrbitalLab />}
        {activeLab === 'circuits' && <CircuitsOscilloscopeLab />}
        {activeLab === 'logic' && <LogicGatesLab />}
        {activeLab === 'grapher' && <FunctionGrapherLab />}
        {activeLab === 'formulas' && <LiveFormulaSolverLab />}
      </div>
    </div>
  );
}
