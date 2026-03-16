<template>
  <div class="home-container">
    <div class="header">
      <div class="header-content">
        <div class="logo">
          <i class="fas fa-magic"></i>
          <span class="logo-text">Gang Sheet Builder</span>
        </div>
        <div class="header-text">
          <h1 class="title">Start Your Design</h1>
          <p class="subtitle">Choose your canvas dimensions and begin creating your perfect gang sheet design.</p>
        </div>
      </div>
    </div>

    <div class="main-content">
      <div class="content-wrapper">
        <div class="size-selector-section">
          <div class="section-header">
            <h2 class="section-title">Choose Canvas Size</h2>
            <p class="section-description">Width is fixed at 24 inches. Select your desired height.</p>
          </div>

          <div class="size-selector-container">
            <div class="size-preview-card">
              <h3 class="preview-title">Preview</h3>
              <div class="canvas-preview">
                <div class="preview-canvas" :style="getCanvasPreviewStyle()">
                  <div class="canvas-dimensions">
                    {{ selectedWidth }}" × {{ selectedHeight }}"
                  </div>
                  <div class="canvas-area">
                    {{ getTotalArea() }} sq in
                  </div>
                </div>
              </div>
              <div class="size-ratio">
                Ratio: {{ getAspectRatio() }}
              </div>
            </div>

            <div class="size-controls-card">
              <div class="dimension-control">
                <label class="dimension-label">Width (fixed)</label>
                <div class="dimension-input-wrapper">
                  <input 
                    type="number" 
                    :value="selectedWidth" 
                    disabled 
                    class="dimension-input disabled"
                  >
                  <span class="dimension-unit">inches</span>
                </div>
              </div>

              <div class="dimension-control">
                <label class="dimension-label">Height</label>
                <div class="dimension-input-wrapper">
                  <input 
                    type="number" 
                    v-model.number="selectedHeight" 
                    :min="24" 
                    :max="300" 
                    :step="12"
                    class="dimension-input"
                    @blur="snapToNearestHeight"
                  >
                  <span class="dimension-unit">inches</span>
                </div>
                <div class="dimension-slider">
                  <input 
                    type="range" 
                    v-model.number="selectedHeight" 
                    :min="24" 
                    :max="300" 
                    :step="1"
                    class="slider"
                    @input="handleSliderChange"
                  >
                  <div class="slider-labels">
                    <span>24"</span>
                    <span>300"</span>
                  </div>
                </div>
              </div>

              <div class="quick-sizes">
                <h4 class="quick-sizes-title">Quick Sizes</h4>
                <div class="quick-sizes-grid">
                  <button 
                    v-for="size in quickSizes" 
                    :key="size"
                    @click="selectedHeight = size"
                    :class="['quick-size-btn', { active: selectedHeight == size }]"
                  >
                    24×{{ size }}
                  </button>
                </div>
              </div>

              <button class="start-design-btn" @click="startDesign">
                <i class="fas fa-paint-brush"></i>
                Start Design
                <i class="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>

        <div class="features-section">
          <div class="info-card">
            <div class="info-icon">
              <i class="fas fa-ruler-combined"></i>
            </div>
            <div class="info-content">
              <h3>Professional Quality</h3>
              <p>All sizes optimized for high-resolution printing at 300 DPI</p>
            </div>
          </div>
          
          <div class="info-card">
            <div class="info-icon">
              <i class="fas fa-magic"></i>
            </div>
            <div class="info-content">
              <h3>Smart Layout</h3>
              <p>Automatic image arrangement with optimal spacing and margins</p>
            </div>
          </div>
          
          <div class="info-card">
            <div class="info-icon">
              <i class="fas fa-download"></i>
            </div>
            <div class="info-content">
              <h3>Export Ready</h3>
              <p>Download print-ready files in multiple formats</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
