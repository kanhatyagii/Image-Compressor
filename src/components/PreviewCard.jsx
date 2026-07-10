import React from "react";

const PreviewCard = ({ title, image }) => {
  return (
    <div className="preview-card">
      <h3>{title}</h3>

      {image ? (
        <img src={image} alt={title} />
      ) : (
        <div className="empty-preview">
          No Image
        </div>
      )}
    </div>
  );
};

export default PreviewCard;