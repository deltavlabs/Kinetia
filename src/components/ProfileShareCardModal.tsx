import { useEffect, useRef, useState } from 'react';
import { Download, Share2, X } from 'lucide-react';
import type { SubjectId } from '../types';
import { TRIVIA_CHARACTER_MAP } from './TriviaCharacters';
import { useLanguage } from '../context/LanguageContext';

interface ProfileShareCardModalProps {
  open: boolean;
  onClose: () => void;
  displayName: string;
  levelNumber: number;
  leagueName: string;
  totalXp: number;
  streakDays: number;
  completedLessonsCount: number;
  collectedCharacters: SubjectId[];
}

export function ProfileShareCardModal({
  open,
  onClose,
  displayName,
  levelNumber,
  leagueName,
  totalXp,
  streakDays,
  completedLessonsCount,
  collectedCharacters,
}: ProfileShareCardModalProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 1200;
    const h = 630;
    canvas.width = w;
    canvas.height = h;

    // Background gradient (deep navy to cobalt)
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#020617');
    bg.addColorStop(0.55, '#0F172A');
    bg.addColorStop(1, '#0C4A6E');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle geometric orbital arcs
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(980, 170, 220, 88, -0.35, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(980, 170, 220, 88, 0.55, 0, Math.PI * 2);
    ctx.stroke();

    // Card frame border
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, w - 48, h - 48);

    // Brand top-left: Kinetia + DeltaV Labs
    ctx.fillStyle = '#0284C7';
    ctx.beginPath();
    ctx.roundRect(64, 58, 56, 56, 14);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(92, 86, 18, 8, -0.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(92, 86, 18, 8, 0.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(92, 86, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '900 32px Inter, system-ui, sans-serif';
    ctx.fillText('KINETIA', 136, 86);
    ctx.fillStyle = '#38BDF8';
    ctx.font = '700 16px Inter, system-ui, sans-serif';
    ctx.fillText(
      isEn
        ? 'by DeltaV Labs · Interactive STEM Platform'
        : 'by DeltaV Labs · Plataforma Interactiva STEM',
      136,
      111
    );

    // Student Name & Level
    ctx.fillStyle = '#94A3B8';
    ctx.font = '700 18px Inter, system-ui, sans-serif';
    ctx.fillText(isEn ? 'OFFICIAL STUDENT PROFILE' : 'PERFIL OFICIAL DE ESTUDIANTE', 64, 196);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 56px Inter, system-ui, sans-serif';
    ctx.fillText(displayName.slice(0, 24), 64, 258);

    // League & Level subtitle
    ctx.fillStyle = '#38BDF8';
    ctx.font = '800 24px Inter, system-ui, sans-serif';
    ctx.fillText(
      isEn ? `Level ${levelNumber}  ·  ${leagueName}` : `Nivel ${levelNumber}  ·  ${leagueName}`,
      64,
      302
    );

    // 4 Stat boxes
    const stats = [
      {
        label: isEn ? 'TOTAL XP' : 'XP TOTAL',
        value: `${totalXp.toLocaleString(isEn ? 'en-US' : 'es-ES')}`,
        color: '#38BDF8',
      },
      {
        label: isEn ? 'ACTIVE STREAK' : 'RACHA ACTIVA',
        value: isEn ? `${streakDays} days` : `${streakDays} días`,
        color: '#F59E0B',
      },
      {
        label: isEn ? 'LESSONS' : 'LECCIONES',
        value: `${completedLessonsCount}`,
        color: '#10B981',
      },
      {
        label: 'KINETIA TRIVIA',
        value: `${collectedCharacters.length} / 8`,
        color: '#A78BFA',
      },
    ];
    stats.forEach((st, idx) => {
      const bx = 64 + idx * 272;
      const by = 344;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.beginPath();
      ctx.roundRect(bx, by, 252, 112, 16);
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#94A3B8';
      ctx.font = '800 14px Inter, system-ui, sans-serif';
      ctx.fillText(st.label, bx + 22, by + 36);

      ctx.fillStyle = st.color;
      ctx.font = '900 36px Inter, system-ui, sans-serif';
      ctx.fillText(st.value, bx + 22, by + 86);
    });

    // Collected Trivia Characters bar
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '700 16px Inter, system-ui, sans-serif';
    const charNames = collectedCharacters
      .map((id) => TRIVIA_CHARACTER_MAP[id]?.name)
      .filter(Boolean);
    ctx.fillText(
      charNames.length > 0
        ? `${isEn ? 'Collected characters' : 'Personajes coleccionados'}: ${charNames.join(' · ')}`
        : isEn
        ? '8 STEM subjects · 5 real-time laboratories · Kinetia Trivia'
        : '8 asignaturas STEM · 5 laboratorios en tiempo real · Kinetia Trivia',
      64,
      512
    );

    // Footer URL
    ctx.fillStyle = '#64748B';
    ctx.font = '700 18px monospace';
    ctx.fillText('kinetia-edu.vercel.app', 64, 574);

    ctx.fillStyle = '#38BDF8';
    ctx.font = '800 18px Inter, system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(isEn ? 'DeltaV Labs · STEM for everyone' : 'DeltaV Labs · STEM para todos', w - 64, 574);
    ctx.textAlign = 'left';

    setDataUrl(canvas.toDataURL('image/png'));
  }, [
    open,
    isEn,
    displayName,
    levelNumber,
    leagueName,
    totalXp,
    streakDays,
    completedLessonsCount,
    collectedCharacters,
  ]);

  if (!open) return null;

  const handleDownload = () => {
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `kinetia-profile-${displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
    link.click();
  };

  return (
    <div
      data-testid="profile-share-card-modal"
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-sky-600 dark:text-sky-400" />
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              {isEn
                ? 'Shareable Profile Card (1200×630 PNG)'
                : 'Tarjeta de Perfil Compartible (1200×630 PNG)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close' : 'Cerrar'}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          {isEn
            ? 'Ready to share on LinkedIn, Instagram, or WhatsApp with your Kinetia and DeltaV Labs progress.'
            : 'Lista para publicar en LinkedIn, Instagram o WhatsApp con tu progreso en Kinetia y DeltaV Labs.'}
        </p>

        <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950">
          <canvas ref={canvasRef} className="w-full h-auto block" />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {isEn ? 'Close' : 'Cerrar'}
          </button>
          <button
            type="button"
            data-testid="download-profile-card-png"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 text-xs sm:text-sm font-extrabold cursor-pointer"
          >
            <Download className="w-4 h-4" />
            {isEn ? 'Download PNG image' : 'Descargar imagen PNG'}
          </button>
        </div>
      </div>
    </div>
  );
}
