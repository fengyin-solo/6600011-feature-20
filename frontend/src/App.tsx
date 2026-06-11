import React from 'react';
import { WaveformChart } from './components/WaveformChart';
import { BandPowerChart } from './components/BandPowerChart';
import { ChannelSelector } from './components/ChannelSelector';
import { BrainStateDashboard } from './components/BrainStateDashboard';
import { CorrelationChart } from './components/CorrelationChart';
import { RecordingPanel } from './components/RecordingPanel';
import { useTheme } from './store/theme';

const App: React.FC = () => {
  const { colors, mode, toggleTheme } = useTheme();

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', transition: 'background 0.3s ease' }}>
      <nav style={{ width: '220px', background: colors.navBg, color: colors.navText, padding: '20px 0', boxShadow: '2px 0 8px rgba(0,0,0,0.1)', transition: 'background 0.3s ease' }}>
        <div style={{ padding: '0 16px', marginBottom: '8px' }}>
          <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 700, letterSpacing: '1px' }}>🧠 EEG Lab</h2>
          <div style={{ fontSize: '11px', color: colors.navTextSecondary, marginTop: '4px' }}>脑电数据分析平台</div>
        </div>
        <ChannelSelector />
        <div style={{ padding: '16px', marginTop: '8px' }}>
          <button
            onClick={toggleTheme}
            style={{
              width: '100%',
              padding: '10px 12px',
              background: colors.toggleBtnBg,
              color: colors.navText,
              border: `1px solid ${colors.navBtnBorder}`,
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = colors.toggleBtnHoverBg)}
            onMouseLeave={(e) => (e.currentTarget.style.background = colors.toggleBtnBg)}
          >
            <span>{mode === 'dark' ? '☀️' : '🌙'}</span>
            {mode === 'dark' ? '浅色模式' : '深色模式'}
          </button>
        </div>
      </nav>
      <main style={{ flex: 1, overflow: 'auto', background: colors.mainBg, transition: 'background 0.3s ease' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 600px', minWidth: 0 }}>
            <WaveformChart />
            <BandPowerChart />
            <CorrelationChart />
          </div>
          <div style={{ flex: '0 0 340px', maxWidth: '400px' }}>
            <BrainStateDashboard />
            <RecordingPanel />
          </div>
        </div>
      </main>
    </div>
  );
};
export default App;
