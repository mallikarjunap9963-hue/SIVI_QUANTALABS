import React from 'react';

export const Legend: React.FC = () => {
  return (
    <div className="section">
      <div className="section-title">Line Legend</div>
      <div className="legend-items">
        <div className="legend-item">
          <div className="legend-color c-red"></div>
          <span>Cut / Contour / Slot</span>
        </div>
        <div className="legend-item">
          <div className="legend-color c-green"></div>
          <span>Crease / Fold</span>
        </div>
        <div className="legend-item">
          <div className="legend-color c-blue"></div>
          <span>Score</span>
        </div>
      </div>
    </div>
  );
};
