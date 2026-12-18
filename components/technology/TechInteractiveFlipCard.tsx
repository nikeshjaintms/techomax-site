"use client";
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Trophy, 
  Sparkles,
  RotateCcw
} from 'lucide-react';

export interface TechCardProps {
  name: string;
  subtitle?: string;
  category?: string;
  tier?: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  badge?: string;
  description?: string;
  seoContent: string;
  highlights?: string[];
  strengths?: string[];
  features?: string[];
  metrics?: string;
  stat?: string;
  suitability?: string;
  architecture?: string;
  spec?: string;
  metric?: string;
  performanceScore?: string;
  onExplore?: () => void;
}

interface ColorTheme {
  primary: string;
  accent: string;
  secondary: string;
  glowColor: string;
  gradient: string;
  badgeBg: string;
  borderHover: string;
  iconGlow: string;
  buttonGradient: string;
  pillColor: string;
}

const DEFAULT_THEME: ColorTheme = {
  primary: '#2563EB',
  accent: '#38BDF8',
  secondary: '#4F46E5',
  glowColor: 'rgba(37, 99, 235, 0.35)',
  gradient: 'from-[#2563EB]/25 via-[#38BDF8]/15 to-transparent',
  badgeBg: 'bg-gradient-to-r from-[#2563EB]/15 to-[#38BDF8]/15 text-blue-600 border-blue-600/30 font-extrabold shadow-sm',
  borderHover: 'hover:border-blue-600/60 ',
  iconGlow: 'shadow-[0_8px_30px_rgba(37,99,235,0.35)]',
  buttonGradient: 'from-[#2563EB] via-[#1D4ED8] to-[#4F46E5]',
  pillColor: '#2563EB'
};

