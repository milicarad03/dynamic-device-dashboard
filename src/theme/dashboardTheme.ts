import React from 'react';

export type ThemeMode =
  | 'dark'
  | 'light'
  | 'enterprise'
  | 'nord'
  | 'emerald'
  | 'amber'
  | 'glass'
  | 'cyberpunk'
  | 'minimalist';

export interface ThemeStyles {
  isDark: boolean;
  background: string;
  cardBackground: string;
  cardBorder: string;
  cardShadow: string;
  backdropFilter: string;
  borderRadius: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  inputBg: string;
  inputBorder: string;
  inputColor: string;
  primaryColor: string;
  primaryHover: string;
  successColor: string;
  tableHeaderBg: string;
  cardHoverBg: string;
  
  fontFamily: string;
  spacing: {
    sm: string;
    md: string;
    lg: string;
  };
  buttonStyle: {
    padding: string;
    textTransform: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
    fontWeight: number;
    borderRadius?: string;
    color: string;
  };
  chartSettings: {
    strokeWidth: number;
    tension: number;
    gridOpacity: number;
  };
}

export const themes: Record<ThemeMode, ThemeStyles> = {
  // 1. Classic Modern Dark (Tehnološki, balansiran)
  dark: {
    isDark: true,
    background: '#0b0f19',
    cardBackground: 'rgba(17, 24, 39, 0.75)',
    cardBorder: '1px solid rgba(255, 255, 255, 0.08)',
    cardShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.5)',
    cardHoverBg: 'rgba(31, 41, 55, 0.85)',
    backdropFilter: 'blur(12px)',
    borderRadius: '12px',
    textPrimary: '#f9fafb',
    textSecondary: '#9ca3af',
    textMuted: '#6b7280',
    inputBg: '#111827',
    inputBorder: '1px solid #374151',
    inputColor: '#f9fafb',
    primaryColor: '#3b82f6',
    primaryHover: '#2563eb',
    successColor: '#10b981',
    tableHeaderBg: 'rgba(17, 24, 39, 0.9)',
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
    spacing: { sm: '8px', md: '16px', lg: '24px' },
    buttonStyle: { padding: '9px 16px', textTransform: 'none', fontWeight: 600, borderRadius: '8px', color: '#ffffff' },
    chartSettings: { strokeWidth: 2.5, tension: 0.4, gridOpacity: 0.06 },
  },

  // 2. Clean Modern Light (Prostran i svetao)
  light: {
    isDark: false,
    background: '#f8fafc',
    cardBackground: '#ffffff',
    cardBorder: '1px solid #e2e8f0',
    cardShadow: '0 4px 12px rgba(15, 23, 42, 0.03)',
    cardHoverBg: '#f1f5f9',
    backdropFilter: 'none',
    borderRadius: '12px',
    textPrimary: '#0f172a',
    textSecondary: '#475569',
    textMuted: '#94a3b8',
    inputBg: '#f8fafc',
    inputBorder: '1px solid #cbd5e1',
    inputColor: '#0f172a',
    primaryColor: '#2563eb',
    primaryHover: '#1d4ed8',
    successColor: '#16a34a',
    tableHeaderBg: '#f1f5f9',
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
    spacing: { sm: '8px', md: '16px', lg: '24px' },
    buttonStyle: { padding: '9px 16px', textTransform: 'none', fontWeight: 600, borderRadius: '8px', color: '#ffffff' },
    chartSettings: { strokeWidth: 2.5, tension: 0.4, gridOpacity: 0.1 },
  },

  // 3. B2B Enterprise (Ozbiljan, korporativan SaaS izgled)
  enterprise: {
    isDark: false,
    background: '#f4f7f9',
    cardBackground: '#ffffff',
    cardBorder: '1px solid #e1e4e8',
    cardShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
    cardHoverBg: '#f8fafc',
    backdropFilter: 'none',
    borderRadius: '6px',
    textPrimary: '#101828',
    textSecondary: '#475467',
    textMuted: '#98a2b3',
    inputBg: '#ffffff',
    inputBorder: '1px solid #d0d5dd',
    inputColor: '#101828',
    primaryColor: '#0052cc',
    primaryHover: '#0043a8',
    successColor: '#027a48',
    tableHeaderBg: '#f9fafb',
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    spacing: { sm: '8px', md: '16px', lg: '24px' },
    buttonStyle: { padding: '8px 14px', textTransform: 'none', fontWeight: 500, borderRadius: '4px', color: '#ffffff' },
    chartSettings: { strokeWidth: 2, tension: 0.3, gridOpacity: 0.08 },
  },

  // 4. Nord / Arctic (Skandinavski hladno plavi tonovi - tražen u dev alatima)
  nord: {
    isDark: true,
    background: '#2e3440',
    cardBackground: 'rgba(43, 48, 59, 0.85)',
    cardBorder: '1px solid rgba(216, 222, 233, 0.1)',
    cardShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
    cardHoverBg: '#3b4252',
    backdropFilter: 'blur(8px)',
    borderRadius: '10px',
    textPrimary: '#eceff4',
    textSecondary: '#e5e9f0',
    textMuted: '#4c566a',
    inputBg: '#2e3440',
    inputBorder: '1px solid #434c5e',
    inputColor: '#eceff4',
    primaryColor: '#88c0d0',
    primaryHover: '#81a1c1',
    successColor: '#a3be8c',
    tableHeaderBg: '#3b4252',
    fontFamily: '"JetBrains Mono", "Fira Code", monospace',
    spacing: { sm: '8px', md: '16px', lg: '24px' },
    buttonStyle: { padding: '8px 16px', textTransform: 'none', fontWeight: 600, borderRadius: '6px', color: '#2e3440' },
    chartSettings: { strokeWidth: 2, tension: 0.2, gridOpacity: 0.08 },
  },

  // 5. Emerald / FinTech (Luksuzno tamno zelena - idealna za finansije i energiju)
  emerald: {
    isDark: true,
    background: '#061a14',
    cardBackground: 'rgba(10, 38, 30, 0.75)',
    cardBorder: '1px solid rgba(16, 185, 129, 0.2)',
    cardShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
    cardHoverBg: 'rgba(16, 50, 40, 0.85)',
    backdropFilter: 'blur(10px)',
    borderRadius: '12px',
    textPrimary: '#ecfdf5',
    textSecondary: '#a7f3d0',
    textMuted: '#047857',
    inputBg: '#042f2e',
    inputBorder: '1px solid #059669',
    inputColor: '#ecfdf5',
    primaryColor: '#10b981',
    primaryHover: '#059669',
    successColor: '#34d399',
    tableHeaderBg: 'rgba(4, 47, 46, 0.8)',
    fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
    spacing: { sm: '8px', md: '16px', lg: '24px' },
    buttonStyle: { padding: '10px 18px', textTransform: 'none', fontWeight: 600, borderRadius: '8px', color: '#061a14' },
    chartSettings: { strokeWidth: 2.5, tension: 0.4, gridOpacity: 0.1 },
  },

  // 6. Amber / Luxe Gold (Zlatno-topli tamni mod za industrijske/premijum komandne table)
  amber: {
    isDark: true,
    background: '#18130c',
    cardBackground: 'rgba(36, 27, 17, 0.8)',
    cardBorder: '1px solid rgba(245, 158, 11, 0.2)',
    cardShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
    cardHoverBg: 'rgba(48, 36, 22, 0.9)',
    backdropFilter: 'blur(10px)',
    borderRadius: '10px',
    textPrimary: '#fffbeb',
    textSecondary: '#fde68a',
    textMuted: '#92400e',
    inputBg: '#271d11',
    inputBorder: '1px solid #b45309',
    inputColor: '#fffbeb',
    primaryColor: '#f59e0b',
    primaryHover: '#d97706',
    successColor: '#10b981',
    tableHeaderBg: 'rgba(39, 29, 17, 0.9)',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    spacing: { sm: '8px', md: '16px', lg: '24px' },
    buttonStyle: { padding: '9px 16px', textTransform: 'none', fontWeight: 600, borderRadius: '6px', color: '#18130c' },
    chartSettings: { strokeWidth: 2.5, tension: 0.3, gridOpacity: 0.1 },
  },

  // 7. Frosted Glass (Ultra-moderni Glassmorphism)
  glass: {
    isDark: true,
    background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
    cardBackground: 'rgba(255, 255, 255, 0.04)',
    cardBorder: '1px solid rgba(255, 255, 255, 0.12)',
    cardShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
    cardHoverBg: 'rgba(255, 255, 255, 0.08)',
    backdropFilter: 'blur(16px) saturate(180%)',
    borderRadius: '16px',
    textPrimary: '#ffffff',
    textSecondary: 'rgba(255, 255, 255, 0.7)',
    textMuted: 'rgba(255, 255, 255, 0.4)',
    inputBg: 'rgba(0, 0, 0, 0.25)',
    inputBorder: '1px solid rgba(255, 255, 255, 0.15)',
    inputColor: '#ffffff',
    primaryColor: '#818cf8',
    primaryHover: '#6366f1',
    successColor: '#34d399',
    tableHeaderBg: 'rgba(255, 255, 255, 0.06)',
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
    spacing: { sm: '10px', md: '20px', lg: '30px' },
    buttonStyle: { padding: '10px 20px', textTransform: 'none', fontWeight: 500, borderRadius: '20px', color: '#ffffff' },
    chartSettings: { strokeWidth: 3, tension: 0.45, gridOpacity: 0.05 },
  },

  // 8. Cyberpunk / High-Tech Neon
  cyberpunk: {
    isDark: true,
    background: '#0a0314',
    cardBackground: 'rgba(24, 10, 40, 0.85)',
    cardBorder: '1px solid #00f0ff',
    cardShadow: '0 0 15px rgba(0, 240, 255, 0.2)',
    cardHoverBg: 'rgba(38, 15, 64, 0.9)',
    backdropFilter: 'blur(8px)',
    borderRadius: '4px',
    textPrimary: '#00f0ff',
    textSecondary: '#ff007f',
    textMuted: '#7b2cbf',
    inputBg: '#05010e',
    inputBorder: '1px solid #ff007f',
    inputColor: '#00f0ff',
    primaryColor: '#ff007f',
    primaryHover: '#d9006c',
    successColor: '#00ff66',
    tableHeaderBg: 'rgba(255, 0, 127, 0.15)',
    fontFamily: '"Courier New", Courier, monospace',
    spacing: { sm: '6px', md: '12px', lg: '20px' },
    buttonStyle: { padding: '8px 18px', textTransform: 'uppercase', fontWeight: 700, borderRadius: '0px', color: '#ffffff' },
    chartSettings: { strokeWidth: 2, tension: 0.1, gridOpacity: 0.2 },
  },

  // 9. Minimalist / Brutalism (Visoki kontrast, B&W)
  minimalist: {
    isDark: false,
    background: '#ffffff',
    cardBackground: '#ffffff',
    cardBorder: '2px solid #000000',
    cardShadow: '4px 4px 0px rgba(0, 0, 0, 1)',
    cardHoverBg: '#f4f4f4',
    backdropFilter: 'none',
    borderRadius: '0px',
    textPrimary: '#000000',
    textSecondary: '#333333',
    textMuted: '#666666',
    inputBg: '#ffffff',
    inputBorder: '2px solid #000000',
    inputColor: '#000000',
    primaryColor: '#000000',
    primaryHover: '#222222',
    successColor: '#000000',
    tableHeaderBg: '#f2f2f2',
    fontFamily: '"Space Grotesk", "Helvetica Neue", sans-serif',
    spacing: { sm: '12px', md: '24px', lg: '32px' },
    buttonStyle: { padding: '12px 24px', textTransform: 'uppercase', fontWeight: 700, borderRadius: '0px', color: '#ffffff' },
    chartSettings: { strokeWidth: 3, tension: 0, gridOpacity: 0.4 },
  },
};

