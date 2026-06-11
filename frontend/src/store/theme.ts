import { create } from 'zustand';

export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
  navBg: string;
  navText: string;
  navTextSecondary: string;
  navAccent: string;
  navActiveBg: string;
  navActiveBorder: string;
  navActiveText: string;
  navActiveShadow: string;
  navBtnBg: string;
  navBtnBorder: string;
  navBtnInactiveBg: string;
  navBtnInactiveText: string;
  mainBg: string;
  cardBg: string;
  cardShadow: string;
  cardBorder: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  textInverse: string;
  divider: string;
  chartAxisText: string;
  chartAxisLine: string;
  chartGrid: string;
  chartTooltipBg: string;
  chartTooltipText: string;
  chartTooltipBorder: string;
  barBg: string;
  inputBg: string;
  inputBorder: string;
  inputText: string;
  btnPrimaryBg: string;
  btnPrimaryText: string;
  btnSecondaryBg: string;
  btnSecondaryText: string;
  btnDangerBg: string;
  btnDangerText: string;
  statusFocused: string;
  statusRelaxed: string;
  statusFatigued: string;
  statusNeutral: string;
  stateCardBg: string;
  stateCardBorder: string;
  recordingActiveBg: string;
  recordingActiveText: string;
  playbackBg: string;
  playbackBorder: string;
  playbackAccent: string;
  dialogOverlay: string;
  dialogBg: string;
  emptyBorder: string;
  toggleBtnBg: string;
  toggleBtnHoverBg: string;
  channelHighlightBg: string;
  channelHighlightBorder: string;
  accent: string;
  accentLight: string;
  accentDark: string;
}

const lightTheme: ThemeColors = {
  navBg: '#0d1b2a',
  navText: '#fff',
  navTextSecondary: '#64748b',
  navAccent: '#90caf9',
  navActiveBg: '#1565c0',
  navActiveBorder: '#64b5f6',
  navActiveText: '#fff',
  navActiveShadow: 'rgba(21, 101, 192, 0.5)',
  navBtnBg: '#1565c0',
  navBtnBorder: '#37474f',
  navBtnInactiveBg: '#1e293b',
  navBtnInactiveText: '#94a3b8',
  mainBg: '#f5f7fa',
  cardBg: '#fff',
  cardShadow: '0 2px 8px rgba(0,0,0,0.06)',
  cardBorder: 'transparent',
  textPrimary: '#333',
  textSecondary: '#666',
  textTertiary: '#999',
  textInverse: '#fff',
  divider: '#eee',
  chartAxisText: '#666',
  chartAxisLine: '#ccc',
  chartGrid: '#e0e0e0',
  chartTooltipBg: '#fff',
  chartTooltipText: '#333',
  chartTooltipBorder: '#e0e0e0',
  barBg: '#e0e0e0',
  inputBg: '#fff',
  inputBorder: '#e0e0e0',
  inputText: '#333',
  btnPrimaryBg: '#1565c0',
  btnPrimaryText: '#fff',
  btnSecondaryBg: '#f5f5f5',
  btnSecondaryText: '#666',
  btnDangerBg: '#ffebee',
  btnDangerText: '#d32f2f',
  statusFocused: '#1976d2',
  statusRelaxed: '#388e3c',
  statusFatigued: '#d32f2f',
  statusNeutral: '#757575',
  stateCardBg: '#fff',
  stateCardBorder: 'transparent',
  recordingActiveBg: '#ffebee',
  recordingActiveText: '#d32f2f',
  playbackBg: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
  playbackBorder: '#90caf9',
  playbackAccent: '#1565c0',
  dialogOverlay: 'rgba(0,0,0,0.5)',
  dialogBg: '#fff',
  emptyBorder: '#e0e0e0',
  toggleBtnBg: '#1e293b',
  toggleBtnHoverBg: '#2d3a4f',
  channelHighlightBg: 'rgba(21, 101, 192, 0.2)',
  channelHighlightBorder: '#1565c0',
  accent: '#1565c0',
  accentLight: '#e3f2fd',
  accentDark: '#0d47a1',
};

const darkTheme: ThemeColors = {
  navBg: '#0a0f1a',
  navText: '#e2e8f0',
  navTextSecondary: '#64748b',
  navAccent: '#64b5f6',
  navActiveBg: '#1565c0',
  navActiveBorder: '#64b5f6',
  navActiveText: '#fff',
  navActiveShadow: 'rgba(21, 101, 192, 0.4)',
  navBtnBg: '#1565c0',
  navBtnBorder: '#2d3748',
  navBtnInactiveBg: '#1a202c',
  navBtnInactiveText: '#718096',
  mainBg: '#111827',
  cardBg: '#1e293b',
  cardShadow: '0 2px 8px rgba(0,0,0,0.3)',
  cardBorder: '#2d3748',
  textPrimary: '#e2e8f0',
  textSecondary: '#94a3b8',
  textTertiary: '#64748b',
  textInverse: '#0f172a',
  divider: '#334155',
  chartAxisText: '#94a3b8',
  chartAxisLine: '#475569',
  chartGrid: '#334155',
  chartTooltipBg: '#1e293b',
  chartTooltipText: '#e2e8f0',
  chartTooltipBorder: '#475569',
  barBg: '#334155',
  inputBg: '#0f172a',
  inputBorder: '#475569',
  inputText: '#e2e8f0',
  btnPrimaryBg: '#1565c0',
  btnPrimaryText: '#fff',
  btnSecondaryBg: '#334155',
  btnSecondaryText: '#94a3b8',
  btnDangerBg: '#3b1111',
  btnDangerText: '#ef5350',
  statusFocused: '#42a5f5',
  statusRelaxed: '#66bb6a',
  statusFatigued: '#ef5350',
  statusNeutral: '#9e9e9e',
  stateCardBg: '#1a202c',
  stateCardBorder: '#2d3748',
  recordingActiveBg: '#3b1111',
  recordingActiveText: '#ef5350',
  playbackBg: 'linear-gradient(135deg, #1a237e, #0d1b4a)',
  playbackBorder: '#3949ab',
  playbackAccent: '#42a5f5',
  dialogOverlay: 'rgba(0,0,0,0.7)',
  dialogBg: '#1e293b',
  emptyBorder: '#475569',
  toggleBtnBg: '#1a202c',
  toggleBtnHoverBg: '#2d3748',
  channelHighlightBg: 'rgba(21, 101, 192, 0.25)',
  channelHighlightBorder: '#42a5f5',
  accent: '#42a5f5',
  accentLight: '#1a237e',
  accentDark: '#0d47a1',
};

const THEME_STORAGE_KEY = 'eeg_theme_mode';

interface ThemeState {
  mode: ThemeMode;
  colors: ThemeColors;
  toggleTheme: () => void;
}

const loadThemeMode = (): ThemeMode => {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {}
  return 'light';
};

export const useThemeStore = create<ThemeState>((set) => ({
  mode: loadThemeMode(),
  colors: loadThemeMode() === 'dark' ? darkTheme : lightTheme,
  toggleTheme: () =>
    set((state) => {
      const next = state.mode === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {}
      return { mode: next, colors: next === 'dark' ? darkTheme : lightTheme };
    }),
}));

export const useTheme = () => {
  const { mode, colors, toggleTheme } = useThemeStore();
  return { mode, colors, toggleTheme, isDark: mode === 'dark' };
};
