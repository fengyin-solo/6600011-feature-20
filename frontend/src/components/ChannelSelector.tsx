import React from 'react';
import { useEEGStore } from '../store/eeg';
import { useTheme } from '../store/theme';

const CHANNELS = ['Fp1','Fp2','F3','F4','C3','C4','P3','P4','O1','O2'];
const CHANNEL_NAMES: Record<string, string> = {
  Fp1: '左前额', Fp2: '右前额', F3: '左额', F4: '右额',
  C3: '左中央', C4: '右中央', P3: '左顶', P4: '右顶',
  O1: '左枕', O2: '右枕'
};

export const ChannelSelector: React.FC = () => {
  const { selectedChannel, setChannel } = useEEGStore();
  const { colors } = useTheme();

  return (
    <div style={{ padding: '16px' }}>
      <h3 style={{ margin: '0 0 12px', fontSize: '14px', color: colors.navAccent }}>通道选择</h3>
      <div style={{ marginBottom: '16px', padding: '12px', background: colors.channelHighlightBg, borderRadius: '8px', border: `2px solid ${colors.channelHighlightBorder}` }}>
        <div style={{ fontSize: '11px', color: colors.navAccent, marginBottom: '4px' }}>当前关注</div>
        <div style={{ fontSize: '24px', fontWeight: 800, color: colors.navText, letterSpacing: '1px' }}>{selectedChannel}</div>
        <div style={{ fontSize: '12px', color: colors.navAccent, marginTop: '2px' }}>{CHANNEL_NAMES[selectedChannel]}</div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {CHANNELS.map(ch => (
          <button
            key={ch}
            onClick={() => setChannel(ch)}
            title={CHANNEL_NAMES[ch]}
            style={{
              padding: selectedChannel === ch ? '8px 14px' : '6px 12px',
              borderRadius: '16px',
              border: selectedChannel === ch ? `2px solid ${colors.navActiveBorder}` : `1px solid ${colors.navBtnBorder}`,
              background: selectedChannel === ch ? colors.navActiveBg : colors.navBtnInactiveBg,
              color: selectedChannel === ch ? colors.navActiveText : colors.navBtnInactiveText,
              cursor: 'pointer',
              fontSize: selectedChannel === ch ? '13px' : '12px',
              fontWeight: selectedChannel === ch ? 700 : 400,
              transition: 'all 0.2s ease',
              boxShadow: selectedChannel === ch ? `0 2px 8px ${colors.navActiveShadow}` : 'none',
              transform: selectedChannel === ch ? 'scale(1.05)' : 'scale(1)'
            }}
          >
            {ch}
          </button>
        ))}
      </div>
    </div>
  );
};