export const getThemeStyles = (mode: string = 'dark'): ThemeStyles => {
  return themes[mode as ThemeMode] ?? themes.dark;
};

export const getThemeCssVariables = (mode: string = 'dark'): React.CSSProperties => {
  const theme = getThemeStyles(mode);
  return {
    '--theme-bg': theme.background,
    '--theme-card-bg': theme.cardBackground,
    '--theme-card-border': theme.cardBorder,
    '--theme-card-shadow': theme.cardShadow,
    '--theme-card-hover-bg': theme.cardHoverBg,
    '--theme-backdrop': theme.backdropFilter,
    '--theme-radius': theme.borderRadius,
    '--theme-text-primary': theme.textPrimary,
    '--theme-text-secondary': theme.textSecondary,
    '--theme-text-muted': theme.textMuted,
    '--theme-input-bg': theme.inputBg,
    '--theme-input-border': theme.inputBorder,
    '--theme-input-color': theme.inputColor,
    '--theme-primary': theme.primaryColor,
    '--theme-primary-hover': theme.primaryHover,
    '--theme-success': theme.successColor,
    '--theme-font': theme.fontFamily,
    '--theme-space-sm': theme.spacing.sm,
    '--theme-space-md': theme.spacing.md,
    '--theme-space-lg': theme.spacing.lg,
    '--theme-btn-padding': theme.buttonStyle.padding,
    '--theme-btn-transform': theme.buttonStyle.textTransform,
    '--theme-btn-weight': theme.buttonStyle.fontWeight,
    '--theme-btn-radius': theme.buttonStyle.borderRadius ?? theme.borderRadius,
    '--theme-btn-color': theme.buttonStyle.color,
  } as React.CSSProperties;
};