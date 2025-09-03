import React, { useState } from 'react';
import ImageUpload from './components/ImageUpload';
import CMFControls from './components/CMFControls';
import ResultsGallery from './components/ResultsGallery';
import { changeMaterial, changeColor, generateCMFVariations } from './config/nanoBanana';
import './App.css';

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentOperation, setCurrentOperation] = useState('');

  const handleImageSelect = (file) => {
    setSelectedImage(file);
    setResults([]);
    setError(null);
  };

  const handleMaterialChange = async (material, color) => {
    if (!selectedImage) {
      setError('먼저 이미지를 업로드해주세요.');
      return;
    }

    setLoading(true);
    setError(null);
    setCurrentOperation(`${material} 재질로 변경 중...`);

    try {
      const result = await changeMaterial(selectedImage, material, color);
      
      const newResult = {
        id: `${material}-${color}-${Date.now()}`,
        material,
        color,
        result,
        timestamp: new Date().toISOString()
      };

      setResults(prev => [newResult, ...prev]);
    } catch (err) {
      setError(err.message || '재질 변경 중 오류가 발생했습니다.');
      console.error('Material change error:', err);
    } finally {
      setLoading(false);
      setCurrentOperation('');
    }
  };

  const handleColorChange = async (color, material) => {
    if (!selectedImage) {
      setError('먼저 이미지를 업로드해주세요.');
      return;
    }

    setLoading(true);
    setError(null);
    setCurrentOperation(`${color} 색상으로 변경 중...`);

    try {
      const result = await changeColor(selectedImage, color, true);
      
      const newResult = {
        id: `color-${color}-${Date.now()}`,
        material: material || '기존 재질',
        color,
        result,
        timestamp: new Date().toISOString()
      };

      setResults(prev => [newResult, ...prev]);
    } catch (err) {
      setError(err.message || '색상 변경 중 오류가 발생했습니다.');
      console.error('Color change error:', err);
    } finally {
      setLoading(false);
      setCurrentOperation('');
    }
  };

  const handleGenerateVariations = async (materials, colors) => {
    if (!selectedImage) {
      setError('먼저 이미지를 업로드해주세요.');
      return;
    }

    setLoading(true);
    setError(null);
    setCurrentOperation(`${materials.length * colors.length}개 변형 생성 중...`);

    try {
      const variations = await generateCMFVariations(selectedImage, materials, colors);
      setResults(variations);
    } catch (err) {
      setError(err.message || '변형 생성 중 오류가 발생했습니다.');
      console.error('Variations generation error:', err);
    } finally {
      setLoading(false);
      setCurrentOperation('');
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setResults([]);
    setError(null);
    setCurrentOperation('');
  };

  const handleDownload = (result) => {
    const fileName = `nano-banana-cmf-${result.material}-${result.color.replace('#', '')}-${Date.now()}.txt`;
    const content = `Nano Banana CMF 결과\n\n재질: ${result.material}\n색상: ${result.color}\n생성 시간: ${result.timestamp}\n\n변경 설명:\n${result.result.description}`;
    
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <div className="header-content">
            <h1>🍌 Nano Banana CMF Tool</h1>
            <p>AI로 제품의 색상과 재질을 실시간 변경하는 디자인 도구</p>
          </div>
          
          {loading && (
            <div className="operation-status">
              <div className="status-indicator">
                <div className="spinner"></div>
                <span>{currentOperation}</span>
              </div>
            </div>
          )}
        </header>

        <main className="app-main">
          <div className="main-content">
            <div className="left-panel">
              <ImageUpload 
                onImageSelect={handleImageSelect}
                selectedImage={selectedImage}
              />

              <CMFControls 
                onMaterialChange={handleMaterialChange}
                onColorChange={handleColorChange}
                onGenerateVariations={handleGenerateVariations}
                loading={loading}
              />
            </div>

            <div className="right-panel">
              {error && (
                <div className="error-message">
                  <span className="error-icon">⚠️</span>
                  <span>{error}</span>
                  <button 
                    className="error-close"
                    onClick={() => setError(null)}
                  >
                    ×
                  </button>
                </div>
              )}

              <ResultsGallery 
                results={results}
                loading={loading}
                originalImage={selectedImage}
                onDownload={handleDownload}
              />

              {!loading && results.length === 0 && !selectedImage && (
                <div className="empty-state">
                  <div className="empty-icon">🎨</div>
                  <h3>Nano Banana CMF Tool에 오신 것을 환영합니다!</h3>
                  <p>제품 이미지를 업로드하고 원하는 재질과 색상을 선택해보세요</p>
                  <ul className="feature-list">
                    <li>✨ 실시간 재질 변경 (금속, 나무, 플라스틱 등)</li>
                    <li>🎨 색상 커스터마이징</li>
                    <li>📊 일괄 변형 생성</li>
                    <li>💾 결과 다운로드</li>
                  </ul>
                </div>
              )}

              {!loading && results.length === 0 && selectedImage && (
                <div className="waiting-state">
                  <div className="waiting-icon">👆</div>
                  <h3>이제 재질과 색상을 선택해보세요!</h3>
                  <p>왼쪽 패널에서 원하는 재질을 클릭하거나<br />일괄 변형 생성을 이용해보세요</p>
                </div>
              )}
            </div>
          </div>
        </main>

        <footer className="app-footer">
          <div className="footer-content">
            <p>Powered by Nano Banana (Gemini) AI • Made with ❤️</p>
            {selectedImage && results.length > 0 && (
              <button 
                className="reset-button"
                onClick={handleReset}
                disabled={loading}
              >
                새로 시작
              </button>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;