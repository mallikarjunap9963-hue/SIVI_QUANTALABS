import React from 'react';

interface DielinePreviewProps {
  imageSrc: string | null;
}

export const DielinePreview: React.FC<DielinePreviewProps> = ({ imageSrc }) => {
  return (
    <div className="section">
      <div className="section-title">2D Preview</div>
      <div className="preview-wrapper">
        {imageSrc ? (
          <img src={imageSrc} alt="Dieline Preview" />
        ) : (
          <span className="preview-empty">No file uploaded</span>
        )}
      </div>
    </div>
  );
};