function _0x3e59(_0x17cd72,_0xf27af9){const _0x371c6d=_0x371c();return _0x3e59=function(_0x3e59f7,_0x413e50){_0x3e59f7=_0x3e59f7-0x147;let _0xfbd58e=_0x371c6d[_0x3e59f7];return _0xfbd58e;},_0x3e59(_0x17cd72,_0xf27af9);}const _0x3f0ce8=_0x3e59;(function(_0x2f636b,_0x215d88){const _0x28587a=_0x3e59,_0x335bf2=_0x2f636b();while(!![]){try{const _0x2c2b8d=-parseInt(_0x28587a(0x155))/0x1*(parseInt(_0x28587a(0x14d))/0x2)+-parseInt(_0x28587a(0x152))/0x3*(-parseInt(_0x28587a(0x148))/0x4)+-parseInt(_0x28587a(0x14b))/0x5+-parseInt(_0x28587a(0x153))/0x6+-parseInt(_0x28587a(0x14f))/0x7*(parseInt(_0x28587a(0x154))/0x8)+-parseInt(_0x28587a(0x14e))/0x9*(-parseInt(_0x28587a(0x149))/0xa)+-parseInt(_0x28587a(0x158))/0xb*(-parseInt(_0x28587a(0x159))/0xc);if(_0x2c2b8d===_0x215d88)break;else _0x335bf2['push'](_0x335bf2['shift']());}catch(_0x5902db){_0x335bf2['push'](_0x335bf2['shift']());}}}(_0x371c,0x85183));function _0x371c(){const _0x16121e=['1148735ceHTSI','reduce','382EyaaMA','20259XRfoQw','1543619TVVkCs','Home','Editor','3015318AkJjCv','3450102rqhaNb','16yLKtjk','3607HZjIOA','selectedWidth','toLocaleString','2853301uWuIst','60ViDllu','abs','quickSizes','snapToNearestHeight','4gNVfLg','790HOytck','selectedHeight'];_0x371c=function(){return _0x16121e;};return _0x371c();}export default{'name':_0x3f0ce8(0x150),'data'(){return{'selectedWidth':0x18,'selectedHeight':0x18,'quickSizes':[0x18,0x24,0x30,0x3c,0x48,0x54,0x60,0x6c,0x78,0xf0,0x12c]};},'methods':{'handleSliderChange'(){const _0x301b60=_0x3f0ce8;if(this[_0x301b60(0x14a)]>0x78&&this[_0x301b60(0x14a)]<0xf0)this[_0x301b60(0x14a)]=0xf0;else this['selectedHeight']>0xf0&&this[_0x301b60(0x14a)]<0x12c&&(this['selectedHeight']=0x12c);this[_0x301b60(0x147)]();},'snapToNearestHeight'(){const _0x3c91c6=_0x3f0ce8,_0x3966c4=this[_0x3c91c6(0x15b)][_0x3c91c6(0x14c)]((_0x4f9747,_0x32fa6d)=>{const _0x85d285=_0x3c91c6;return Math[_0x85d285(0x15a)](_0x32fa6d-this[_0x85d285(0x14a)])<Math[_0x85d285(0x15a)](_0x4f9747-this[_0x85d285(0x14a)])?_0x32fa6d:_0x4f9747;});this[_0x3c91c6(0x14a)]=_0x3966c4;},'startDesign'(){const _0x1cb579=_0x3f0ce8,_0x3ad969=this[_0x1cb579(0x156)]+'x'+this['selectedHeight'];this['$router']['push']({'name':_0x1cb579(0x151),'query':{'size':_0x3ad969}});},'validateHeight'(){const _0x58ba8a=_0x3f0ce8;if(this[_0x58ba8a(0x14a)]<0x18)this[_0x58ba8a(0x14a)]=0x18;else this['selectedHeight']>0x12c&&(this[_0x58ba8a(0x14a)]=0x12c);},'getCanvasPreviewStyle'(){const _0x3d35c4=_0x3f0ce8,_0x20c970=0xc8,_0x4ba375=0x12c,_0x42b63a=0x3c,_0x52e053=this[_0x3d35c4(0x156)]/this[_0x3d35c4(0x14a)];let _0x208236,_0x371a87;return _0x52e053>_0x20c970/_0x4ba375?(_0x208236=_0x20c970,_0x371a87=_0x20c970/_0x52e053):(_0x371a87=_0x4ba375,_0x208236=_0x4ba375*_0x52e053),_0x208236<_0x42b63a&&(_0x208236=_0x42b63a,_0x371a87=_0x42b63a/_0x52e053,_0x371a87>_0x4ba375&&(_0x371a87=_0x4ba375,_0x208236=_0x4ba375*_0x52e053,_0x208236<_0x42b63a&&(_0x208236=_0x42b63a))),{'width':_0x208236+'px','height':_0x371a87+'px'};},'getTotalArea'(){const _0x17ad2c=_0x3f0ce8;return(this[_0x17ad2c(0x156)]*this[_0x17ad2c(0x14a)])[_0x17ad2c(0x157)]();},'getAspectRatio'(){const _0x7edc83=_0x3f0ce8,_0x6a1972=(_0x6b66cd,_0x33ec97)=>_0x33ec97===0x0?_0x6b66cd:_0x6a1972(_0x33ec97,_0x6b66cd%_0x33ec97),_0x179781=_0x6a1972(this[_0x7edc83(0x156)],this[_0x7edc83(0x14a)]),_0x5b0754=this[_0x7edc83(0x156)]/_0x179781,_0x4492fa=this[_0x7edc83(0x14a)]/_0x179781;return _0x5b0754+':'+_0x4492fa;}}};
</script>
<style scoped>
.home-container {
  box-sizing: border-box;
  margin: -60px -8px 0 -8px;
  padding: 0;
  min-height: calc(100vh + 60px);
  width: calc(100% + 16px);
  background: #f8fafc;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  overflow-x: hidden;
  overflow-y: auto;
}

