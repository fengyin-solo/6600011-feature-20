import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useEEGStore } from '../store/eeg';
import { useTheme } from '../store/theme';

const COLORS = ['#1565c0','#2e7d32','#f9a825','#e53935','#6a1b9a'];
const LABELS = ['Delta','Theta','Alpha','Beta','Gamma'];
const CHANNEL_NAMES: Record<string, string> = {
  Fp1: '左前额', Fp2: '右前额', F3: '左额', F4: '右额',
  C3: '左中央', C4: '右中央', P3: '左顶', P4: '右顶',
  O1: '左枕', O2: '右枕'
};

export const BandPowerChart: React.FC = () => {
  const { bandPower, selectedChannel, playbackMode } = useEEGStore();
  const { colors } = useTheme();
  const channelName = CHANNEL_NAMES[selectedChannel] || selectedChannel;

  if (!bandPower) {
    return (
      <div style={{ padding: '16px', background: colors.cardBg, borderRadius: '12px', margin: '16px', boxShadow: colors.cardShadow, border: `1px solid ${colors.cardBorder}`, transition: 'background 0.3s ease, border-color 0.3s ease' }}>
        <h3 style={{ margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '20px' }}>📊</span>
          <span style={{ color: colors.textPrimary }}>{selectedChannel}</span>
          <span style={{ fontSize: '13px', color: colors.textSecondary, fontWeight: 400 }}>{channelName} · 频段能量</span>
          {playbackMode && <span style={{ fontSize: '12px', color: colors.accent, fontWeight: 500 }}>⏮ 回放中</span>}
        </h3>
        <div style={{ color: colors.textTertiary, padding: '40px 0', textAlign: 'center' }}>等待数据中...</div>
      </div>
    );
  }

  const data = LABELS.map((label, i) => ({
    name: label,
    power: (bandPower as any)[label.toLowerCase()] || 0,
    color: COLORS[i]
  }));

  return (
    <div style={{ padding: '16px', background: colors.cardBg, borderRadius: '12px', margin: '16px', boxShadow: colors.cardShadow, border: `1px solid ${colors.cardBorder}`, transition: 'background 0.3s ease, border-color 0.3s ease' }}>
      <h3 style={{ margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '20px' }}>📊</span>
        <span style={{ color: colors.textPrimary }}>{selectedChannel}</span>
        <span style={{ fontSize: '13px', color: colors.textSecondary, fontWeight: 400 }}>{channelName} · 频段能量</span>
        {playbackMode && <span style={{ fontSize: '12px', color: colors.accent, fontWeight: 500 }}>⏮ 回放模式</span>}
      </h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: colors.chartAxisText }} stroke={colors.chartAxisLine} />
          <YAxis tick={{ fontSize: 10, fill: colors.chartAxisText }} stroke={colors.chartAxisLine} />
          <Tooltip contentStyle={{ background: colors.chartTooltipBg, color: colors.chartTooltipText, border: `1px solid ${colors.chartTooltipBorder}`, borderRadius: '6px' }} />
          <Bar dataKey="power" radius={[4, 4, 0, 0]}>
            {data.map((d, i) => <Cell key={i} fill={d.color} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
