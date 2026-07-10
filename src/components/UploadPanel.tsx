import React from 'react';
import { fileToDataUrl, convertPdfToCanvas } from '../lib/pdfToCanvas';
import type { DielineParseResult } from '../types/dieline';

interface UploadPanelProps {
  onFileLoaded: (src: string) => void;
  onParseStart: () => void;
  fileName: string | null;
  parseResult: DielineParseResult | null;
}

export const UploadPanel: React.FC<UploadPanelProps> = ({ 
  onFileLoaded, 
  onParseStart,
  fileName,
  parseResult
}) => {
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    onParseStart();

    try {
      if (file.type === 'application/pdf') {
        const canvas = await convertPdfToCanvas(file);
        const dataUrl = canvas.toDataURL('image/png');
        onFileLoaded(dataUrl);
      } else {
        const dataUrl = await fileToDataUrl(file);
        onFileLoaded(dataUrl);
      }
    } catch (err) {
      console.error('Failed to load file', err);
      alert('Failed to load file. Please try a valid PNG, JPG, or PDF.');
    }
  };

  return (
    <div className="section">
      <div className="section-title">1. Upload</div>
      <div className="upload-container">
        <div className="file-input-wrapper btn">
          <span>Upload Dieline (PDF/Image)</span>
          <input 
            type="file" 
            accept="image/png, image/jpeg, application/pdf" 
            onChange={handleFileChange} 
          />
        </div>
        
        {fileName && (
          <div className="status-row">
            <span className="status-label">File:</span>
            <span className="file-name">{fileName}</span>
          </div>
        )}

        {parseResult && (
          <>
            <div className="status-row">
              <span className="status-label">Parser Status:</span>
              <span style={{ color: parseResult.status === 'success' ? '#22c55e' : '#eab308' }}>
                {parseResult.status.toUpperCase()}
              </span>
            </div>
            <div className="status-row">
              <span className="status-label">Detected Type:</span>
              <span style={{ color: '#f8fafc' }}>{parseResult.boxType}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
