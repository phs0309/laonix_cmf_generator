import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error('VITE_GEMINI_API_KEY is not set in environment variables');
}

const genAI = new GoogleGenerativeAI(API_KEY);

// Nano Banana (Gemini 2.5 Flash Image) 모델 - 실제 이미지 생성
export const nanoBananaModel = genAI.getGenerativeModel({ 
  model: "gemini-2.5-flash-image-preview",
  generationConfig: {
    temperature: 0.8,
    topK: 40,
    topP: 0.95,
  },
});

// 이미지 편집을 위한 Nano Banana API 함수 - 실제 이미지 생성
export const editImageWithNanoBanana = async (imageFile, editPrompt) => {
  try {
    const imageBase64 = await fileToBase64(imageFile);
    
    const result = await nanoBananaModel.generateContent([
      {
        inlineData: {
          mimeType: imageFile.type,
          data: imageBase64
        }
      },
      editPrompt
    ]);

    const response = await result.response;
    
    // 이미지 데이터 추출
    let generatedImageData = null;
    let description = '';
    
    if (response.candidates && response.candidates[0]) {
      const candidate = response.candidates[0];
      
      if (candidate.content && candidate.content.parts) {
        for (const part of candidate.content.parts) {
          // 생성된 이미지 데이터 찾기
          if (part.inlineData && part.inlineData.data) {
            generatedImageData = `data:image/png;base64,${part.inlineData.data}`;
          }
          // 텍스트 설명 찾기
          if (part.text) {
            description += part.text;
          }
        }
      }
    }
    
    return {
      success: true,
      imageUrl: generatedImageData,
      description: description || '이미지가 성공적으로 변경되었습니다.',
      timestamp: new Date().toISOString()
    };

  } catch (error) {
    console.error('Nano Banana API 오류:', error);
    throw new Error('이미지 편집 중 오류가 발생했습니다: ' + error.message);
  }
};

// CMF 재질 변경 함수
export const changeMaterial = async (imageFile, material, color = null) => {
  const materialPrompt = createMaterialChangePrompt(material, color);
  return await editImageWithNanoBanana(imageFile, materialPrompt);
};

// CMF 색상 변경 함수
export const changeColor = async (imageFile, color, preserveTexture = true) => {
  const colorPrompt = createColorChangePrompt(color, preserveTexture);
  return await editImageWithNanoBanana(imageFile, colorPrompt);
};

// 재질 변경 프롬프트 생성 - 이미지 생성에 최적화
const createMaterialChangePrompt = (material, color) => {
  let prompt = `Transform this product to be made of ${material} material. `;
  
  // 재질별 특성 추가 (영어로 더 정확한 결과)
  const materialProperties = {
    '금속': 'shiny metallic surface with reflective properties, cold industrial feel, premium finish',
    '나무': 'natural wood texture with visible grain patterns, warm organic feel',
    '플라스틱': 'smooth uniform plastic surface, clean modern appearance',
    '가죽': 'soft luxurious leather texture with natural patterns and creases',
    '유리': 'transparent or translucent glass material with clean reflective surface',
    '세라믹': 'smooth glazed ceramic surface with subtle shine',
    '섬유': 'textile fabric material with visible weave patterns and soft texture',
    '고무': 'matte rubber material with soft flexible appearance'
  };

  if (materialProperties[material]) {
    prompt += `Apply ${materialProperties[material]}. `;
  }

  if (color) {
    prompt += `Change the color to ${color}. `;
  }

  prompt += 'Keep the original shape, structure, and proportions exactly the same. Only change the material and surface properties. Make it photorealistic and natural looking. High quality product photography style.';

  return prompt;
};

// 색상 변경 프롬프트 생성 - 이미지 생성에 최적화
const createColorChangePrompt = (color, preserveTexture) => {
  let prompt = `Change the color of this product to ${color}. `;
  
  if (preserveTexture) {
    prompt += 'Preserve the existing material texture and surface properties while only changing the color. ';
  }
  
  prompt += 'Keep the original shape, structure, and all details exactly the same. Maintain natural lighting and shadows. Make it photorealistic and natural looking. High quality product photography style.';

  return prompt;
};

// 다중 변형 생성 (재질 + 색상 조합)
export const generateCMFVariations = async (imageFile, materials, colors) => {
  const variations = [];
  
  for (const material of materials) {
    for (const color of colors) {
      try {
        const result = await changeMaterial(imageFile, material, color);
        variations.push({
          material,
          color,
          result,
          id: `${material}-${color}-${Date.now()}`
        });
      } catch (error) {
        console.error(`변형 생성 실패 (${material}, ${color}):`, error);
        variations.push({
          material,
          color,
          error: error.message,
          id: `${material}-${color}-${Date.now()}`
        });
      }
    }
  }
  
  return variations;
};

// 파일을 Base64로 변환
const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const base64 = reader.result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
};