import React, { useState } from "react";
import * as imageCompression from "image-conversion";
import "./Compressor.css";


const Compressor = () => {
  const [image, setImage] = useState(null);
  const [compressed, setCompressed] = useState(null);

  const handleUpload = (e) => {
    setImage(e.target.files[0]);
  };

  const compressImage = async () => {
    if (!image) return;

    const result = await imageCompression.compressAccurately(image, 100);
    console.log(result);
    setCompressed(URL.createObjectURL(result));
  };

  return (
    <div className="mainContainer">
      <input type="file" accept="image/*" onChange={handleUpload} />

      <br /><br />

      <button onClick={compressImage}>Compress</button>

      <br /><br />

      {compressed && (
        <div>
          <h4>Compressed Image:</h4>
          <img src={compressed} alt="compressed" width="300" />
          <br />
          <a href={compressed} download="compressed.jpg">
            Download
          </a>
        </div>
      )}
    </div>
  );
};

export default Compressor;
