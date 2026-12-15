import { useCallback, useEffect, useRef, useState } from 'react';
import { Eraser, Grid3X3, Pencil, Trash2, Undo2, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface Point {
  x: number;
  y: number;
}

interface Stroke {
  tool: 'pen' | 'eraser';
  colorId: 'ink' | 'blue' | 'red';
  width: number;
  points: Point[];
}

interface WhiteboardOverlayProps {
  theme: 'light' | 'dark';
}

export function WhiteboardOverlay({ theme }: WhiteboardOverlayProps) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen');
  const [colorId, setColorId] = useState<'ink' | 'blue' | 'red'>('ink');
  const [gridEnabled, setGridEnabled] = useState(true);
  const [strokes, setStrokes] = useState<Stroke[]>([]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const drawingRef = useRef(false);
  const activeStrokeRef = useRef<Stroke | null>(null);

  const resolveColor = useCallback(
    (c: 'ink' | 'blue' | 'red') => {
      if (c === 'blue') return theme === 'dark' ? '#38BDF8' : '#0284C7';
      if (c === 'red') return theme === 'dark' ? '#FB7185' : '#DC2626';
      return theme === 'dark' ? '#F8FAFC' : '#0F172A';
    },
    [theme]
  );

  const redrawAll = useCallback(
    (strokeList: Stroke[], inProgress?: Stroke | null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.scale(dpr, dpr);

      const drawOne = (st: Stroke) => {
        if (st.points.length === 0) return;
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = st.width;
        if (st.tool === 'eraser') {
          ctx.globalCompositeOperation = 'destination-out';
          ctx.strokeStyle = 'rgba(0,0,0,1)';
        } else {
          ctx.globalCompositeOperation = 'source-over';
          ctx.strokeStyle = resolveColor(st.colorId);
        }

        ctx.beginPath();
        ctx.moveTo(st.points[0].x, st.points[0].y);
        if (st.points.length === 1) {
          ctx.lineTo(st.points[0].x + 0.1, st.points[0].y + 0.1);
        } else {
          for (let i = 1; i < st.points.length; i++) {
            ctx.lineTo(st.points[i].x, st.points[i].y);
          }
        }
        ctx.stroke();
        ctx.restore();
      };

      for (const s of strokeList) drawOne(s);
      if (inProgress) drawOne(inProgress);
      ctx.restore();
    },
    [resolveColor]
  );

  // Sync canvas DPR resolution on open and resize
  useEffect(() => {
    if (!open) return;
    const resize = () => {
      const canvas = canvasRef.current;
      const box = containerRef.current;
      if (!canvas || !box) return;
      const rect = box.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      redrawAll(strokes, activeStrokeRef.current);
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [open, strokes, redrawAll]);

  useEffect(() => {
    if (open) redrawAll(strokes, activeStrokeRef.current);
  }, [open, strokes, theme, redrawAll]);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getLocalPoint(e);
    const stroke: Stroke = {
      tool,
      colorId,
      width: tool === 'eraser' ? 18 : 2.6,
      points: [pt],
    };
    activeStrokeRef.current = stroke;
    redrawAll(strokes, stroke);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !activeStrokeRef.current) return;
    const pt = getLocalPoint(e);
    activeStrokeRef.current.points.push(pt);
    redrawAll(strokes, activeStrokeRef.current);
  };

  const finishStroke = () => {
    if (!drawingRef.current || !activeStrokeRef.current) return;
    const completed = activeStrokeRef.current;
    drawingRef.current = false;
    activeStrokeRef.current = null;
    setStrokes((prev) => [...prev, completed]);
  };

  const handleUndo = () => {
    setStrokes((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    activeStrokeRef.current = null;
    setStrokes([]);
  };

  return (
    <>
      {/* Discreet Floating Pencil Trigger stacked cleanly above Toolbox */}
      <button
        type="button"
        data-testid="whiteboard-trigger-btn"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={t('whiteboard.button')}
        className="fixed bottom-[68px] right-4 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm font-bold shadow-lg border border-slate-200 dark:border-slate-700 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer"
      >
        <Pencil className="w-4 h-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
        <span className="hidden sm:inline">{t('whiteboard.button')}</span>
      </button>

      {/* Collapsible Side Whiteboard Panel */}
      {open && (
        <aside
          data-testid="whiteboard-panel"
          aria-label={t('whiteboard.title')}
          className="fixed top-[112px] bottom-[72px] right-3 left-3 sm:left-auto sm:w-[460px] lg:w-[540px] z-40 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Pencil className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                {t('whiteboard.title')}
              </h2>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                ({strokes.length})
              </span>
            </div>
            <button
              type="button"
              data-testid="whiteboard-close"
              onClick={() => setOpen(false)}
              aria-label={t('common.close')}
              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Controls Toolbar */}
          <div className="px-3 py-2.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-white dark:bg-slate-900">
            <div className="flex items-center gap-1.5">
              {/* 3 Pen Colors */}
              {(
                [
                  { id: 'ink', swatch: theme === 'dark' ? 'bg-slate-100' : 'bg-slate-900', label: t('whiteboard.colorInk') },
                  { id: 'blue', swatch: 'bg-sky-600', label: t('whiteboard.colorBlue') },
                  { id: 'red', swatch: 'bg-rose-600', label: t('whiteboard.colorRed') },
                ] as const
              ).map((c) => {
                const active = tool === 'pen' && colorId === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    data-testid={`wb-color-${c.id}`}
                    aria-label={c.label}
                    aria-pressed={active}
                    onClick={() => {
                      setTool('pen');
                      setColorId(c.id);
                    }}
                    className={`w-7 h-7 rounded-lg border grid place-items-center transition-all cursor-pointer ${
                      active
                        ? 'border-sky-500 ring-2 ring-sky-500/30 bg-sky-50 dark:bg-sky-950/60'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-400'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full ${c.swatch}`} />
                  </button>
                );
              })}

              {/* Eraser */}
              <button
                type="button"
                data-testid="wb-eraser-btn"
                aria-label={t('whiteboard.eraser')}
                aria-pressed={tool === 'eraser'}
                onClick={() => setTool('eraser')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                  tool === 'eraser'
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{t('whiteboard.eraser')}</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Grid Paper Toggle */}
              <button
                type="button"
                data-testid="wb-grid-toggle"
                aria-pressed={gridEnabled}
                onClick={() => setGridEnabled((g) => !g)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                  gridEnabled
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Grid3X3 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('whiteboard.grid')}</span>
              </button>

              {/* Undo */}
              <button
                type="button"
                data-testid="wb-undo-btn"
                disabled={strokes.length === 0}
                onClick={handleUndo}
                aria-label={t('whiteboard.undo')}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
              >
                <Undo2 className="w-3.5 h-3.5" />
              </button>

              {/* Clear All */}
              <button
                type="button"
                data-testid="wb-clear-btn"
                disabled={strokes.length === 0}
                onClick={handleClear}
                aria-label={t('whiteboard.clear')}
                className="p-1.5 rounded-lg border border-rose-200 dark:border-rose-900/70 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 disabled:opacity-40 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Drawing Surface with Separate Non-Destructive Grid Layer */}
          <div
            ref={containerRef}
            className="relative flex-1 bg-white dark:bg-slate-950 overflow-hidden select-none"
          >
            {gridEnabled && (
              <div
                data-testid="wb-grid-bg"
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage:
                    theme === 'dark'
                      ? 'linear-gradient(to right, rgba(148,163,184,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.14) 1px, transparent 1px)'
                      : 'linear-gradient(to right, rgba(14,165,233,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,165,233,0.14) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />
            )}

            <canvas
              ref={canvasRef}
              data-testid="whiteboard-canvas"
              data-strokes={strokes.length}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishStroke}
              onPointerCancel={finishStroke}
              className="relative z-10 w-full h-full touch-none cursor-crosshair block"
            />
          </div>

          <div className="px-4 py-2 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 text-[11px] text-slate-500 dark:text-slate-400">
            {t('whiteboard.hint')}
          </div>
        </aside>
      )}
    </>
  );
}
