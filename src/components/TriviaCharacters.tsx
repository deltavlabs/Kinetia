import React from 'react';
import type { SubjectId } from '../types';
import { useLanguage } from '../context/LanguageContext';

export interface TriviaCharacterMeta {
  id: SubjectId;
  name: string;
  subjectLabel: string;
  subjectLabelEn: string;
  color: string;
  bgTint: string;
  tagline: string;
  taglineEn: string;
}

export const TRIVIA_CHARACTERS: TriviaCharacterMeta[] = [
  {
    id: 'matematicas',
    name: 'Sigma',
    subjectLabel: 'Matemáticas',
    subjectLabelEn: 'Mathematics',
    color: '#2563EB',
    bgTint: '#DBEAFE',
    tagline: 'Mini robot geométrico con antenas π',
    taglineEn: 'Geometric mini robot with π antennas',
  },
  {
    id: 'fisica',
    name: 'Newton',
    subjectLabel: 'Física',
    subjectLabelEn: 'Physics',
    color: '#06B6D4',
    bgTint: '#CFFAFE',
    tagline: 'Manzana atómica con electrones orbitando',
    taglineEn: 'Atomic apple with orbiting electrons',
  },
  {
    id: 'quimica',
    name: 'Alqui',
    subjectLabel: 'Química',
    subjectLabelEn: 'Chemistry',
    color: '#10B981',
    bgTint: '#D1FAE5',
    tagline: 'Matraz Erlenmeyer sonriente con burbujas',
    taglineEn: 'Smiling Erlenmeyer flask with bubbles',
  },
  {
    id: 'ingenieria',
    name: 'Torque',
    subjectLabel: 'Ingeniería',
    subjectLabelEn: 'Engineering',
    color: '#F59E0B',
    bgTint: '#FEF3C7',
    tagline: 'Engranaje amigable con casco de obra',
    taglineEn: 'Friendly gear wearing a hard hat',
  },
  {
    id: 'computer_science',
    name: 'Bit',
    subjectLabel: 'Programación y Lógica',
    subjectLabelEn: 'Programming & Logic',
    color: '#6366F1',
    bgTint: '#E0E7FF',
    tagline: 'Microchip pixelado con ojos LED y brazos { }',
    taglineEn: 'Pixel microchip with LED eyes and { } arms',
  },
  {
    id: 'electronics',
    name: 'Volt',
    subjectLabel: 'Tecnología y Electrónica',
    subjectLabelEn: 'Technology & Electronics',
    color: '#EAB308',
    bgTint: '#FEF9C3',
    tagline: 'Condensador-rayo con cara de osciloscopio',
    taglineEn: 'Lightning capacitor with an oscilloscope face',
  },
  {
    id: 'aerospace',
    name: 'Delta',
    subjectLabel: 'Astronomía y Aeroespacial',
    subjectLabelEn: 'Astronomy & Aerospace',
    color: '#F97316',
    bgTint: '#FFEDD5',
    tagline: 'Mini cohete con visor de astronauta',
    taglineEn: 'Mini rocket with an astronaut visor',
  },
  {
    id: 'data_science',
    name: 'Gauss',
    subjectLabel: 'Estadística y Datos',
    subjectLabelEn: 'Statistics & Data',
    color: '#A855F7',
    bgTint: '#F3E8FF',
    tagline: 'Campana de Gauss sonriente con lupa',
    taglineEn: 'Smiling bell curve with a magnifying glass',
  },
];

export const TRIVIA_CHARACTER_MAP: Record<SubjectId, TriviaCharacterMeta> = TRIVIA_CHARACTERS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SubjectId, TriviaCharacterMeta>
);

export function getTriviaSubjectLabel(id: SubjectId, lang: 'es' | 'en'): string {
  const meta = TRIVIA_CHARACTER_MAP[id];
  return lang === 'en' ? meta.subjectLabelEn : meta.subjectLabel;
}

interface TriviaCharacterAvatarProps {
  subjectId: SubjectId;
  size?: number;
  locked?: boolean;
  celebrate?: boolean;
  className?: string;
}

