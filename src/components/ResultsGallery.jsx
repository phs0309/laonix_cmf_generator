import React, { useState } from 'react';
import './ResultsGallery.css';

const ResultsGallery = ({ results, loading, originalImage, onDownload }) => {
  const [selectedResult, setSelectedResult] = useState(null);
  const [comparisonMode, setComparisonMode] = useState(false);

  if (loading) {
    return (
      <div className="results-gallery">
        <div className="loading-container">
          <div className="loading-animation">
            <div className="loading-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
          <h3>🎨 Nano Banana가 이미지를 변경하고 있습니다...</h3>
          <p>AI가 선택한 재질과 색상으로 제품을 변환하는 중입니다</p>
        </div>
      </div>
    );
  }

  if (!results || results.length === 0) {
    return null;
  }

  const handleResultClick = (result) => {
    setSelectedResult(result);
  };

  const closeModal = () => {
    setSelectedResult(null);
  };

  const handleDownloadResult = (result) => {
    // 이미지가 있으면 이미지 다운로드, 없으면 텍스트 다운로드
    if (result.result.imageUrl) {
      downloadImage(result.result.imageUrl, `cmf-${result.material}-${result.color.replace('#', '')}-${Date.now()}.png`);
    } else {
      const fileName = `cmf-${result.material}-${result.color.replace('#', '')}-${Date.now()}.txt`;
      const content = `CMF 디자인 결과\n\n재질: ${result.material}\n색상: ${result.color}\n생성 시간: ${result.result.timestamp}\n\n변경 설명:\n${result.result.description}`;
      
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    }
  };

  const downloadImage = async (imageUrl, fileName) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('이미지 다운로드 실패:', error);
      alert('이미지 다운로드에 실패했습니다.');
    }
  };

  const successResults = results.filter(r => !r.error);
  const errorResults = results.filter(r => r.error);

  return (
    <div className="results-gallery">
      <div className="gallery-header">
        <div className="header-content">
          <h2>🖼️ CMF 변경 결과</h2>
          <p>{successResults.length}개의 변형이 성공적으로 생성되었습니다</p>
        </div>
        
        <div className="gallery-controls">
          <button 
            className={`view-mode-button ${comparisonMode ? '' : 'active'}`}
            onClick={() => setComparisonMode(false)}
          >
            갤러리 뷰
          </button>
          <button 
            className={`view-mode-button ${comparisonMode ? 'active' : ''}`}
            onClick={() => setComparisonMode(true)}
          >
            비교 뷰
          </button>
        </div>
      </div>

      {comparisonMode ? (
        <div className="comparison-view">
          <div className="comparison-grid">
            <div className="original-section">
              <h3>원본 이미지</h3>
              {originalImage && (
                <div className="original-image-container">
                  <img 
                    src={URL.createObjectURL(originalImage)} 
                    alt="Original"
                    className="comparison-image"
                  />
                  <div className="image-label">Original</div>
                </div>
              )}
            </div>
            
            <div className="results-section">
              <h3>변경된 이미지들</h3>
              <div className="comparison-results">
                {successResults.map((result, index) => (
                  <div key={result.id} className="comparison-result">
                    <div className="result-description">
                      <div className="result-tags">
                        <span className="material-tag">{result.material}</span>
                        <span 
                          className="color-tag"
                          style={{ backgroundColor: result.color }}
                        >
                          {result.color}
                        </span>
                      </div>
                      <p className="description-text">
                        {result.result.description.substring(0, 150)}...
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="gallery-grid">
          {successResults.map((result, index) => (
            <div key={result.id} className="result-card">
              <div className="card-header">
                <div className="result-info">
                  <span className="material-label">{result.material}</span>
                  <div 
                    className="color-indicator"
                    style={{ backgroundColor: result.color }}
                    title={result.color}
                  />
                </div>
                <div className="card-actions">
                  <button 
                    className="action-button view-button"
                    onClick={() => handleResultClick(result)}
                  >
                    상세보기
                  </button>
                  <button 
                    className="action-button download-button"
                    onClick={() => handleDownloadResult(result)}
                  >
                    다운로드
                  </button>
                </div>
              </div>
              
              <div className="result-content">
                <div className="result-preview">
                  {result.result.imageUrl ? (
                    <img 
                      src={result.result.imageUrl} 
                      alt={`${result.material} ${result.color}`}
                      className="result-image"
                    />
                  ) : (
                    <div className="preview-placeholder">
                      <span className="preview-icon">🎨</span>
                      <p>AI 변경 설명만</p>
                    </div>
                  )}
                </div>
                
                <div className="result-description">
                  <p>{result.result.description.substring(0, 120)}...</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {errorResults.length > 0 && (
        <div className="error-results">
          <h3>⚠️ 생성 실패</h3>
          <div className="error-list">
            {errorResults.map((result, index) => (
              <div key={index} className="error-item">
                <span className="error-material">{result.material} - {result.color}</span>
                <span className="error-message">{result.error}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 모달 */}
      {selectedResult && (
        <div className="result-modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={closeModal}>×</button>
            
            <div className="modal-header">
              <h3>CMF 변경 결과</h3>
              <div className="modal-tags">
                <span className="modal-material-tag">{selectedResult.material}</span>
                <span 
                  className="modal-color-tag"
                  style={{ backgroundColor: selectedResult.color }}
                >
                  {selectedResult.color}
                </span>
              </div>
            </div>

            <div className="modal-body">
              {selectedResult.result.imageUrl && (
                <div className="modal-image-container">
                  <img 
                    src={selectedResult.result.imageUrl} 
                    alt={`${selectedResult.material} ${selectedResult.color}`}
                    className="modal-result-image"
                  />
                </div>
              )}
              
              <div className="modal-description">
                <h4>AI 변경 설명</h4>
                <div className="description-content">
                  {selectedResult.result.description.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>

              <div className="modal-metadata">
                <div className="metadata-item">
                  <span className="metadata-label">생성 시간:</span>
                  <span className="metadata-value">
                    {new Date(selectedResult.result.timestamp).toLocaleString('ko-KR')}
                  </span>
                </div>
                <div className="metadata-item">
                  <span className="metadata-label">재질:</span>
                  <span className="metadata-value">{selectedResult.material}</span>
                </div>
                <div className="metadata-item">
                  <span className="metadata-label">색상:</span>
                  <span className="metadata-value">
                    <span 
                      className="inline-color-dot"
                      style={{ backgroundColor: selectedResult.color }}
                    />
                    {selectedResult.color.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button 
                className="modal-download-button"
                onClick={() => handleDownloadResult(selectedResult)}
              >
                결과 다운로드
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsGallery;