import { useState } from 'react';
import { UploadPanel } from './components/UploadPanel';
import { DielinePreview } from './components/DielinePreview';
import { FoldControls } from './components/FoldControls';
import { Legend } from './components/Legend';
import { BoxScene } from './components/BoxScene';
import type { DielineParseResult } from './types/dieline';
import { parseDielineImage } from './lib/parseDieline';

function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [parseResult, setParseResult] = useState<DielineParseResult | null>(null);
  
  // Animation state
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [resetCameraToggle, setResetCameraToggle] = useState(false);

  const handleFileLoaded = async (src: string) => {
    setImageSrc(src);
    // Execute parse logic
    try {
      const result = await parseDielineImage(src);
      setParseResult(result);
    } catch (err) {
      console.error(err);
      setParseResult({
        panels: [],
        status: 'error',
        boxType: 'Unknown'
      });
    }
  };

  const handleParseStart = () => {
    setParseResult(null);
    setProgress(0);
    setIsPlaying(false);
  };

  return (
    <div className="app-container">
      {/* Left Sidebar */}
      <div className="left-panel">
        <div className="header">
          <h1>SiviQuantLabs Build Challenge 01</h1>
          <h2>2D Dieline → 3D Box</h2>
        </div>

        <UploadPanel 
          onFileLoaded={handleFileLoaded} 
          onParseStart={handleParseStart}
          fileName={imageSrc ? 'Uploaded Dieline' : null}
          parseResult={parseResult}
        />

        <FoldControls 
          progress={progress}
          setProgress={setProgress}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          onCameraReset={() => setResetCameraToggle(prev => !prev)}
          disabled={!parseResult || parseResult.panels.length === 0}
        />

        <Legend />

        <DielinePreview imageSrc={imageSrc} />
      </div>

      {/* Right 3D Viewport */}
      <div className="right-panel">
        {parseResult && parseResult.panels.length > 0 ? (
          <BoxScene 
            panels={parseResult.panels} 
            progress={progress} 
            resetCameraToggle={resetCameraToggle} 
          />
        ) : (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: '#94a3b8'
          }}>
            Upload a dieline to see the 3D box.
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