export const TriviaCharacterAvatar: React.FC<TriviaCharacterAvatarProps> = ({
  subjectId,
  size = 64,
  locked = false,
  celebrate = false,
  className = '',
}) => {
  const { lang } = useLanguage();
  const meta = TRIVIA_CHARACTER_MAP[subjectId];
  const localizedLabel = lang === 'en' ? meta.subjectLabelEn : meta.subjectLabel;
  const filterClass = locked ? 'grayscale opacity-35 saturate-0' : '';
  const animClass = celebrate ? 'animate-bounce' : '';

  const renderSvg = () => {
    switch (subjectId) {
      case 'matematicas':
        // Sigma: geometric mini robot with glasses and π antennas
        return (
          <svg viewBox="0 0 100 100" width={size} height={size} aria-label={`${meta.name} - ${localizedLabel}`}>
            <circle cx="50" cy="50" r="46" fill={meta.bgTint} stroke={meta.color} strokeWidth="3.5" />
            {/* Pi antennas */}
            <path d="M32 23 H68 M41 23 V35 M59 23 V35" stroke={meta.color} strokeWidth="4" strokeLinecap="round" fill="none" />
            {/* Robot geometric head */}
            <rect x="26" y="34" width="48" height="42" rx="11" fill={meta.color} />
            <rect x="31" y="40" width="38" height="20" rx="6" fill="#0F172A" />
            {/* Glasses frames */}
            <rect x="34" y="43" width="13" height="12" rx="4" fill="#EFF6FF" stroke="#60A5FA" strokeWidth="2" />
            <rect x="53" y="43" width="13" height="12" rx="4" fill="#EFF6FF" stroke="#60A5FA" strokeWidth="2" />
            <line x1="47" y1="49" x2="53" y2="49" stroke="#60A5FA" strokeWidth="2.5" />
            <circle cx="40.5" cy="49" r="3" fill="#1E3A8A" />
            <circle cx="59.5" cy="49" r="3" fill="#1E3A8A" />
            {/* Smile */}
            <path d="M40 66 Q50 73 60 66" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* Ears */}
            <rect x="19" y="46" width="7" height="16" rx="3" fill="#1D4ED8" />
            <rect x="74" y="46" width="7" height="16" rx="3" fill="#1D4ED8" />
          </svg>
        );

      case 'fisica':
        // Newton: atomic apple with orbiting electrons and lab goggles
        return (
          <svg viewBox="0 0 100 100" width={size} height={size} aria-label={`${meta.name} - ${localizedLabel}`}>
            <circle cx="50" cy="50" r="46" fill={meta.bgTint} stroke={meta.color} strokeWidth="3.5" />
            {/* Electron orbits */}
            <ellipse cx="50" cy="54" rx="36" ry="15" transform="rotate(-28 50 54)" fill="none" stroke="#0891B2" strokeWidth="2.4" />
            <ellipse cx="50" cy="54" rx="36" ry="15" transform="rotate(28 50 54)" fill="none" stroke="#0891B2" strokeWidth="2.4" />
            <circle cx="80" cy="38" r="4" fill="#0284C7" />
            <circle cx="20" cy="70" r="4" fill="#06B6D4" />
            {/* Stem & leaf */}
            <path d="M50 32 Q51 22 57 18" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <ellipse cx="62" cy="24" rx="7" ry="4" transform="rotate(-25 62 24)" fill="#10B981" />
            {/* Apple body */}
            <path
              d="M50 34 C37 28, 25 40, 27 56 C29 73, 41 80, 50 76 C59 80, 71 73, 73 56 C75 40, 63 28, 50 34 Z"
              fill={meta.color}
            />
            {/* Lab goggles */}
            <circle cx="41" cy="52" r="8" fill="#ECFEFF" stroke="#0E7490" strokeWidth="2.8" />
            <circle cx="59" cy="52" r="8" fill="#ECFEFF" stroke="#0E7490" strokeWidth="2.8" />
            <line x1="49" y1="52" x2="51" y2="52" stroke="#0E7490" strokeWidth="3" />
            <circle cx="41" cy="52" r="2.8" fill="#0F172A" />
            <circle cx="59" cy="52" r="2.8" fill="#0F172A" />
            {/* Smile */}
            <path d="M43 65 Q50 71 57 65" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
          </svg>
        );

      case 'quimica':
        // Alqui: smiling Erlenmeyer flask with bubbles
        return (
          <svg viewBox="0 0 100 100" width={size} height={size} aria-label={`${meta.name} - ${localizedLabel}`}>
            <circle cx="50" cy="50" r="46" fill={meta.bgTint} stroke={meta.color} strokeWidth="3.5" />
            {/* Floating bubbles */}
            <circle cx="44" cy="18" r="4" fill="#34D399" />
            <circle cx="56" cy="14" r="3" fill="#059669" />
            <circle cx="51" cy="24" r="2.5" fill="#10B981" />
            {/* Flask outline */}
            <path
              d="M41 28 H59 V41 L76 73 C78 77 75 81 70 81 H30 C25 81 22 77 24 73 L41 41 Z"
              fill="#FFFFFF"
              stroke="#047857"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Rim */}
            <rect x="37" y="25" width="26" height="5" rx="2.5" fill="#047857" />
            {/* Liquid inside */}
            <path
              d="M34 56 Q50 51 66 56 L74 73 C75 76 73 79 69 79 H31 C27 79 25 76 26 73 Z"
              fill={meta.color}
            />
            {/* Cute eyes and smile */}
            <circle cx="42" cy="64" r="3.2" fill="#064E3B" />
            <circle cx="58" cy="64" r="3.2" fill="#064E3B" />
            <circle cx="43" cy="63" r="1" fill="#FFFFFF" />
            <circle cx="59" cy="63" r="1" fill="#FFFFFF" />
            <path d="M44 71 Q50 76 56 71" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          </svg>
        );

      case 'ingenieria':
        // Torque: friendly gear with yellow construction hard hat
        return (
          <svg viewBox="0 0 100 100" width={size} height={size} aria-label={`${meta.name} - ${localizedLabel}`}>
            <circle cx="50" cy="50" r="46" fill={meta.bgTint} stroke={meta.color} strokeWidth="3.5" />
            {/* Gear teeth */}
            <g fill="#B45309">
              <rect x="44" y="26" width="12" height="58" rx="3" />
              <rect x="21" y="49" width="58" height="12" rx="3" />
              <rect x="44" y="26" width="12" height="58" rx="3" transform="rotate(45 50 55)" />
              <rect x="44" y="26" width="12" height="58" rx="3" transform="rotate(-45 50 55)" />
            </g>
            {/* Gear body */}
            <circle cx="50" cy="55" r="22" fill={meta.color} stroke="#92400E" strokeWidth="2.5" />
            {/* Yellow hard hat */}
            <path d="M29 42 C30 24, 70 24, 71 42 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
            <rect x="46" y="25" width="8" height="16" rx="3" fill="#FEF08A" />
            <rect x="24" y="40" width="52" height="5.5" rx="2.75" fill="#EAB308" stroke="#B45309" strokeWidth="2" />
            {/* Eyes & smile */}
            <circle cx="42" cy="55" r="3.4" fill="#1E293B" />
            <circle cx="58" cy="55" r="3.4" fill="#1E293B" />
            <path d="M42 64 Q50 71 58 64" stroke="#78350F" strokeWidth="3" strokeLinecap="round" fill="none" />
          </svg>
        );

      case 'computer_science':
        // Bit: pixel microchip with LED eyes and { } arms
        return (
          <svg viewBox="0 0 100 100" width={size} height={size} aria-label={`${meta.name} - ${localizedLabel}`}>
            <circle cx="50" cy="50" r="46" fill={meta.bgTint} stroke={meta.color} strokeWidth="3.5" />
            {/* Pins top & bottom */}
            <g stroke="#4338CA" strokeWidth="3.5" strokeLinecap="round">
              <line x1="38" y1="22" x2="38" y2="30" />
              <line x1="50" y1="22" x2="50" y2="30" />
              <line x1="62" y1="22" x2="62" y2="30" />
              <line x1="38" y1="70" x2="38" y2="78" />
              <line x1="50" y1="70" x2="50" y2="78" />
              <line x1="62" y1="70" x2="62" y2="78" />
            </g>
            {/* { } Curly-brace arms */}
            <text x="15" y="59" fontSize="26" fontWeight="900" fontFamily="monospace" fill="#4338CA">{'{'}</text>
            <text x="72" y="59" fontSize="26" fontWeight="900" fontFamily="monospace" fill="#4338CA">{'}'}</text>
            {/* Chip body */}
            <rect x="29" y="29" width="42" height="42" rx="7" fill={meta.color} stroke="#312E81" strokeWidth="3" />
            <rect x="35" y="35" width="30" height="30" rx="4" fill="#1E1B4B" />
            {/* LED pixel eyes */}
            <rect x="40" y="43" width="6" height="6" rx="1" fill="#38BDF8" />
            <rect x="54" y="43" width="6" height="6" rx="1" fill="#38BDF8" />
            {/* Pixel smile */}
            <rect x="42" y="55" width="16" height="3.5" rx="1.5" fill="#A5B4FC" />
          </svg>
        );

      case 'electronics':
        // Volt: capacitor-lightning mascot with oscilloscope face
        return (
          <svg viewBox="0 0 100 100" width={size} height={size} aria-label={`${meta.name} - ${localizedLabel}`}>
            <circle cx="50" cy="50" r="46" fill={meta.bgTint} stroke={meta.color} strokeWidth="3.5" />
            {/* Capacitor leads */}
            <line x1="40" y1="72" x2="40" y2="85" stroke="#854D0E" strokeWidth="4" strokeLinecap="round" />
            <line x1="60" y1="72" x2="60" y2="85" stroke="#854D0E" strokeWidth="4" strokeLinecap="round" />
            {/* Lightning hair crest */}
            <polygon points="52,13 40,31 50,31 46,42 62,25 51,25" fill="#FACC15" stroke="#A16207" strokeWidth="2" strokeLinejoin="round" />
            {/* Cylinder body */}
            <rect x="26" y="34" width="48" height="40" rx="12" fill={meta.color} stroke="#A16207" strokeWidth="3" />
            {/* Oscilloscope screen face */}
            <rect x="32" y="41" width="36" height="26" rx="6" fill="#0F172A" />
            {/* Sine wave mouth/eyes */}
            <circle cx="42" cy="49" r="2.6" fill="#FDE047" />
            <circle cx="58" cy="49" r="2.6" fill="#FDE047" />
            <path d="M36 59 Q43 52 50 59 T64 59" stroke="#22C55E" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          </svg>
        );

      case 'aerospace':
        // Delta: mini rocket with astronaut visor
        return (
          <svg viewBox="0 0 100 100" width={size} height={size} aria-label={`${meta.name} - ${localizedLabel}`}>
            <circle cx="50" cy="50" r="46" fill={meta.bgTint} stroke={meta.color} strokeWidth="3.5" />
            {/* Exhaust flame */}
            <path d="M43 74 Q50 92 57 74 Z" fill="#FACC15" />
            <path d="M46 74 Q50 85 54 74 Z" fill="#EF4444" />
            {/* Side fins */}
            <path d="M33 56 L20 71 L34 69 Z" fill="#EA580C" />
            <path d="M67 56 L80 71 L66 69 Z" fill="#EA580C" />
            {/* Rocket fuselage */}
            <path
              d="M50 15 C64 26, 68 46, 66 72 H34 C32 46, 36 26, 50 15 Z"
              fill={meta.color}
              stroke="#9A3412"
              strokeWidth="2.6"
            />
            {/* Astronaut visor */}
            <rect x="37" y="36" width="26" height="19" rx="9" fill="#0F172A" stroke="#FED7AA" strokeWidth="2.5" />
            <path d="M42 42 Q47 39 52 41" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <circle cx="45" cy="46" r="2.2" fill="#FFFFFF" />
            <circle cx="55" cy="46" r="2.2" fill="#FFFFFF" />
            {/* Delta chevron */}
            <path d="M44 65 L50 58 L56 65" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        );

      case 'data_science':
      default:
        // Gauss: smiling bell curve with magnifying glass
        return (
          <svg viewBox="0 0 100 100" width={size} height={size} aria-label={`${meta.name} - ${localizedLabel}`}>
            <circle cx="50" cy="50" r="46" fill={meta.bgTint} stroke={meta.color} strokeWidth="3.5" />
            {/* Baseline axis */}
            <line x1="18" y1="74" x2="82" y2="74" stroke="#6B21A8" strokeWidth="3" strokeLinecap="round" />
            {/* Bell curve body */}
            <path
              d="M20 74 C31 74, 34 26, 50 26 C66 26, 69 74, 80 74 Z"
              fill={meta.color}
              stroke="#6B21A8"
              strokeWidth="2.8"
            />
            {/* Mean dashed line */}
            <line x1="50" y1="28" x2="50" y2="72" stroke="#E9D5FF" strokeWidth="1.8" strokeDasharray="3 3" />
            {/* Eyes & smile */}
            <circle cx="43" cy="52" r="3" fill="#FFFFFF" />
            <circle cx="57" cy="52" r="3" fill="#FFFFFF" />
            <circle cx="43.8" cy="52" r="1.4" fill="#3B0764" />
            <circle cx="57.8" cy="52" r="1.4" fill="#3B0764" />
            <path d="M44 61 Q50 66 56 61" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            {/* Magnifying glass */}
            <circle cx="71" cy="36" r="9" fill="#FAF5FF" stroke="#581C87" strokeWidth="3" />
            <line x1="77" y1="43" x2="84" y2="51" stroke="#581C87" strokeWidth="3.8" strokeLinecap="round" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 transition-transform ${filterClass} ${animClass} ${className}`}
      style={{ width: size, height: size }}
    >
      {renderSvg()}
    </div>
  );
};
