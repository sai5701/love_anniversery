import { Pause, Play } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicPlayer({ isPlaying, onToggle }: MusicPlayerProps) {
  return (
    <button
      type="button"
      className="icon-control-btn"
      onClick={onToggle}
      aria-label={isPlaying ? 'Pause romantic background music' : 'Play romantic background music'}
      aria-pressed={isPlaying}
    >
      {isPlaying ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
      <span className="music-bars" aria-hidden="true">
        <span className={`music-bar ${isPlaying ? 'music-bar--active' : 'music-bar--idle'}`} />
        <span className={`music-bar ${isPlaying ? 'music-bar--active' : 'music-bar--idle'}`} />
        <span className={`music-bar ${isPlaying ? 'music-bar--active' : 'music-bar--idle'}`} />
      </span>
      <span>{isPlaying ? 'Pause' : 'Music'}</span>
    </button>
  );
}
