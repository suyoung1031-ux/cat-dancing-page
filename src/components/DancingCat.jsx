import catSvg from '../assets/images/cat.svg';
import './DancingCat.css';

export default function DancingCat({ isPlaying, speed }) {
  const speedMap = { slow: '2s', normal: '1s', fast: '0.5s' };
  const duration = speedMap[speed] || '1s';

  return (
    <div className="dancing-cat-wrapper">
      <div
        className={`cat-container ${isPlaying ? 'dancing' : 'paused'}`}
        style={{ '--dance-duration': duration }}
        aria-label="춤추는 고양이"
        role="img"
      >
        <img
          src={catSvg}
          alt="춤추는 고양이"
          className="cat-image"
          draggable={false}
        />
        {isPlaying && (
          <>
            <div className="music-note note-1">♪</div>
            <div className="music-note note-2">♫</div>
            <div className="music-note note-3">♩</div>
            <div className="sparkle s1">✦</div>
            <div className="sparkle s2">✧</div>
            <div className="sparkle s3">✦</div>
          </>
        )}
      </div>
    </div>
  );
}
