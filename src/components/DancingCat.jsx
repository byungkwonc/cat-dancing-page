import catSvg from '../assets/images/cat.svg';
import './DancingCat.css';

export default function DancingCat({ isPlaying, speed }) {
  const animationState = isPlaying ? 'running' : 'paused';
  const duration = 1.2 / speed;

  return (
    <div className="dancing-cat-container">
      <div className="music-notes" style={{ animationPlayState: animationState }}>
        {['♪', '♫', '♬', '♩'].map((note, i) => (
          <span
            key={i}
            className="note"
            style={{
              animationPlayState: animationState,
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${duration * 1.5}s`,
              left: `${20 + i * 20}%`,
            }}
          >
            {note}
          </span>
        ))}
      </div>

      <div
        className="cat-wrapper"
        style={{
          animationPlayState: animationState,
          animationDuration: `${duration}s`,
        }}
      >
        <img src={catSvg} alt="Dancing Cat" className="cat-image" />
      </div>

      <div
        className="shadow"
        style={{
          animationPlayState: animationState,
          animationDuration: `${duration}s`,
        }}
      />

      <div className="dance-floor" style={{ animationPlayState: animationState }} />
    </div>
  );
}
