import React from "react";

const UploadZone = ({ onImageSelect }) => {
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      onImageSelect(file);
    }
  };

  return (
    <div className="upload-zone">
      <label htmlFor="uploadInput" className="upload-card">
        <div className="upload-icon">☁️⬆️</div>

        <h2>Upload Your Image</h2>

        <p>Drag & Drop or Click to Browse</p>

        <input
          id="uploadInput"
          type="file"
          accept="image/*"
          hidden
          onChange={handleFile}
        />
      </label>
    </div>
  );
};

export default UploadZone;