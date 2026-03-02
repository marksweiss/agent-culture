import { useState } from 'react';
import TextPanel from './TextPanel';

const TABS = ['Prompt', 'Agent Response', 'Agent Art'];

export default function PieceLayout({ title, promptContent, responseContent, artComponent: Art }) {
  const [activeTab, setActiveTab] = useState(2);

  return (
    <div style={{
      background: '#080a08',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: "'Courier New', monospace",
      color: '#c8d8c0',
      margin: 0,
      padding: 0,
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        borderBottom: '1px solid #1a2a1a',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(0,255,100,0.02)',
        flexShrink: 0,
      }}>
        <div style={{
          fontSize: 11,
          letterSpacing: '0.35em',
          color: '#2a5a2a',
        }}>
          AGENT CULTURE
        </div>
        <div style={{
          fontSize: 18,
          letterSpacing: '0.08em',
          color: '#00ff9d',
          fontWeight: 700,
        }}>
          {title}
        </div>
        <div style={{ width: 100 }} />
      </div>

      {/* Tab Bar */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid #0f1a0f',
        background: '#0a0e0a',
        flexShrink: 0,
      }}>
        {TABS.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: i === activeTab ? '2px solid #00ff9d' : '2px solid transparent',
              padding: '12px 24px',
              fontSize: 11,
              letterSpacing: '0.2em',
              color: i === activeTab ? '#00ff9d' : '#2a5a2a',
              cursor: 'pointer',
              fontFamily: "'Courier New', monospace",
              transition: 'color 0.2s, border-color 0.2s',
            }}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {activeTab === 0 && <TextPanel text={promptContent} />}
        {activeTab === 1 && <TextPanel text={responseContent} />}
        {activeTab === 2 && <Art />}
      </div>
    </div>
  );
}