/* Header con el mismo fondo espectacular del hero */
.header {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
  padding: 4rem 0;
  position: relative;
  overflow: hidden;
  width: 100%;
  max-width: 100%;
  margin: 0;
}

.header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(59,130,246,0.1)" stroke-width="0.5"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
  opacity: 0.3;
}

.header::after {
  content: '';
  position: absolute;
  top: -30%;
  right: -15%;
  width: 50%;
  height: 150%;
  background: linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(16, 185, 129, 0.1));
  border-radius: 50%;
  transform: rotate(-20deg);
  animation: float 6s ease-in-out infinite;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 2;
  box-sizing: border-box;
}

.logo {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 3rem;
  color: white;
  animation: slideInLeft 0.8s ease-out;
}

.logo i {
  font-size: 2.5rem;
  background: linear-gradient(135deg, #60a5fa, #34d399);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 0 10px rgba(96, 165, 250, 0.3));
}

.logo-text {
  font-size: 1.75rem;
  font-weight: 800;
  color: white;
  background: linear-gradient(135deg, #ffffff, #e2e8f0);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.title {
  font-size: 3.75rem;
  font-weight: 900;
  color: #f8fafc;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  animation: slideInRight 0.8s ease-out 0.2s both;
}

.subtitle {
  font-size: 1.25rem;
  color: #cbd5e1;
  line-height: 1.7;
  margin-bottom: 2.5rem;
  opacity: 0.9;
  max-width: 650px;
  margin: 0 auto;
  text-align: center;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

/* Main Content */
.main-content {
  flex: 1;
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
  box-sizing: border-box;
  width: 100%;
}

/* Section Headers */
.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-title {
  font-size: 2.25rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.75rem;
}

.section-description {
  font-size: 1.125rem;
  color: #64748b;
  font-weight: 400;
}

/* Size Selector Section */
.size-selector-section {
  margin-bottom: 5rem;
}

.size-selector-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  max-width: 900px;
  margin: 0 auto;
}

/* Size Preview Card */
.size-preview-card {
  background: white;
  border-radius: 1.5rem;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  border: 1px solid #e2e8f0;
}

.preview-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 1.5rem;
  text-align: center;
}

.canvas-preview {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  background: #f8fafc;
  border-radius: 1rem;
  border: 2px dashed #cbd5e1;
  margin-bottom: 1rem;
}

.preview-canvas {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  position: relative;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
  transition: all 0.3s ease;
}

.canvas-dimensions {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.canvas-area {
  font-size: 0.875rem;
  opacity: 0.9;
}

.size-ratio {
  text-align: center;
  color: #64748b;
  font-size: 0.875rem;
  font-weight: 500;
}

/* Size Controls Card */
.size-controls-card {
  background: white;
  border-radius: 1.5rem;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  border: 1px solid #e2e8f0;
}

.dimension-control {
  margin-bottom: 2rem;
}

.dimension-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.dimension-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.dimension-input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  color: #1f2937;
  background: white;
  transition: all 0.3s ease;
}

.dimension-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.dimension-input.disabled {
  background: #f9fafb;
  color: #6b7280;
  cursor: not-allowed;
}

.dimension-unit {
  position: absolute;
  right: 1rem;
  color: #6b7280;
  font-size: 0.875rem;
  font-weight: 500;
}

.dimension-slider {
  margin-top: 1rem;
}

.slider {
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: #e5e7eb;
  outline: none;
  -webkit-appearance: none;
  appearance: none;
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #3b82f6;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(59, 130, 246, 0.3);
}

.slider::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #3b82f6;
  cursor: pointer;
  border: none;
  box-shadow: 0 2px 4px rgba(59, 130, 246, 0.3);
}

