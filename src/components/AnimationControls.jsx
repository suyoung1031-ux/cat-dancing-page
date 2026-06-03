import './AnimationControls.css';

export default function AnimationControls({ isPlaying, speed, onToggle, onSpeedChange }) {
  return (
    <div className="controls" role="group" aria-label="애니메이션 컨트롤">
      <button
        className={`toggle-btn ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-pressed={isPlaying}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      <div className="speed-controls" role="group" aria-label="속도 조절">
        {['slow', 'normal', 'fast'].map((s) => (
          <button
            key={s}
            className={`speed-btn ${speed === s ? 'active' : ''}`}
            onClick={() => onSpeedChange(s)}
            aria-pressed={speed === s}
          >
            {s === 'slow' ? '🐢 느리게' : s === 'normal' ? '😺 보통' : '⚡ 빠르게'}
          </button>
        ))}
      </div>
    </div>
  );
}