const TECH_COLOR_THEMES: Record<string, ColorTheme> = {
  ios: {
    primary: '#2563EB',
    accent: '#4F46E5',
    secondary: '#6366F1',
    glowColor: 'rgba(37, 99, 235, 0.38)',
    gradient: 'from-[#2563EB]/30 via-[#4F46E5]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#2563EB]/15 to-[#4F46E5]/15 text-blue-600 border-blue-600/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-blue-600/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(37,99,235,0.35)]',
    buttonGradient: 'from-[#2563EB] via-[#1D4ED8] to-[#4F46E5]',
    pillColor: '#2563EB'
  },
  android: {
    primary: '#059669',
    accent: '#10B981',
    secondary: '#047857',
    glowColor: 'rgba(5, 150, 105, 0.38)',
    gradient: 'from-[#059669]/30 via-[#10B981]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#059669]/15 to-[#10B981]/15 text-[#059669] border-[#059669]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#059669]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(5,150,105,0.35)]',
    buttonGradient: 'from-[#059669] via-[#047857] to-[#10B981]',
    pillColor: '#059669'
  },
  flutter: {
    primary: '#0284C7',
    accent: '#0EA5E9',
    secondary: '#38BDF8',
    glowColor: 'rgba(2, 132, 199, 0.38)',
    gradient: 'from-[#0284C7]/30 via-[#0EA5E9]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#0284C7]/15 to-[#0EA5E9]/15 text-[#0284C7] border-[#0284C7]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#0284C7]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(2,132,199,0.35)]',
    buttonGradient: 'from-[#0284C7] via-[#0369A1] to-[#0EA5E9]',
    pillColor: '#0284C7'
  },
  react: {
    primary: '#0284C7',
    accent: '#38BDF8',
    secondary: '#0EA5E9',
    glowColor: 'rgba(14, 165, 233, 0.38)',
    gradient: 'from-[#0284C7]/30 via-[#38BDF8]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#0284C7]/15 to-[#38BDF8]/15 text-[#0284C7] border-[#0284C7]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#0284C7]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(14,165,233,0.35)]',
    buttonGradient: 'from-[#0284C7] via-[#0369A1] to-[#38BDF8]',
    pillColor: '#0284C7'
  },
  next: {
    primary: '#1E293B',
    accent: '#475569',
    secondary: '#334155',
    glowColor: 'rgba(30, 41, 59, 0.35)',
    gradient: 'from-[#1E293B]/25 via-[#475569]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#1E293B]/15 to-[#475569]/15 text-[#1E293B] border-[#1E293B]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#1E293B]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(30,41,59,0.3)]',
    buttonGradient: 'from-[#0F172A] via-[#1E293B] to-[#334155]',
    pillColor: '#1E293B'
  },
  angular: {
    primary: '#DC2626',
    accent: '#EF4444',
    secondary: '#B91C1C',
    glowColor: 'rgba(220, 38, 38, 0.35)',
    gradient: 'from-[#DC2626]/25 via-[#EF4444]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#DC2626]/15 to-[#EF4444]/15 text-[#DC2626] border-[#DC2626]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#DC2626]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(220,38,38,0.35)]',
    buttonGradient: 'from-[#DC2626] via-[#B91C1C] to-[#EF4444]',
    pillColor: '#DC2626'
  },
  vue: {
    primary: '#059669',
    accent: '#34D399',
    secondary: '#10B981',
    glowColor: 'rgba(5, 150, 105, 0.35)',
    gradient: 'from-[#059669]/25 via-[#34D399]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#059669]/15 to-[#34D399]/15 text-[#059669] border-[#059669]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#059669]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(5,150,105,0.35)]',
    buttonGradient: 'from-[#059669] via-[#047857] to-[#10B981]',
    pillColor: '#059669'
  },
  html5: {
    primary: '#EA580C',
    accent: '#F97316',
    secondary: '#C2410C',
    glowColor: 'rgba(234, 88, 12, 0.35)',
    gradient: 'from-[#EA580C]/25 via-[#F97316]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#EA580C]/15 to-[#F97316]/15 text-[#EA580C] border-[#EA580C]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#EA580C]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(234,88,12,0.35)]',
    buttonGradient: 'from-[#EA580C] via-[#C2410C] to-[#F97316]',
    pillColor: '#EA580C'
  },
  css3: {
    primary: '#2563EB',
    accent: '#60A5FA',
    secondary: '#1D4ED8',
    glowColor: 'rgba(37, 99, 235, 0.35)',
    gradient: 'from-[#2563EB]/25 via-[#60A5FA]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#2563EB]/15 to-[#60A5FA]/15 text-blue-600 border-blue-600/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-blue-600/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(37,99,235,0.35)]',
    buttonGradient: 'from-[#2563EB] via-[#1D4ED8] to-[#3B82F6]',
    pillColor: '#2563EB'
  },
  javascript: {
    primary: '#D97706',
    accent: '#F59E0B',
    secondary: '#B45309',
    glowColor: 'rgba(217, 119, 6, 0.35)',
    gradient: 'from-[#D97706]/25 via-[#F59E0B]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#D97706]/15 to-[#F59E0B]/15 text-[#B45309] border-[#D97706]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#D97706]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(217,119,6,0.35)]',
    buttonGradient: 'from-[#D97706] via-[#B45309] to-[#F59E0B]',
    pillColor: '#D97706'
  },
  typescript: {
    primary: '#2563EB',
    accent: '#38BDF8',
    secondary: '#1D4ED8',
    glowColor: 'rgba(37, 99, 235, 0.35)',
    gradient: 'from-[#2563EB]/25 via-[#38BDF8]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#2563EB]/15 to-[#38BDF8]/15 text-blue-600 border-blue-600/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-blue-600/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(37,99,235,0.35)]',
    buttonGradient: 'from-[#2563EB] via-[#1D4ED8] to-[#38BDF8]',
    pillColor: '#2563EB'
  },
  laravel: {
    primary: '#DC2626',
    accent: '#F87171',
    secondary: '#B91C1C',
    glowColor: 'rgba(220, 38, 38, 0.35)',
    gradient: 'from-[#DC2626]/25 via-[#F87171]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#DC2626]/15 to-[#F87171]/15 text-[#DC2626] border-[#DC2626]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#DC2626]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(220,38,38,0.35)]',
    buttonGradient: 'from-[#DC2626] via-[#B91C1C] to-[#EF4444]',
    pillColor: '#DC2626'
  },
  codeigniter: {
    primary: '#EA580C',
    accent: '#FB923C',
    secondary: '#C2410C',
    glowColor: 'rgba(234, 88, 12, 0.35)',
    gradient: 'from-[#EA580C]/25 via-[#FB923C]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#EA580C]/15 to-[#FB923C]/15 text-[#EA580C] border-[#EA580C]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#EA580C]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(234,88,12,0.35)]',
    buttonGradient: 'from-[#EA580C] via-[#C2410C] to-[#F97316]',
    pillColor: '#EA580C'
  },
  node: {
    primary: '#16A34A',
    accent: '#4ADE80',
    secondary: '#15803D',
    glowColor: 'rgba(22, 163, 74, 0.35)',
    gradient: 'from-[#16A34A]/25 via-[#4ADE80]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#16A34A]/15 to-[#4ADE80]/15 text-[#16A34A] border-[#16A34A]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#16A34A]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(22,163,74,0.35)]',
    buttonGradient: 'from-[#16A34A] via-[#15803D] to-[#22C55E]',
    pillColor: '#16A34A'
  },
  java: {
    primary: '#0284C7',
    accent: '#F59E0B',
    secondary: '#0369A1',
    glowColor: 'rgba(2, 132, 199, 0.35)',
    gradient: 'from-[#0284C7]/25 via-[#F59E0B]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#0284C7]/15 to-[#F59E0B]/15 text-[#0284C7] border-[#0284C7]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#0284C7]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(2,132,199,0.35)]',
    buttonGradient: 'from-[#0284C7] via-[#0369A1] to-[#F59E0B]',
    pillColor: '#0284C7'
  },
  python: {
    primary: '#2563EB',
    accent: '#FACC15',
    secondary: '#1D4ED8',
    glowColor: 'rgba(37, 99, 235, 0.35)',
    gradient: 'from-[#2563EB]/25 via-[#FACC15]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#2563EB]/15 to-[#FACC15]/15 text-blue-600 border-blue-600/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-blue-600/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(37,99,235,0.35)]',
    buttonGradient: 'from-[#2563EB] via-[#1D4ED8] to-[#3B82F6]',
    pillColor: '#2563EB'
  },
  dotnet: {
    primary: '#6D28D9',
    accent: '#A78BFA',
    secondary: '#5B21B6',
    glowColor: 'rgba(109, 40, 217, 0.35)',
    gradient: 'from-[#6D28D9]/25 via-[#A78BFA]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#6D28D9]/15 to-[#A78BFA]/15 text-[#6D28D9] border-[#6D28D9]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#6D28D9]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(109,40,217,0.35)]',
    buttonGradient: 'from-[#6D28D9] via-[#5B21B6] to-[#8B5CF6]',
    pillColor: '#6D28D9'
  },
  kotlin: {
    primary: '#7C3AED',
    accent: '#E879F9',
    secondary: '#6D28D9',
    glowColor: 'rgba(124, 58, 237, 0.35)',
    gradient: 'from-[#7C3AED]/25 via-[#E879F9]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#7C3AED]/15 to-[#E879F9]/15 text-[#7C3AED] border-[#7C3AED]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#7C3AED]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(124,58,237,0.35)]',
    buttonGradient: 'from-[#7C3AED] via-[#6D28D9] to-[#C026D3]',
    pillColor: '#7C3AED'
  },
  swift: {
    primary: '#EA580C',
    accent: '#38BDF8',
    secondary: '#C2410C',
    glowColor: 'rgba(234, 88, 12, 0.35)',
    gradient: 'from-[#EA580C]/25 via-[#38BDF8]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#EA580C]/15 to-[#38BDF8]/15 text-[#EA580C] border-[#EA580C]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#EA580C]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(234,88,12,0.35)]',
    buttonGradient: 'from-[#EA580C] via-[#C2410C] to-[#F97316]',
    pillColor: '#EA580C'
  },
  mysql: {
    primary: '#0284C7',
    accent: '#F97316',
    secondary: '#0369A1',
    glowColor: 'rgba(2, 132, 199, 0.35)',
    gradient: 'from-[#0284C7]/25 via-[#F97316]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#0284C7]/15 to-[#F97316]/15 text-[#0284C7] border-[#0284C7]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#0284C7]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(2,132,199,0.35)]',
    buttonGradient: 'from-[#0284C7] via-[#0369A1] to-[#F97316]',
    pillColor: '#0284C7'
  },
  postgresql: {
    primary: '#2563EB',
    accent: '#60A5FA',
    secondary: '#1D4ED8',
    glowColor: 'rgba(37, 99, 235, 0.35)',
    gradient: 'from-[#2563EB]/25 via-[#60A5FA]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#2563EB]/15 to-[#60A5FA]/15 text-blue-600 border-blue-600/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-blue-600/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(37,99,235,0.35)]',
    buttonGradient: 'from-[#2563EB] via-[#1D4ED8] to-[#3B82F6]',
    pillColor: '#2563EB'
  },
  mongodb: {
    primary: '#16A34A',
    accent: '#4ADE80',
    secondary: '#15803D',
    glowColor: 'rgba(22, 163, 74, 0.35)',
    gradient: 'from-[#16A34A]/25 via-[#4ADE80]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#16A34A]/15 to-[#4ADE80]/15 text-[#16A34A] border-[#16A34A]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#16A34A]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(22,163,74,0.35)]',
    buttonGradient: 'from-[#16A34A] via-[#15803D] to-[#22C55E]',
    pillColor: '#16A34A'
  },
  firebase: {
    primary: '#D97706',
    accent: '#FB923C',
    secondary: '#B45309',
    glowColor: 'rgba(217, 119, 6, 0.35)',
    gradient: 'from-[#D97706]/25 via-[#FB923C]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#D97706]/15 to-[#FB923C]/15 text-[#B45309] border-[#D97706]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#D97706]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(217,119,6,0.35)]',
    buttonGradient: 'from-[#D97706] via-[#B45309] to-[#F59E0B]',
    pillColor: '#D97706'
  },
  aws: {
    primary: '#EA580C',
    accent: '#475569',
    secondary: '#C2410C',
    glowColor: 'rgba(234, 88, 12, 0.35)',
    gradient: 'from-[#EA580C]/25 via-[#475569]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#EA580C]/15 to-[#475569]/15 text-[#EA580C] border-[#EA580C]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#EA580C]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(234,88,12,0.35)]',
    buttonGradient: 'from-[#EA580C] via-[#C2410C] to-[#F97316]',
    pillColor: '#EA580C'
  },
  google: {
    primary: '#2563EB',
    accent: '#059669',
    secondary: '#1D4ED8',
    glowColor: 'rgba(37, 99, 235, 0.35)',
    gradient: 'from-[#2563EB]/25 via-[#059669]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#2563EB]/15 to-[#059669]/15 text-blue-600 border-blue-600/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-blue-600/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(37,99,235,0.35)]',
    buttonGradient: 'from-[#2563EB] via-[#1D4ED8] to-[#059669]',
    pillColor: '#2563EB'
  },
  seo: {
    primary: '#059669',
    accent: '#10B981',
    secondary: '#047857',
    glowColor: 'rgba(5, 150, 105, 0.35)',
    gradient: 'from-[#059669]/25 via-[#10B981]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#059669]/15 to-[#10B981]/15 text-[#059669] border-[#059669]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#059669]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(5,150,105,0.35)]',
    buttonGradient: 'from-[#059669] via-[#047857] to-[#10B981]',
    pillColor: '#059669'
  },
  social: {
    primary: '#DB2777',
    accent: '#9333EA',
    secondary: '#BE185D',
    glowColor: 'rgba(219, 39, 119, 0.35)',
    gradient: 'from-[#DB2777]/25 via-[#9333EA]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#DB2777]/15 to-[#9333EA]/15 text-[#DB2777] border-[#DB2777]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#DB2777]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(219,39,119,0.35)]',
    buttonGradient: 'from-[#DB2777] via-[#BE185D] to-[#9333EA]',
    pillColor: '#DB2777'
  },
  openai: {
    primary: '#059669',
    accent: '#0D9488',
    secondary: '#047857',
    glowColor: 'rgba(5, 150, 105, 0.35)',
    gradient: 'from-[#059669]/25 via-[#0D9488]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#059669]/15 to-[#0D9488]/15 text-[#059669] border-[#059669]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#059669]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(5,150,105,0.35)]',
    buttonGradient: 'from-[#059669] via-[#047857] to-[#0D9488]',
    pillColor: '#059669'
  },
  tensorflow: {
    primary: '#EA580C',
    accent: '#F59E0B',
    secondary: '#C2410C',
    glowColor: 'rgba(234, 88, 12, 0.35)',
    gradient: 'from-[#EA580C]/25 via-[#F59E0B]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#EA580C]/15 to-[#F59E0B]/15 text-[#EA580C] border-[#EA580C]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#EA580C]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(234,88,12,0.35)]',
    buttonGradient: 'from-[#EA580C] via-[#C2410C] to-[#F59E0B]',
    pillColor: '#EA580C'
  },
  pytorch: {
    primary: '#EA580C',
    accent: '#FB7185',
    secondary: '#C2410C',
    glowColor: 'rgba(234, 88, 12, 0.35)',
    gradient: 'from-[#EA580C]/25 via-[#FB7185]/15 to-transparent',
    badgeBg: 'bg-gradient-to-r from-[#EA580C]/15 to-[#FB7185]/15 text-[#EA580C] border-[#EA580C]/30 font-extrabold shadow-sm',
    borderHover: 'hover:border-[#EA580C]/65 ',
    iconGlow: 'shadow-[0_10px_32px_rgba(234,88,12,0.35)]',
    buttonGradient: 'from-[#EA580C] via-[#C2410C] to-[#FB7185]',
    pillColor: '#EA580C'
  }
};