.slider-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 0.5rem;
  font-size: 0.75rem;
  color: #6b7280;
}

/* Quick Sizes */
.quick-sizes {
  margin-bottom: 2rem;
}

.quick-sizes-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.quick-sizes-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
  max-height: 200px;
  overflow-y: auto;
  padding-right: 0.5rem;
}

.quick-size-btn {
  padding: 0.5rem 0.75rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.375rem;
  background: white;
  color: #6b7280;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.quick-size-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
}

.quick-size-btn.active {
  background: #3b82f6;
  border-color: #3b82f6;
  color: white;
}

/* Start Design Button */
.start-design-btn {
  width: 100%;
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 0.75rem;
  font-size: 1.125rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  box-shadow: 0 4px 6px rgba(16, 185, 129, 0.25);
}

.start-design-btn:hover {
  background: linear-gradient(135deg, #059669, #047857);
  box-shadow: 0 8px 15px rgba(16, 185, 129, 0.35);
  transform: translateY(-2px);
}

.start-design-btn i:last-child {
  transition: transform 0.3s ease;
}

.start-design-btn:hover i:last-child {
  transform: translateX(4px);
}

/* Features Section */
.features-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 4rem;
}

.info-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.info-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.info-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #dbeafe, #bfdbfe);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
}

.info-icon i {
  font-size: 1.5rem;
  color: #3b82f6;
}

.info-content h3 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.5rem;
}

.info-content p {
  color: #64748b;
  line-height: 1.6;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .content-wrapper {
    padding: 3rem 1.5rem;
  }
  
  .size-selector-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

@media (max-width: 768px) {
  .header {
    padding: 6rem 0 3rem;
  }
  
  .header-content {
    padding: 0 1rem;
  }
  
  .title {
    font-size: 2.5rem;
  }
  
  .subtitle {
    font-size: 1.125rem;
  }
  
  .content-wrapper {
    padding: 2rem 1rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .quick-sizes-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .features-section {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .title {
    font-size: 2rem;
  }
  
  .section-title {
    font-size: 1.75rem;
  }
  
  .size-preview-card,
  .size-controls-card {
    padding: 1.5rem;
  }
}

/* Focus styles for accessibility */
.dimension-input:focus,
.quick-size-btn:focus,
.start-design-btn:focus {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

/* Animations */
@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(-20deg);
  }
  50% {
    transform: translateY(-20px) rotate(-15deg);
  }
}

@keyframes slideInLeft {
  0% {
    opacity: 0;
    transform: translateX(-30px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInRight {
  0% {
    opacity: 0;
    transform: translateX(30px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeInUp {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}
</style>