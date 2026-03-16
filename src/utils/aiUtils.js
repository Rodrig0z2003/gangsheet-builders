// src/utils/aiUtils.js
let removeBackgroundModule = null;
let potraceModule = null;

export const initAI = async () => {
  try {
    // Importación dinámica para evitar problemas de build
    if (!removeBackgroundModule) {
      removeBackgroundModule = await import('@imgly/background-removal');
    }
    if (!potraceModule) {
      potraceModule = await import('potrace');
    }
    return { removeBackgroundModule, potraceModule };
  } catch (error) {
    console.error('Error loading AI modules:', error);
    return null;
  }
};

export const removeBackground = async (imageBlob) => {
  const modules = await initAI();
  if (!modules) throw new Error('AI modules not available');
  
  return await modules.removeBackgroundModule.removeBackground(imageBlob);
};

export const vectorizeImage = async (bitmap, width, height, params) => {
  const modules = await initAI();
  if (!modules) throw new Error('AI modules not available');
  
  return new Promise((resolve, reject) => {
    modules.potraceModule.trace(bitmap, width, height, params, (err, svg) => {
      if (err) reject(err);
      else resolve(svg);
    });
  });
};