import { Atom, Compass, Orbit, Rocket, Waves, Zap } from 'lucide-react';
import type { AvatarColorId, AvatarConfig, AvatarIconId } from '../types';

export const AVATAR_COLORS: { id: AvatarColorId; label: string; bg: string }[] = [
  { id: 'sky', label: 'Azul', bg: 'bg-sky-600' },
  { id: 'emerald', label: 'Esmeralda', bg: 'bg-emerald-600' },
  { id: 'amber', label: 'Ámbar', bg: 'bg-amber-500' },
  { id: 'rose', label: 'Coral', bg: 'bg-rose-600' },
  { id: 'indigo', label: 'Índigo', bg: 'bg-indigo-600' },
  { id: 'violet', label: 'Violeta', bg: 'bg-violet-600' },
];

export const AVATAR_ICONS: { id: AvatarIconId; label: string; Icon: typeof Orbit }[] = [
  { id: 'orbit', label: 'Órbita', Icon: Orbit },
  { id: 'bolt', label: 'Rayo', Icon: Zap },
  { id: 'wave', label: 'Onda', Icon: Waves },
  { id: 'compass', label: 'Compás', Icon: Compass },
  { id: 'atom', label: 'Átomo', Icon: Atom },
  { id: 'rocket', label: 'Cohete', Icon: Rocket },
];

interface UserAvatarProps {
  avatar: AvatarConfig;
  size?: 'sm' | 'md' | 'lg';
}

export function UserAvatar({ avatar, size = 'md' }: UserAvatarProps) {
  const colorObj = AVATAR_COLORS.find((c) => c.id === avatar.color) ?? AVATAR_COLORS[0];
  const iconObj = AVATAR_ICONS.find((i) => i.id === avatar.icon) ?? AVATAR_ICONS[0];
  const Icon = iconObj.Icon;

  const dims =
    size === 'sm'
      ? 'w-8 h-8 rounded-lg'
      : size === 'lg'
      ? 'w-14 h-14 rounded-2xl'
      : 'w-10 h-10 rounded-xl';
  const iconSize = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-7 h-7' : 'w-5 h-5';

  return (
    <span
      aria-hidden="true"
      className={`${dims} ${colorObj.bg} text-white grid place-items-center shrink-0`}
    >
      <Icon className={iconSize} />
    </span>
  );
}
