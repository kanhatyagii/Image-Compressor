import React from "react";

const StatsCard = ({ originalSize, compressedSize }) => {
  const saved =
    originalSize && compressedSize
      ? (((originalSize - compressedSize) / originalSize) * 100).toFixed(1)
      : "0.0";

  return (
    <div className="stats-card">
      <div className="stat-box">
        <h4>Original</h4>
        <p>{originalSize ? `${(originalSize / 1024).toFixed(1)} KB` : "--"}</p>
      </div>

      <div className="stat-box">
        <h4>Compressed</h4>
        <p>{compressedSize ? `${(compressedSize / 1024).toFixed(1)} KB` : "--"}</p>
      </div>

      <div className="stat-box">
        <h4>Saved</h4>
        <p>{saved}%</p>
      </div>
    </div>
  );
};

export default StatsCard;