function getTheme(name: string): ColorTheme {
  const n = name.toLowerCase();
  for (const [key, theme] of Object.entries(TECH_COLOR_THEMES)) {
    if (n.includes(key)) {
      return theme;
    }
  }
  if (n.includes('gcp') || n.includes('google')) return TECH_COLOR_THEMES.google;
  if (n.includes('smm')) return TECH_COLOR_THEMES.social;
  if (n.includes('.net') || n.includes('dotnet')) return TECH_COLOR_THEMES.dotnet;
  if (n.includes('node')) return TECH_COLOR_THEMES.node;
  if (n.includes('js')) return TECH_COLOR_THEMES.javascript;
  if (n.includes('ts')) return TECH_COLOR_THEMES.typescript;
  return DEFAULT_THEME;
}

function PlatformSilhouette({ name, theme }: { name: string; theme: ColorTheme }) {
  const n = name.toLowerCase();

  if (n.includes('ios') || n.includes('swift') || n.includes('apple')) {
    return (
      <div className="absolute -right-4 bottom-14 w-52 h-52 opacity-[0.13] group-hover/card:opacity-[0.22] group-hover/card:scale-105 transition-all duration-700 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* iPhone Pro Silhouette */}
          <rect x="55" y="25" width="90" height="150" rx="18" stroke={theme.primary} strokeWidth="3.5" />
          <rect x="62" y="32" width="76" height="136" rx="14" stroke={theme.accent} strokeWidth="1.5" strokeDasharray="4 4" />
          {/* Dynamic Island Notch */}
          <rect x="85" y="36" width="30" height="8" rx="4" fill={theme.primary} />
          {/* Rear Camera Circles */}
          <circle cx="78" cy="62" r="7" stroke={theme.primary} strokeWidth="2" />
          <circle cx="78" cy="80" r="7" stroke={theme.accent} strokeWidth="2" />
          <circle cx="94" cy="71" r="7" stroke={theme.primary} strokeWidth="2" />
          {/* Concentric Apple Ecosystem Wave Arcs */}
          <path d="M165 70 A55 55 0 0 1 165 130" stroke={theme.primary} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M180 50 A80 80 0 0 1 180 150" stroke={theme.accent} strokeWidth="2" strokeLinecap="round" strokeDasharray="6 6" />
          <path d="M35 70 A55 55 0 0 0 35 130" stroke={theme.primary} strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (n.includes('android') || n.includes('kotlin') || n.includes('google')) {
    return (
      <div className="absolute -right-4 bottom-14 w-52 h-52 opacity-[0.13] group-hover/card:opacity-[0.22] group-hover/card:scale-105 transition-all duration-700 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Android Smartphone Silhouette */}
          <rect x="50" y="25" width="96" height="150" rx="14" stroke={theme.primary} strokeWidth="3.5" />
          {/* Android Robot Head / Antennae */}
          <path d="M70 65 A30 30 0 0 1 126 65 Z" stroke={theme.primary} strokeWidth="2.5" />
          <line x1="80" y1="42" x2="72" y2="34" stroke={theme.primary} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="116" y1="42" x2="124" y2="34" stroke={theme.primary} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="86" cy="54" r="2.5" fill={theme.accent} />
          <circle cx="110" cy="54" r="2.5" fill={theme.accent} />
          {/* Material UI Card Blocks */}
          <rect x="65" y="85" width="66" height="24" rx="6" stroke={theme.accent} strokeWidth="2" />
          <rect x="65" y="118" width="66" height="38" rx="6" stroke={theme.primary} strokeWidth="2" strokeDasharray="5 5" />
        </svg>
      </div>
    );
  }

  if (n.includes('flutter') || n.includes('react') || n.includes('cross')) {
    return (
      <div className="absolute -right-4 bottom-14 w-52 h-52 opacity-[0.13] group-hover/card:opacity-[0.22] group-hover/card:scale-105 transition-all duration-700 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Laptop Window Frame (Back) */}
          <rect x="35" y="35" width="110" height="70" rx="8" stroke={theme.accent} strokeWidth="2" strokeDasharray="4 4" />
          <line x1="25" y1="105" x2="155" y2="105" stroke={theme.accent} strokeWidth="3" strokeLinecap="round" />
          {/* Tablet Frame (Middle) */}
          <rect x="75" y="55" width="85" height="110" rx="10" stroke={theme.primary} strokeWidth="2.5" />
          {/* Smartphone Frame (Front Overlap) */}
          <rect x="45" y="75" width="55" height="100" rx="12" stroke={theme.primary} strokeWidth="3.5" fill="rgba(255,255,255,0.8)" />
          {/* Cross-platform connectivity pulse */}
          <circle cx="130" cy="110" r="14" stroke={theme.accent} strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="72" cy="125" r="8" fill={theme.primary} opacity="0.4" />
        </svg>
      </div>
    );
  }

  if (n.includes('sql') || n.includes('mongo') || n.includes('firebase') || n.includes('database')) {
    return (
      <div className="absolute -right-4 bottom-14 w-52 h-52 opacity-[0.13] group-hover/card:opacity-[0.22] group-hover/card:scale-105 transition-all duration-700 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Stacked Database Discs */}
          <ellipse cx="100" cy="50" rx="45" ry="18" stroke={theme.primary} strokeWidth="3" />
          <path d="M55 50 V95 C55 105 145 105 145 95 V50" stroke={theme.primary} strokeWidth="3" />
          <ellipse cx="100" cy="95" rx="45" ry="18" stroke={theme.accent} strokeWidth="2" strokeDasharray="4 4" />
          <path d="M55 95 V140 C55 150 145 150 145 140 V95" stroke={theme.primary} strokeWidth="3" />
          <ellipse cx="100" cy="140" rx="45" ry="18" stroke={theme.primary} strokeWidth="3" />
        </svg>
      </div>
    );
  }

  if (n.includes('aws') || n.includes('cloud') || n.includes('server')) {
    return (
      <div className="absolute -right-4 bottom-14 w-52 h-52 opacity-[0.13] group-hover/card:opacity-[0.22] group-hover/card:scale-105 transition-all duration-700 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Server Infrastructure Racks */}
          <rect x="55" y="40" width="90" height="35" rx="6" stroke={theme.primary} strokeWidth="3" />
          <circle cx="75" cy="57" r="4" fill={theme.accent} />
          <line x1="95" y1="57" x2="130" y2="57" stroke={theme.primary} strokeWidth="2" strokeDasharray="4 4" />
          <rect x="55" y="85" width="90" height="35" rx="6" stroke={theme.primary} strokeWidth="3" />
          <circle cx="75" cy="102" r="4" fill={theme.accent} />
          <line x1="95" y1="102" x2="130" y2="102" stroke={theme.primary} strokeWidth="2" strokeDasharray="4 4" />
          <rect x="55" y="130" width="90" height="35" rx="6" stroke={theme.primary} strokeWidth="3" />
          <circle cx="75" cy="147" r="4" fill={theme.accent} />
          <line x1="95" y1="147" x2="130" y2="147" stroke={theme.primary} strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      </div>
    );
  }

  return (
    <div className="absolute -right-4 bottom-14 w-52 h-52 opacity-[0.13] group-hover/card:opacity-[0.22] group-hover/card:scale-105 transition-all duration-700 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
      <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M75 60 L40 100 L75 140" stroke={theme.primary} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M125 60 L160 100 L125 140" stroke={theme.accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="110" y1="50" x2="90" y2="150" stroke={theme.primary} strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default function TechInteractiveFlipCard({
  name,
  subtitle,
  category,
  tier,
  icon: Icon,
  badge,
  description,
  seoContent,
  highlights,
  strengths,
  features,
  metrics,
  stat,
  suitability,
  architecture,
  spec,
  metric,
  performanceScore,
  onExplore
}: TechCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const theme = getTheme(name);
  const displayCategory = subtitle || category || tier || 'Technology';
  
  const rawFeatures = highlights || strengths || features || [
    '60+ FPS Native & GPU Acceleration',
    'Enterprise-grade security & compliance',
    'Seamless cloud & biometric integration'
  ];
  const displayFeatures = rawFeatures.length >= 2 ? rawFeatures : [
    ...rawFeatures,
    'Enterprise-grade security & compliance',
    '24/7 global SLA monitoring & support'
  ];

  const displayBenchmark =
    stat ||
    metrics ||
    suitability ||
    architecture ||
    spec ||
    metric ||
    performanceScore ||
    'Enterprise Ready';

  const badgeText =
    badge ||
    (name.toLowerCase() === 'ios' || name.toLowerCase().includes('ios')
      ? 'Apple HIG Native'
      : name.toLowerCase().includes('android')
      ? 'Kotlin Certified'
      : name.toLowerCase().includes('flutter')
      ? 'Single Codebase'
      : category || tier || subtitle || 'Enterprise Ready');

  const displayDescription =
    description ||
    seoContent ||
    'High-performance enterprise technology solution engineered for reliability, security, and scalability.';

  const handleCardClick = () => {
    setIsFlipped(prev => !prev);
  };

  const handleMouseEnter = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
      setIsHovered(false);
    }
  };

  const isCardActive = isHovered || isFlipped;

  return (
    <div
      className="group/card relative w-full h-[520px] perspective-1200 cursor-pointer select-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
      aria-pressed={isFlipped}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        animate={{
          rotateY: isHovered || isFlipped ? 180 : 0,
          rotateX: isHovered && !isFlipped ? 3 : 0,
          scale: isHovered ? 1.015 : 1,
          y: isHovered ? -8 : 0,
        }}
        transition={{
          duration: 0.7,
          ease: [0.16, 1, 0.3, 1]
        }}
        style={{
          transformStyle: 'preserve-3d',
          willChange: 'transform'
        }}
      >
        {/* ─────────────────────────────────────────────────────────────
            FRONT SIDE CARD (Stunning Linear/Vercel/Stripe SaaS Showcase)
            ───────────────────────────────────────────────────────────── */}
        <div
          className={`absolute inset-0 w-full h-full rounded-[32px] p-6 backdrop-blur-2xl border transition-all duration-500 overflow-hidden flex flex-col justify-between backface-hidden ${theme.borderHover}`}
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            background: `linear-gradient(145deg, ${theme.primary}26 0%, ${theme.primary}0D 100%)`,
            borderColor: `${theme.primary}40`
          }}
        >
          {/* Shimmer & Glass Reflection Layer */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-white/70 pointer-events-none opacity-60" />

          {/* Animated Top-Right Gradient Blob */}
          <motion.div
            animate={{
              scale: isCardActive ? 1.3 : 1,
              opacity: isCardActive ? 0.85 : 0.45,
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute -top-20 -right-20 w-64 h-64 rounded-full blur-[70px] pointer-events-none bg-gradient-to-br ${theme.gradient}`}
            style={{
              boxShadow: `0 0 110px ${theme.glowColor}`,
            }}
          />

          {/* Animated Bottom-Left Gradient Mesh Blob */}
          <motion.div
            animate={{
              scale: isCardActive ? 1.25 : 1,
              opacity: isCardActive ? 0.6 : 0.3,
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute -bottom-16 -left-16 w-56 h-56 rounded-full blur-[65px] pointer-events-none bg-gradient-to-tr ${theme.gradient}`}
          />

          {/* Abstract Tech Pattern (Dot Grid + Corner Crosshairs) */}
          <div className="absolute inset-0 bg-[radial-gradient(#2563EB_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.06] pointer-events-none" />

          {/* Linear-Style Corner Markers */}
          <span className="absolute top-4 left-4 text-[11px] font-mono opacity-25 pointer-events-none select-none" style={{ color: theme.primary }}>+</span>
          <span className="absolute top-4 right-4 text-[11px] font-mono opacity-25 pointer-events-none select-none" style={{ color: theme.primary }}>+</span>
          <span className="absolute bottom-4 left-4 text-[11px] font-mono opacity-25 pointer-events-none select-none" style={{ color: theme.primary }}>+</span>
          <span className="absolute bottom-4 right-4 text-[11px] font-mono opacity-25 pointer-events-none select-none" style={{ color: theme.primary }}>+</span>

          {/* Faint Platform-Related Illustration / Device Silhouette (10-15% opacity) */}
          <PlatformSilhouette name={name} theme={theme} />

          {/* Floating Animated Particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                animate={{
                  y: isCardActive ? [0, -24, 0] : [0, -12, 0],
                  x: isCardActive ? [0, (i % 2 === 0 ? 14 : -14), 0] : [0, (i % 2 === 0 ? 5 : -5), 0],
                  opacity: isCardActive ? [0.4, 0.9, 0.4] : [0.2, 0.5, 0.2],
                  scale: isCardActive ? [1, 1.25, 1] : 1,
                }}
                transition={{
                  duration: 3 + i * 0.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute w-1.5 h-1.5 rounded-full"
                style={{
                  top: `${22 + i * 18}%`,
                  left: `${18 + (i * 24) % 65}%`,
                  backgroundColor: theme.primary,
                  boxShadow: `0 0 8px ${theme.glowColor}`
                }}
              />
            ))}
          </div>

          {/* FRONT CONTENT: Top Bar (Glowing Icon + Premium Badge Pill) */}
          <div className="relative z-10 flex items-start justify-between gap-3">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className={`w-14 h-14 rounded-2xl bg-gradient-to-br from-white to-[#F8FAFF] dark:from-white/15 dark:to-white/5 backdrop-blur-xl border border-white/90 shadow-md flex items-center justify-center text-slate-800 dark:text-white transition-all duration-500 group-hover/card:scale-110 group-hover/card:-rotate-3 ${theme.iconGlow}`}
              style={{ color: theme.primary }}
            >
              <Icon size={28} />
            </motion.div>

            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider border shadow-sm ${theme.badgeBg}`}>
              <Sparkles size={12} className="shrink-0" />
              <span>{badgeText}</span>
            </span>
          </div>

          {/* FRONT CONTENT: Typography Hierarchy (Subtitle, Title, Description) */}
          <div className="relative z-10 mt-3">
            <span
              className="text-xs font-extrabold uppercase tracking-[0.18em] block mb-1"
              style={{ color: theme.primary }}
            >
              {displayCategory}
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-800 font-heading tracking-tight group-hover/card:text-[theme.primary] transition-colors line-clamp-1">
              {name}
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed mt-1.5 line-clamp-2 font-normal">
              {displayDescription}
            </p>
          </div>

          {/* FRONT CONTENT: 2–3 Feature Points */}
          <div className="relative z-10 mt-3">
            <ul className="space-y-2">
              {displayFeatures.slice(0, 3).map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-[13px] font-semibold text-[#1E293B]">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 shadow-sm bg-white border border-[rgba(47,107,255,0.15)]"
                    style={{ color: theme.primary }}
                  >
                    <CheckCircle2 size={13} className="stroke-[2.5]" />
                  </span>
                  <span className="line-clamp-1">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* FRONT CONTENT: Small Stat Tag + Attractive CTA Button */}
          <div className="relative z-10 mt-auto pt-3 border-t border-[rgba(47,107,255,0.08)] flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-gradient-to-r from-[#F8FAFF] to-white border border-[#E2E8F0] shadow-sm text-xs font-bold text-slate-800">
                <Trophy size={13} style={{ color: theme.primary }} />
                <span>{displayBenchmark}</span>
              </div>
              <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider group-hover/card:text-slate-800 transition-colors flex items-center gap-1">
                <span>Specs</span>
                <RotateCcw size={11} className="group-hover/card:rotate-180 transition-transform duration-500" />
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (onExplore) {
                  onExplore();
                } else {
                  const el = document.getElementById('contact') || document.getElementById('cta');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className={`w-full py-3 px-4 rounded-xl bg-gradient-to-r ${theme.buttonGradient} text-white text-xs font-bold uppercase tracking-wider hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_10px_25px_rgba(8,27,75,0.16)] group-hover/card:shadow-[0_14px_30px_rgba(8,27,75,0.26)] flex items-center justify-between group/btn cursor-pointer relative overflow-hidden`}
            >
              <span className="absolute inset-0 bg-white/10 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
              <span className="flex items-center gap-2 relative z-10">
                <Sparkles size={14} className="animate-pulse" />
                <span>Explore {name}</span>
              </span>
              <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center group-hover/btn:bg-white/30 transition-colors relative z-10">
                <ArrowRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
              </span>
            </button>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            BACK SIDE CARD (Detailed Technical Dashboard & Architecture)
            ───────────────────────────────────────────────────────────── */}
        <div
          className={`absolute inset-0 w-full h-full rounded-[32px] p-6 backdrop-blur-2xl border transition-all duration-500 overflow-hidden flex flex-col justify-between backface-hidden ${theme.borderHover}`}
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: `linear-gradient(145deg, ${theme.primary}26 0%, ${theme.primary}0D 100%)`,
            borderColor: `${theme.primary}40`
          }}
        >
          {/* Ambient Glow on Back */}
          <div
            className="absolute top-0 right-0 w-44 h-44 rounded-full blur-[60px] pointer-events-none opacity-30"
            style={{ backgroundColor: theme.primary }}
          />

          {/* Linear Corner Markers on Back */}
          <span className="absolute top-4 left-4 text-[11px] font-mono opacity-25 pointer-events-none select-none" style={{ color: theme.primary }}>+</span>
          <span className="absolute top-4 right-4 text-[11px] font-mono opacity-25 pointer-events-none select-none" style={{ color: theme.primary }}>+</span>

          <div>
            {/* 1. Title & Header */}
            <div className="flex items-center justify-between gap-3 mb-3">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500">
                  {displayCategory} • Architecture
                </span>
                <h3 className="text-xl font-black text-slate-800 font-heading leading-tight mt-0.5 line-clamp-1">
                  {name} Deep Dive
                </h3>
              </div>
              <div
                className="w-10 h-10 rounded-xl bg-slate-50 border border-[rgba(47,107,255,0.15)] flex items-center justify-center shrink-0 shadow-sm"
                style={{ color: theme.primary }}
              >
                <Icon size={22} />
              </div>
            </div>

            {/* 2. Full Description Box */}
            <div className="p-3 rounded-xl bg-slate-50/90 border border-[rgba(47,107,255,0.12)] mb-3 shadow-inner">
              <p className="text-xs sm:text-[13px] text-[#334155] leading-relaxed font-normal line-clamp-3">
                &ldquo;{seoContent}&rdquo;
              </p>
            </div>

            {/* 3. Feature Checklist (All Features) */}
            <ul className="space-y-2 mb-4">
              {displayFeatures.slice(0, 3).map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#1E293B]"
                >
                  <CheckCircle2
                    size={15}
                    className="shrink-0 stroke-[2.5]"
                    style={{ color: theme.primary }}
                  />
                  <span className="font-semibold line-clamp-1">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto">
            {/* 4. Benchmark Chip */}
            <div
              className="p-3 rounded-xl bg-gradient-to-r from-white/95 to-white/80 border border-white/70 shadow-md mb-3 flex items-center justify-between gap-3 relative overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{ backgroundColor: theme.primary }}
              />
              <div className="flex items-center gap-2 relative z-10">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center bg-white shadow-sm"
                  style={{ color: theme.primary }}
                >
                  <Trophy size={15} />
                </div>
                <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
                  Verified Spec
                </span>
              </div>
              <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-slate-800 text-white shadow-sm relative z-10">
                {displayBenchmark}
              </span>
            </div>

            {/* 5. Animated CTA Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (onExplore) {
                  onExplore();
                } else {
                  const el = document.getElementById('contact') || document.getElementById('cta');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className={`w-full py-3 px-4 rounded-xl bg-gradient-to-r ${theme.buttonGradient} text-white text-xs font-bold uppercase tracking-wider hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_10px_25px_rgba(8,27,75,0.18)] flex items-center justify-between gap-2 group/btn cursor-pointer`}
            >
              <span className="flex items-center gap-2">
                <Sparkles size={14} />
                <span>Build {name} Solution</span>
              </span>
              <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                <ArrowRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

