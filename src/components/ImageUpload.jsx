import React, { useState, useRef } from 'react';
import './ImageUpload.css';

const ImageUpload = ({ onImageSelect, selectedImage }) => {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    if (file.type.startsWith('image/')) {
      onImageSelect(file);
    } else {
      alert('이미지 파일만 업로드 가능합니다.');
    }
  };

  const onButtonClick = () => {
    inputRef.current.click();
  };

  return (
    <div className="image-upload-container">
      <div
        className={`upload-area ${dragActive ? 'drag-active' : ''} ${selectedImage ? 'has-image' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={onButtonClick}
      >
        <input
          ref={inputRef}
          type="file"
          className="file-input"
          accept="image/*"
          onChange={handleChange}
        />
        
        {selectedImage ? (
          <div className="image-preview">
            <img 
              src={URL.createObjectURL(selectedImage)} 
              alt="Original" 
              className="preview-image"
            />
            <div className="image-overlay">
              <div className="image-info">
                <h3>원본 이미지</h3>
                <p>클릭하여 다른 이미지 선택</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="upload-placeholder">
            <div className="upload-icon">🖼️</div>
            <h3>제품 이미지 업로드</h3>
            <p className="upload-text">
              CMF 편집을 원하는 제품 이미지를 업로드하세요
            </p>
            <p className="upload-subtext">
              드래그 앤 드롭 또는 클릭하여 선택 • JPG, PNG 지원
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;