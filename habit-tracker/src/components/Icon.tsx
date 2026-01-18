import {
  Sun,
  Dumbbell,
  BookOpen,
  Brain,
  Code,
  Smartphone,
  Moon,
  Droplet,
  Apple,
  Bed,
  Pencil,
  Music,
  Heart,
  Target,
  Clock,
  Coffee,
  Leaf,
  Zap,
  Star,
  CheckCircle,
  Wallet,
  Ban,
  Wine,
  Footprints,
  Bike,
  LucideProps,
} from 'lucide-react';
import { FC } from 'react';

const iconMap: Record<string, FC<LucideProps>> = {
  sun: Sun,
  dumbbell: Dumbbell,
  'book-open': BookOpen,
  brain: Brain,
  code: Code,
  smartphone: Smartphone,
  moon: Moon,
  droplet: Droplet,
  apple: Apple,
  bed: Bed,
  pencil: Pencil,
  music: Music,
  heart: Heart,
  target: Target,
  clock: Clock,
  coffee: Coffee,
  leaf: Leaf,
  zap: Zap,
  star: Star,
  'check-circle': CheckCircle,
  wallet: Wallet,
  ban: Ban,
  wine: Wine,
  footprints: Footprints,
  bike: Bike,
};

interface IconProps extends LucideProps {
  name: string;
}

export function Icon({ name, ...props }: IconProps) {
  const IconComponent = iconMap[name] || CheckCircle;
  return <IconComponent {...props} />;
}

export const availableIcons = Object.keys(iconMap);
