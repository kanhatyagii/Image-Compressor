import React from "react";

const QualitySlider = ({ quality, setQuality }) => {
  return (
    <div className="quality-slider">

      <label>
        Compression Quality
      </label>

      <input
        type="range"
        min="10"
        max="100"
        value={quality}
        onChange={(e)=>setQuality(Number(e.target.value))}
      />

      <span>{quality}%</span>

    </div>
  );
};

export default QualitySlider;