export default function TextPanel({ text }) {
  return (
    <div style={{
      background: '#060a06',
      flex: 1,
      padding: '32px',
      overflow: 'auto',
      fontFamily: "'Courier New', monospace",
    }}>
      <div style={{
        maxWidth: 720,
        margin: '0 auto',
        fontSize: 15,
        lineHeight: 2,
        color: '#7ab87a',
        letterSpacing: '0.02em',
        whiteSpace: 'pre-wrap',
      }}>
        {text}
      </div>
    </div>
  );
}
