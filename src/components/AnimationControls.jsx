import './AnimationControls.css';

const SPEEDS = [
  { label: '0.5x', value: 0.5 },
  { label: '1x', value: 1 },
  { label: '1.5x', value: 1.5 },
  { label: '2x', value: 2 },
];

export default function AnimationControls({ isPlaying, speed, onToggle, onSpeedChange }) {
  return (
    <div className="controls" role="toolbar" aria-label="Animation controls">
      <button
        className={`toggle-btn ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
      >
        <span className="btn-icon">{isPlaying ? '⏸' : '▶'}</span>
        <span className="btn-text">{isPlaying ? '멈추기' : '춤추기'}</span>
      </button>

      <div className="speed-controls" role="radiogroup" aria-label="Animation speed">
        <span className="speed-label">속도:</span>
        {SPEEDS.map(({ label, value }) => (
          <button
            key={value}
            className={`speed-btn ${speed === value ? 'active' : ''}`}
            onClick={() => onSpeedChange(value)}
            role="radio"
            aria-checked={speed === value}
            aria-label={`Speed ${label}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
