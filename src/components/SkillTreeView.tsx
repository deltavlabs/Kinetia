import { ArrowDown, ArrowRight, CheckCircle2, Compass, Crown, PlayCircle } from 'lucide-react';
import type { CourseBranch } from '../data/curriculum';
import { isBranchCompleted } from '../data/curriculum';
import { useLanguage } from '../context/LanguageContext';

interface SkillTreeViewProps {
  branches: CourseBranch[];
  completedLessons: Record<string, boolean>;
  onSelectBranch: (branch: CourseBranch) => void;
}

type NodeState = 'completed' | 'available' | 'next';

interface TreeNodeInfo {
  branch: CourseBranch;
  index: number;
  lessonsDone: number;
  totalLessons: number;
  pct: number;
  state: NodeState;
}

export function SkillTreeView({
  branches,
  completedLessons,
  onSelectBranch,
}: SkillTreeViewProps) {
  const { t, topicTitle } = useLanguage();

  // Compute node states: completed -> green/gold; first incomplete (or in-progress) -> available; remaining -> next
  const firstIncompleteIdx = branches.findIndex(
    (b) => !isBranchCompleted(b, completedLessons)
  );

  const nodes: TreeNodeInfo[] = branches.map((branch, index) => {
    const totalLessons = branch.lessons.length;
    const lessonsDone = branch.lessons.filter((l) => completedLessons[l.id]).length;
    const pct = totalLessons > 0 ? Math.round((lessonsDone / totalLessons) * 100) : 0;
    const done = isBranchCompleted(branch, completedLessons);

    let state: NodeState = 'next';
    if (done) {
      state = 'completed';
    } else if (index === firstIncompleteIdx || lessonsDone > 0) {
      state = 'available';
    }

    return { branch, index, lessonsDone, totalLessons, pct, state };
  });

  // Group into rows of 3 for desktop serpentine skill-tree layout
  const COLS = 3;
  const rows: TreeNodeInfo[][] = [];
  for (let i = 0; i < nodes.length; i += COLS) {
    rows.push(nodes.slice(i, i + COLS));
  }

  return (
    <div data-testid="skill-tree-view" className="space-y-5">
      {/* Legend & interaction hint */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          {t('skillTree.clickHint')}
        </p>
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700 dark:text-slate-200">
          <span className="inline-flex items-center gap-1.5">
            <Crown className="w-4 h-4 text-amber-500" aria-hidden="true" />
            {t('skillTree.legendCompleted')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <PlayCircle className="w-4 h-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            {t('skillTree.legendAvailable')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-slate-400" aria-hidden="true" />
            {t('skillTree.legendRecommended')}
          </span>
        </div>
      </div>

      {/* Interactive RPG-style Skill Tree Canvas */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 sm:p-6 lg:p-8 space-y-6">
        {rows.map((rowNodes, rowIdx) => {
          const isReversed = rowIdx % 2 === 1;
          const displayRow = isReversed ? [...rowNodes].reverse() : rowNodes;
          const hasNextRow = rowIdx < rows.length - 1;
          const lastInRowNode = rowNodes[rowNodes.length - 1];
          const connectorCompleted = lastInRowNode?.state === 'completed';

          return (
            <div key={rowIdx} className="space-y-4">
              {/* Row of connected nodes */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 relative items-stretch">
                {/* Horizontal SVG connector rail on desktop */}
                {rowNodes.length > 1 && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 900 40"
                    preserveAspectRatio="none"
                    className="hidden md:block absolute left-[16%] right-[16%] top-1/2 -translate-y-1/2 w-[68%] h-8 pointer-events-none z-0"
                  >
                    <defs>
                      <marker
                        id={`arrow-done-${rowIdx}`}
                        markerWidth="8"
                        markerHeight="8"
                        refX="6"
                        refY="4"
                        orient="auto"
                      >
                        <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
                      </marker>
                      <marker
                        id={`arrow-next-${rowIdx}`}
                        markerWidth="8"
                        markerHeight="8"
                        refX="6"
                        refY="4"
                        orient="auto"
                      >
                        <path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8" />
                      </marker>
                    </defs>
                    {rowNodes.length >= 2 && (
                      <line
                        x1={isReversed ? 440 : 40}
                        y1={20}
                        x2={isReversed ? 60 : 420}
                        y2={20}
                        stroke={rowNodes[0].state === 'completed' ? '#10b981' : '#94a3b8'}
                        strokeWidth={rowNodes[0].state === 'completed' ? 4 : 3}
                        strokeDasharray={rowNodes[0].state === 'completed' ? undefined : '8 6'}
                        markerEnd={
                          rowNodes[0].state === 'completed'
                            ? `url(#arrow-done-${rowIdx})`
                            : `url(#arrow-next-${rowIdx})`
                        }
                      />
                    )}
                    {rowNodes.length === 3 && (
                      <line
                        x1={isReversed ? 860 : 480}
                        y1={20}
                        x2={isReversed ? 480 : 860}
                        y2={20}
                        stroke={rowNodes[1].state === 'completed' ? '#10b981' : '#94a3b8'}
                        strokeWidth={rowNodes[1].state === 'completed' ? 4 : 3}
                        strokeDasharray={rowNodes[1].state === 'completed' ? undefined : '8 6'}
                        markerEnd={
                          rowNodes[1].state === 'completed'
                            ? `url(#arrow-done-${rowIdx})`
                            : `url(#arrow-next-${rowIdx})`
                        }
                      />
                    )}
                  </svg>
                )}

                {displayRow.map((node) => {
                  const localized = topicTitle(node.branch.title).text;
                  const isCompleted = node.state === 'completed';
                  const isAvailable = node.state === 'available';

                  const cardClasses = isCompleted
                    ? 'border-amber-400 dark:border-amber-500/80 bg-gradient-to-b from-emerald-50 to-amber-50 dark:from-emerald-950 dark:to-slate-900 shadow-sm'
                    : isAvailable
                    ? 'border-sky-500 dark:border-sky-400 bg-white dark:bg-slate-900 ring-2 ring-sky-500/25 shadow-md'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-400 dark:hover:border-slate-600';

                  return (
                    <div key={node.branch.id} className="relative z-10 flex flex-col">
                      <button
                        type="button"
                        data-testid={`skill-node-${node.index}`}
                        data-node-state={node.state}
                        onClick={() => onSelectBranch(node.branch)}
                        className={`w-full h-full text-left rounded-2xl border-2 p-4 sm:p-5 transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 flex flex-col justify-between gap-3 cursor-pointer ${cardClasses}`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-2">
                              <span
                                className={`w-8 h-8 rounded-xl grid place-items-center text-xs font-mono font-extrabold shrink-0 ${
                                  isCompleted
                                    ? 'bg-emerald-600 text-white'
                                    : isAvailable
                                    ? 'bg-sky-600 text-white'
                                    : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                                }`}
                              >
                                {isCompleted ? (
                                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                                ) : (
                                  String(node.index + 1).padStart(2, '0')
                                )}
                              </span>
                              <span
                                className={`text-[11px] font-mono font-bold uppercase ${
                                  isCompleted
                                    ? 'text-amber-700 dark:text-amber-400'
                                    : isAvailable
                                    ? 'text-sky-700 dark:text-sky-400'
                                    : 'text-slate-500 dark:text-slate-400'
                                }`}
                              >
                                {isCompleted
                                  ? t('skillTree.statusCompleted')
                                  : isAvailable
                                  ? t('skillTree.statusAvailable')
                                  : t('skillTree.statusNext')}
                              </span>
                            </span>

                            <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300 tabular-nums">
                              {node.lessonsDone}/{node.totalLessons}
                            </span>
                          </div>

                          <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                            {localized}
                          </h3>

                          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                            {node.branch.description}
                          </p>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                          <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                isCompleted
                                  ? 'bg-gradient-to-r from-emerald-500 to-amber-500'
                                  : isAvailable
                                  ? 'bg-sky-600 dark:bg-sky-400'
                                  : 'bg-slate-400 dark:bg-slate-600'
                              }`}
                              style={{ width: `${node.pct}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between text-[11px] font-bold">
                            <span className="text-slate-500 dark:text-slate-400 font-mono">
                              {node.pct}%
                            </span>
                            <span className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-400">
                              <span>{t('courses.studyTopic')}</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                          </div>
                        </div>
                      </button>

                      {/* Mobile vertical connector arrow between nodes */}
                      {node.index < nodes.length - 1 && (
                        <div className="md:hidden flex justify-center py-1.5 text-slate-400">
                          <ArrowDown
                            className={`w-4 h-4 ${
                              isCompleted ? 'text-emerald-500' : 'text-slate-400'
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Desktop serpentine vertical turn connector between rows */}
              {hasNextRow && (
                <div
                  className={`hidden md:flex ${
                    isReversed ? 'justify-start pl-[15%]' : 'justify-end pr-[15%]'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-0.5 h-6 ${
                        connectorCompleted
                          ? 'bg-emerald-500'
                          : 'border-l-2 border-dashed border-slate-400 dark:border-slate-600'
                      }`}
                    />
                    <ArrowDown
                      className={`w-4 h-4 -mt-1 ${
                        connectorCompleted ? 'text-emerald-500' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
