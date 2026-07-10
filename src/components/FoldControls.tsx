import React, { useEffect, useRef } from 'react';

interface FoldControlsProps {
  progress: number;
  setProgress: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  onCameraReset: () => void;
  disabled?: boolean;
}

export const FoldControls: React.FC<FoldControlsProps> = ({
  progress,
  setProgress,
  isPlaying,
  setIsPlaying,
  onCameraReset,
  disabled = false
}) => {
  const requestRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  const animate = (time: number) => {
    if (lastTimeRef.current != undefined) {
      const deltaTime = time - lastTimeRef.current;
      
      setProgress((prevProgress) => {
        // approx 2 seconds to fold completely
        const speed = 0.0005; 
        const next = prevProgress + deltaTime * speed;
        if (next >= 1) {
          setIsPlaying(false);
          return 1;
        }
        return next;
      });
    }
    lastTimeRef.current = time;
    if (isPlaying) {
      requestRef.current = requestAnimationFrame(animate);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      lastTimeRef.current = performance.now();
      requestRef.current = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(requestRef.current);
    }
    return () => cancelAnimationFrame(requestRef.current);
  }, [isPlaying]);

  const handlePlayPause = () => {
    if (progress >= 1) {
      setProgress(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  return (
    <div className="section">
      <div className="section-title">Controls</div>
      
      <div className="controls-grid">
        <button className="btn" onClick={handlePlayPause} disabled={disabled}>
          {isPlaying ? 'Pause' : (progress >= 1 ? 'Replay' : 'Play')}
        </button>
        <button className="btn secondary" onClick={handleReset} disabled={disabled}>
          Reset
        </button>
        <button className="btn secondary" onClick={onCameraReset}>
          Cam Reset
        </button>
      </div>

      <div className="slider-container">
        <div className="slider-header">
          <span>Fold Progress</span>
          <span>{Math.round(progress * 100)}%</span>
        </div>
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={progress}
          onChange={(e) => {
            setIsPlaying(false);
            setProgress(parseFloat(e.target.value));
          }}
          disabled={disabled}
        />
      </div>
    </div>
  );
};
