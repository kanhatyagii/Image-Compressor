import React, { useState } from "react";
import * as imageCompression from "image-conversion";

import UploadZone from "./UploadZone";
import PreviewCard from "./PreviewCard";
import StatsCard from "./StatsCard";
import QualitySlider from "./QualitySlider";

import "./Compressor.css";

const Compressor = () => {

  const [selectedImage, setSelectedImage] = useState(null);

  const [originalPreview, setOriginalPreview] = useState("");

  const [compressedPreview, setCompressedPreview] = useState("");

  const [compressedFile, setCompressedFile] = useState(null);

  const [quality, setQuality] = useState(80);

  const [originalSize, setOriginalSize] = useState(0);

  const [compressedSize, setCompressedSize] = useState(0);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");



 const handleImageSelect = (file) => {

  setError("");

  if (!file) return;

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (!allowedTypes.includes(file.type)) {
    setError("Only JPG, PNG and WEBP images are allowed.");
    return;
  }

  if (file.size > 10 * 1024 * 1024) {
    setError("Maximum file size is 10 MB.");
    return;
  }

  setSelectedImage(file);
  setCompressedPreview("");
  setCompressedFile(null);
  setOriginalSize(file.size);
  setCompressedSize(0);
  setOriginalPreview(URL.createObjectURL(file));
};



  const compressImage = async () => {

    if (!selectedImage) {

      setError("Please upload an image first.");

      return;

    }

    try {

      setLoading(true);

      const targetSize = Math.max(
        40,
        Math.round((selectedImage.size / 1024) * (quality / 100))
      );

      const result =
        await imageCompression.compressAccurately(
          selectedImage,
          targetSize
        );

      setCompressedFile(result);

      setCompressedPreview(
        URL.createObjectURL(result)
      );

      setCompressedSize(result.size);

    } catch (err) {

      console.log(err);

      setError("Compression failed.");

    } finally {

      setLoading(false);

    }

  };



  const resetAll = () => {

    setSelectedImage(null);

    setOriginalPreview("");

    setCompressedPreview("");

    setCompressedFile(null);

    setOriginalSize(0);

    setCompressedSize(0);

    setError("");

  };



  const downloadImage = () => {

    if (!compressedFile) return;

    const link = document.createElement("a");

    link.href = compressedPreview;

    link.download = "PixelShrink.jpg";

    link.click();

  };

  return (
    <div className="compressor-container">

      <UploadZone onImageSelect={handleImageSelect} />

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="preview-grid">

        <PreviewCard
          title="Original Image"
          image={originalPreview}
        />

        <PreviewCard
          title="Compressed Image"
          image={compressedPreview}
        />

      </div>

      <StatsCard
        originalSize={originalSize}
        compressedSize={compressedSize}
      />

      <QualitySlider
        quality={quality}
        setQuality={setQuality}
      />

      <div className="button-group">

        <button
          className="compress-btn"
          onClick={compressImage}
          disabled={loading}
        >
          {loading ? "Compressing..." : "Compress Image"}
        </button>

        <button
          className="download-btn"
          onClick={downloadImage}
          disabled={!compressedFile}
        >
          Download
        </button>

        <button
          className="reset-btn"
          onClick={resetAll}
        >
          Reset
        </button>

      </div>

    </div>
  );

};

export default Compressor;