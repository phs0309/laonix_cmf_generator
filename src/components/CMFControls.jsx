import React, { useState } from 'react';
import { SketchPicker } from 'react-color';
import './CMFControls.css';

const CMFControls = ({ onMaterialChange, onColorChange, onGenerateVariations, loading }) => {
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [selectedColor, setSelectedColor] = useState('#3B82F6');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [activeTab, setActiveTab] = useState('individual');

  const materials = [
    { id: '금속', name: '금속', icon: '✨', description: '광택이 나는 메탈릭 재질' },
    { id: '나무', name: '나무', icon: '🌳', description: '자연스러운 목재 질감' },
    { id: '플라스틱', name: '플라스틱', icon: '🔷', description: '매끄러운 플라스틱 재질' },
    { id: '가죽', name: '가죽', icon: '🎒', description: '부드러운 가죽 질감' },
    { id: '유리', name: '유리', icon: '💎', description: '투명한 유리 재질' },
    { id: '세라믹', name: '세라믹', icon: '🏺', description: '광택 나는 도자기' },
    { id: '섬유', name: '섬유', icon: '🧵', description: '직물 패브릭 재질' },
    { id: '고무', name: '고무', icon: '⚫', description: '매트한 고무 재질' }
  ];

  const presetColors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', 
    '#FECA57', '#FF9FF3', '#54A0FF', '#5F27CD',
    '#C8D6E5', '#FF3838', '#2ED573', '#1B1464'
  ];

  const handleMaterialSelect = (material) => {
    setSelectedMaterial(material);
    onMaterialChange(material, selectedColor);
  };

  const handleColorChange = (color) => {
    setSelectedColor(color.hex);
    if (selectedMaterial) {
      onColorChange(color.hex, selectedMaterial);
    }
  };

  const handlePresetColorSelect = (color) => {
    setSelectedColor(color);
    if (selectedMaterial) {
      onColorChange(color, selectedMaterial);
    }
  };

  const handleGenerateAllVariations = () => {
    const selectedMaterials = materials.slice(0, 4).map(m => m.id); // 처음 4개 재질
    const selectedColors = presetColors.slice(0, 3); // 처음 3개 색상
    onGenerateVariations(selectedMaterials, selectedColors);
  };

  return (
    <div className="cmf-controls">
      <div className="controls-header">
        <h2>🎨 CMF 디자인 툴</h2>
        <p>재질과 색상을 선택하여 제품을 실시간으로 변경해보세요</p>
      </div>

      <div className="controls-tabs">
        <button 
          className={`tab ${activeTab === 'individual' ? 'active' : ''}`}
          onClick={() => setActiveTab('individual')}
        >
          개별 편집
        </button>
        <button 
          className={`tab ${activeTab === 'batch' ? 'active' : ''}`}
          onClick={() => setActiveTab('batch')}
        >
          일괄 변형
        </button>
      </div>

      {activeTab === 'individual' && (
        <div className="individual-controls">
          <div className="material-section">
            <h3>재질 선택</h3>
            <div className="material-grid">
              {materials.map((material) => (
                <button
                  key={material.id}
                  className={`material-card ${selectedMaterial === material.id ? 'selected' : ''}`}
                  onClick={() => handleMaterialSelect(material.id)}
                  disabled={loading}
                >
                  <span className="material-icon">{material.icon}</span>
                  <span className="material-name">{material.name}</span>
                  <span className="material-description">{material.description}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="color-section">
            <h3>색상 선택</h3>
            <div className="color-controls">
              <div className="preset-colors">
                {presetColors.map((color, index) => (
                  <button
                    key={index}
                    className={`color-preset ${selectedColor === color ? 'selected' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => handlePresetColorSelect(color)}
                    disabled={loading}
                  />
                ))}
              </div>
              
              <div className="custom-color">
                <button
                  className="color-picker-trigger"
                  onClick={() => setShowColorPicker(!showColorPicker)}
                  disabled={loading}
                >
                  <span 
                    className="current-color" 
                    style={{ backgroundColor: selectedColor }}
                  />
                  커스텀 색상
                </button>
                
                {showColorPicker && (
                  <div className="color-picker-popup">
                    <div 
                      className="color-picker-overlay" 
                      onClick={() => setShowColorPicker(false)}
                    />
                    <SketchPicker 
                      color={selectedColor}
                      onChange={handleColorChange}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'batch' && (
        <div className="batch-controls">
          <div className="batch-info">
            <h3>일괄 변형 생성</h3>
            <p>다양한 재질과 색상 조합으로 여러 버전을 한 번에 생성합니다</p>
          </div>
          
          <div className="batch-preview">
            <div className="preview-materials">
              <h4>포함될 재질</h4>
              <div className="preview-items">
                {materials.slice(0, 4).map(material => (
                  <span key={material.id} className="preview-item">
                    {material.icon} {material.name}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="preview-colors">
              <h4>포함될 색상</h4>
              <div className="preview-colors-list">
                {presetColors.slice(0, 3).map((color, index) => (
                  <span 
                    key={index} 
                    className="preview-color"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>

          <button 
            className="generate-batch-button"
            onClick={handleGenerateAllVariations}
            disabled={loading}
          >
            {loading ? '생성 중...' : '12개 변형 일괄 생성'}
          </button>
        </div>
      )}

      {selectedMaterial && activeTab === 'individual' && (
        <div className="current-selection">
          <div className="selection-info">
            <span className="selection-material">
              {materials.find(m => m.id === selectedMaterial)?.icon} {selectedMaterial}
            </span>
            <span className="selection-color">
              <span 
                className="color-dot" 
                style={{ backgroundColor: selectedColor }}
              />
              {selectedColor.toUpperCase()}
            </span>
          </div>
          {!loading && (
            <p className="selection-hint">
              선택된 재질과 색상으로 이미지가 변경됩니다
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default CMFControls;