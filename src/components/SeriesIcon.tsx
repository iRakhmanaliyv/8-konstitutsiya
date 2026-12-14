import React from 'react';
import {
  ScrollText, Flag, Users, Scale, Globe, UserCheck, User, ShieldCheck, Vote,
  Briefcase, HeartHandshake, GraduationCap, Gavel, ListChecks, Handshake,
  Home, Map as MapIcon, Landmark, Building2, FileText,
  type LucideIcon,
} from 'lucide-react';

const BY_ID: Record<string, LucideIcon> = {
  's-muqaddima': ScrollText,
  's-suverenitet': Flag,
  's-xalq-hokimiyati': Users,
  's-qonun-ustunligi': Scale,
  's-tashqi-siyosat': Globe,
  's-fuqarolik': UserCheck,
  's-shaxsiy-huquqlar': User,
  's-daxlsizlik': ShieldCheck,
  's-siyosiy': Vote,
  's-iqtisodiy': Briefcase,
  's-ijtimoiy': HeartHandshake,
  's-talim': GraduationCap,
  's-kafolatlar': Gavel,
  's-burchlar': ListChecks,
  's-jamiyat': Handshake,
  's-oila': Home,
  's-hududiy': MapIcon,
  's-oliy-majlis': Landmark,
  's-prezident': Building2,
  's-hukumat': Building2,
  's-sud-ozgartirish': Gavel,
};

const BY_TYPE: Record<string, LucideIcon> = {
  trophy: ScrollText,
  rings: Flag,
  castle: Landmark,
  alchemy: Briefcase,
  wings: HeartHandshake,
  windmill: GraduationCap,
  scales: Scale,
  elemental: Users,
  swords: Building2,
  bow: Home,
};

interface SeriesIconProps {
  seriesId: string;
  iconType: string;
  className?: string;
}

export const SeriesIcon: React.FC<SeriesIconProps> = ({ seriesId, iconType, className = 'w-6 h-6' }) => {
  const Icon = BY_ID[seriesId] || BY_TYPE[iconType] || FileText;
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />;
};
