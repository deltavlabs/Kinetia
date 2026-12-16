import type { QuizDiagramId } from '../../engine/quiz';
import { useLanguage } from '../../context/LanguageContext';

interface QuizDiagramProps {
  id: QuizDiagramId;
}

export function QuizDiagram({ id }: QuizDiagramProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  return (
    <div className="w-full rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 p-3 sm:p-4 flex items-center justify-center">
      <svg
        viewBox="0 0 360 160"
        role="img"
        aria-label={isEn ? `Illustrative diagram for question ${id}` : `Diagrama ilustrativo de la pregunta ${id}`}
        className="w-full max-w-[360px] h-36 sm:h-40 text-slate-800 dark:text-slate-100"
      >
        {id === 'projectile_apex' && (
          <>
            <line x1="24" y1="138" x2="336" y2="138" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
            <path
              d="M 40 136 Q 180 -10 320 136"
              fill="none"
              stroke="#0284C7"
              strokeWidth="3"
              strokeDasharray="6 5"
            />
            <circle cx="180" cy="63" r="9" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="180" y1="63" x2="232" y2="63" stroke="#10B981" strokeWidth="3" />
            <polygon points="236,63 226,57 226,69" fill="#10B981" />
            <text x="198" y="53" fontSize="12" fontFamily="IBM Plex Mono, monospace" fill="#10B981" fontWeight="700">
              vₓ ?
            </text>
            <text x="158" y="34" fontSize="12" fontFamily="IBM Plex Mono, monospace" fill="currentColor" fontWeight="600">
              {isEn ? 'Apex (h max)' : 'Cima (h máx)'}
            </text>
          </>
        )}

        {id === 'ohm_double_r' && (
          <>
            <rect x="65" y="32" width="230" height="96" rx="8" fill="none" stroke="currentColor" strokeWidth="3" strokeOpacity="0.65" />
            <rect x="47" y="58" width="36" height="44" rx="6" fill="#F59E0B" />
            <text x="65" y="85" textAnchor="middle" fontSize="13" fontFamily="IBM Plex Mono, monospace" fill="#0F172A" fontWeight="700">
              V
            </text>
            <rect x="142" y="18" width="76" height="28" rx="6" fill="#0284C7" />
            <text x="180" y="36" textAnchor="middle" fontSize="13" fontFamily="IBM Plex Mono, monospace" fill="#FFFFFF" fontWeight="700">
              R → 2R
            </text>
            <circle cx="180" cy="128" r="14" fill="#10B981" />
            <text x="180" y="133" textAnchor="middle" fontSize="12" fontFamily="IBM Plex Mono, monospace" fill="#FFFFFF" fontWeight="700">
              I?
            </text>
          </>
        )}

        {id === 'truss_triangle' && (
          <>
            {/* Square (collapsible) */}
            <g transform="translate(36, 36)">
              <rect x="0" y="0" width="84" height="84" fill="none" stroke="#EF4444" strokeWidth="3" />
              <line x1="-18" y1="16" x2="-4" y2="16" stroke="#EF4444" strokeWidth="3" />
              <polygon points="0,16 -8,11 -8,21" fill="#EF4444" />
              <text x="42" y="106" textAnchor="middle" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="#EF4444" fontWeight="600">
                {isEn ? 'Deforms' : 'Se deforma'}
              </text>
            </g>
            {/* Triangle truss (rigid) */}
            <g transform="translate(185, 36)">
              <polygon points="0,84 65,0 130,84" fill="none" stroke="#10B981" strokeWidth="3.2" />
              <line x1="65" y1="0" x2="65" y2="84" stroke="#10B981" strokeWidth="2.4" strokeDasharray="4 3" />
              <circle cx="0" cy="84" r="5" fill="#10B981" />
              <circle cx="65" cy="0" r="5" fill="#10B981" />
              <circle cx="130" cy="84" r="5" fill="#10B981" />
              <text x="65" y="106" textAnchor="middle" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="#10B981" fontWeight="600">
                {isEn ? 'Triangular truss' : 'Celosía triangular'}
              </text>
            </g>
          </>
        )}

        {id === 'gears_direction' && (
          <>
            {[
              { cx: 88, label: 'A', color: '#0284C7', dir: '↻' },
              { cx: 180, label: 'B', color: '#F59E0B', dir: '?' },
              { cx: 272, label: 'C', color: '#10B981', dir: '?' },
            ].map((g) => (
              <g key={g.label}>
                <circle cx={g.cx} cy="80" r="40" fill="none" stroke={g.color} strokeWidth="6" strokeDasharray="10 6" />
                <circle cx={g.cx} cy="80" r="26" fill={g.color} fillOpacity="0.18" stroke={g.color} strokeWidth="2" />
                <text x={g.cx} y="76" textAnchor="middle" fontSize="14" fontFamily="IBM Plex Mono, monospace" fill="currentColor" fontWeight="700">
                  {g.label}
                </text>
                <text x={g.cx} y="95" textAnchor="middle" fontSize="15" fontFamily="IBM Plex Mono, monospace" fill={g.color} fontWeight="700">
                  {g.dir}
                </text>
              </g>
            ))}
          </>
        )}

        {id === 'wave_frequency' && (
          <>
            <line x1="20" y1="50" x2="340" y2="50" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
            <line x1="20" y1="115" x2="340" y2="115" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
            <path
              d="M 24 50 Q 64 16 104 50 T 184 50 T 264 50 T 344 50"
              fill="none"
              stroke="#0284C7"
              strokeWidth="3"
            />
            <text x="26" y="24" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="#0284C7" fontWeight="700">
              {isEn ? 'Wave A (2 cycles)' : 'Onda A (2 ciclos)'}
            </text>
            <path
              d="M 24 115 Q 44 82 64 115 T 104 115 T 144 115 T 184 115 T 224 115 T 264 115 T 304 115 T 344 115"
              fill="none"
              stroke="#10B981"
              strokeWidth="3"
            />
            <text x="26" y="92" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="#10B981" fontWeight="700">
              {isEn ? 'Wave B (4 cycles)' : 'Onda B (4 ciclos)'}
            </text>
          </>
        )}

        {id === 'lever_fulcrum' && (
          <>
            <line x1="34" y1="96" x2="326" y2="96" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
            <polygon points="120,98 102,136 138,136" fill="#64748B" />
            <rect x="46" y="56" width="42" height="38" rx="6" fill="#F43F5E" />
            <text x="67" y="79" textAnchor="middle" fontSize="12" fontFamily="IBM Plex Mono, monospace" fill="#FFFFFF" fontWeight="700">
              60kg
            </text>
            <text x="92" y="118" textAnchor="middle" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="currentColor">
              1 m
            </text>
            <text x="220" y="118" textAnchor="middle" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="currentColor">
              3 m
            </text>
            <line x1="306" y1="42" x2="306" y2="88" stroke="#0284C7" strokeWidth="3.5" />
            <polygon points="306,93 299,82 313,82" fill="#0284C7" />
            <text x="306" y="34" textAnchor="middle" fontSize="12" fontFamily="IBM Plex Mono, monospace" fill="#0284C7" fontWeight="700">
              F = ?
            </text>
          </>
        )}

        {id === 'water_pressure' && (
          <>
            <rect x="64" y="22" width="110" height="120" rx="6" fill="#0EA5E9" fillOpacity="0.22" stroke="#0284C7" strokeWidth="3" />
            <path d="M 174 48 Q 204 52 214 142" fill="none" stroke="#0284C7" strokeWidth="3" strokeDasharray="5 3" />
            <path d="M 174 84 Q 230 92 252 142" fill="none" stroke="#0284C7" strokeWidth="3" strokeDasharray="5 3" />
            <path d="M 174 120 Q 260 124 300 142" fill="none" stroke="#0284C7" strokeWidth="3.5" />
            <circle cx="174" cy="48" r="4" fill="#EF4444" />
            <circle cx="174" cy="84" r="4" fill="#F59E0B" />
            <circle cx="174" cy="120" r="4" fill="#10B981" />
            <text x="119" y="86" textAnchor="middle" fontSize="12" fontFamily="IBM Plex Mono, monospace" fill="#0284C7" fontWeight="700">
              H₂O
            </text>
          </>
        )}

        {id === 'series_vs_parallel' && (
          <>
            <rect x="64" y="24" width="232" height="112" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.65" strokeWidth="3" />
            <line x1="184" y1="24" x2="184" y2="136" stroke="currentColor" strokeOpacity="0.65" strokeWidth="3" />
            <rect x="46" y="60" width="36" height="40" rx="6" fill="#F59E0B" />
            <text x="64" y="84" textAnchor="middle" fontSize="12" fontFamily="IBM Plex Mono, monospace" fill="#0F172A" fontWeight="700">
              V
            </text>
            {/* Branch 1: broken bulb */}
            <circle cx="184" cy="80" r="16" fill="#EF4444" fillOpacity="0.2" stroke="#EF4444" strokeWidth="2.5" />
            <line x1="176" y1="72" x2="192" y2="88" stroke="#EF4444" strokeWidth="2.5" />
            <line x1="192" y1="72" x2="176" y2="88" stroke="#EF4444" strokeWidth="2.5" />
            {/* Branch 2: bulb 2 */}
            <circle cx="296" cy="80" r="16" fill="#FACC15" fillOpacity="0.35" stroke="#EAB308" strokeWidth="2.5" />
            <text x="296" y="85" textAnchor="middle" fontSize="13" fontFamily="IBM Plex Mono, monospace" fill="currentColor" fontWeight="700">
              ?
            </text>
          </>
        )}

        {id === 'pulley_advantage' && (
          <>
            <line x1="90" y1="18" x2="270" y2="18" stroke="currentColor" strokeWidth="4" />
            <line x1="150" y1="18" x2="150" y2="76" stroke="#0284C7" strokeWidth="3" />
            <line x1="210" y1="18" x2="210" y2="76" stroke="#0284C7" strokeWidth="3" />
            <polygon points="210,24 204,36 216,36" fill="#10B981" />
            <circle cx="180" cy="76" r="30" fill="#0284C7" fillOpacity="0.16" stroke="#0284C7" strokeWidth="3" />
            <rect x="154" y="114" width="52" height="34" rx="6" fill="#F43F5E" />
            <text x="180" y="136" textAnchor="middle" fontSize="12" fontFamily="IBM Plex Mono, monospace" fill="#FFFFFF" fontWeight="700">
              100 N
            </text>
            <text x="242" y="42" fontSize="12" fontFamily="IBM Plex Mono, monospace" fill="#10B981" fontWeight="700">
              F = ?
            </text>
          </>
        )}

        {id === 'inclined_plane' && (
          <>
            <polygon points="48,136 300,136 300,44" fill="#6366F1" fillOpacity="0.16" stroke="#6366F1" strokeWidth="3" />
            <g transform="translate(158, 92) rotate(-20)">
              <rect x="-22" y="-28" width="44" height="28" rx="5" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
              <line x1="24" y1="-14" x2="62" y2="-14" stroke="#10B981" strokeWidth="3" />
              <polygon points="66,-14 56,-20 56,-8" fill="#10B981" />
            </g>
            <text x="316" y="96" fontSize="12" fontFamily="IBM Plex Mono, monospace" fill="currentColor" fontWeight="600">
              h
            </text>
            <text x="168" y="152" textAnchor="middle" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="currentColor">
              {isEn ? 'Frictionless ramp' : 'Rampa sin fricción'}
            </text>
          </>
        )}
      </svg>
    </div>
  );
}
