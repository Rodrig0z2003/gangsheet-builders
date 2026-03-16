<template>
  <div class="editor-container">
    <!-- HEADER CORREGIDO PARA MÓVIL -->
    <div class="editor-header">
      <div class="header-content">
        <button class="back-btn" @click="goToDesign">
          <i class="fas fa-arrow-left"></i>
          <span class="back-text">Back</span>
        </button>
        
        <div class="header-brand">
          <div class="brand-logo">
            <i class="fas fa-magic"></i>
          </div>
          <div class="brand-info">
            <h1 class="brand-title">Gang Sheet Builder</h1>
            <span class="brand-subtitle">Professional Design Tool</span>
          </div>
        </div>
        
        <div class="header-spacer"></div>
      </div>
    </div>

    <div class="editor-main">
      <!-- SIDEBAR MOBILE TOGGLE -->
      <button class="mobile-sidebar-toggle left" @click="toggleLeftSidebar" v-show="isMobile">
        <i class="fas fa-bars"></i>
      </button>
      <button class="mobile-sidebar-toggle right" @click="toggleRightSidebar" v-show="isMobile">
        <i class="fas fa-cog"></i>
      </button>

      <!-- SIDEBAR LEFT REORGANIZADO Y COMPACTO -->
      <div class="sidebar-left" :class="{ 'mobile-open': leftSidebarOpen && isMobile }">
        
        <!-- 1. UPLOAD SECTION -->
        <div class="upload-section">
          <div class="section-header">
            <i class="fas fa-cloud-upload-alt"></i>
            <span>Upload Images</span>
          </div>
          <div class="upload-area" @drop="handleFileDrop" @dragover.prevent @click="triggerFileInput">
            <i class="fas fa-folder-open upload-icon"></i>
            <p class="upload-text">Drag & drop files here, or</p>
            <button class="upload-btn"><i class="fas fa-upload"></i> Browse Files</button>
            <p class="upload-hint">PNG, SVG, JPG, PDF • Min: 300×300px</p>
          </div>
          <input type="file" ref="fileInput" @change="handleFileSelect" multiple accept="image/*" style="display: none;">
        </div>
        <div class="tools-section">
          <div class="section-header">
            <i class="fas fa-tools"></i>
            <span>Tools</span>
          </div>
          
          <!-- Tools Grid Compacta -->
          <div class="tools-grid">
            <!-- Fila 1: Acciones básicas -->
            <div class="tool-row">
              <button class="tool-btn" @click="undo" :class="{ disabled: !canUndo }" title="Undo">
                <i class="fas fa-undo-alt"></i>
                <span>Undo</span>
              </button>
              <button class="tool-btn" @click="redo" :class="{ disabled: !canRedo }" title="Redo">
                <i class="fas fa-redo-alt"></i>
                <span>Redo</span>
              </button>
              <button class="tool-btn" @click="togglePanMode" :class="{ active: panMode }" title="Hand Tool">
                <i class="fas fa-hand-paper"></i>
                <span>Hand</span>
              </button>
            </div>

            <!-- Fila 2: AI Tools -->
            <div class="tool-row ai-row">
              
              <button 
                class="tool-btn ai-btn" 
                @click="showBackgroundRemoverOptions" 
                :class="{ disabled: !selectedObject || isProcessingBg }" 
                title="Advanced Background Removal"
              >
                <i class="fas fa-magic"></i>
                <span>Advanced BG</span>
              </button>
              <button 
                class="tool-btn ai-btn" 
                @click="removeBackground" 
                :class="{ disabled: !selectedObject || isProcessingBg }" 
                title="Remove Background (API)"
              >
                <i class="fas fa-cut"></i>
                <span>Remove BG</span>
              </button>
            <button class="tool-btn ai-btn" @click="showHalftoneOptions" :class="{ disabled: !selectedObject }" title="Halftone Effect">
                <i class="fas fa-th"></i>
                <span>Halftone</span>
              </button>
            </div>
            

            <!-- Fila 3: More AI Tools -->
            <div class="tool-row ai-row">
            <button class="tool-btn ai-btn" @click="applyAutoTrim" :class="{ disabled: !selectedObject || isProcessingTrim }" title="Auto-Trim Transparency">
              <i class="fas fa-crop-alt" :class="{ 'fa-spin': isProcessingTrim }"></i>
              <span>{{ isProcessingTrim ? 'Trimming...' : 'Auto-Trim' }}</span>
            </button>
            <button class="tool-btn ai-btn" @click="showUpscaleOptions" :class="{ disabled: !selectedObject }" title="Upscale">
              <i class="fas fa-expand-alt"></i>
              <span>Upscale</span>
            </button>
            <button class="tool-btn ai-btn" @click="autoAlignImages" :class="{ disabled: imagesToDraw.length < 2 }" title="Auto Align">
              <i class="fas fa-align-center"></i>
              <span>Align</span>
            </button>
          </div> <div class="tool-row">
            <button class="tool-btn transform-btn" @click="showResizeOptions" :class="{ disabled: !selectedObject }" title="Resize Image">
              <i class="fas fa-ruler-combined"></i>
              <span>Resize</span>
            </button>
            <div class="tool-placeholder"></div>
            <div class="tool-placeholder"></div>
          </div>
          <div class="tool-row">
            <button class="tool-btn view-btn" @click="toggleBackgroundMenu" title="Background">
              <i class="fas fa-fill-drip"></i>
              <span>Background</span>
              <i class="fas fa-chevron-down expand-icon" :class="{ 'rotated': showBackgroundMenu }"></i>
            </button>
            <button class="tool-btn view-btn" @click="toggleSafeZone" :class="{ active: showSafeZone }" title="Safe Zone">
              <i class="fas fa-border-style"></i>
              <span>Safe Zone</span>
            </button>
          </div>

            <!-- Fila 4: View Options -->
            
            <!-- Background Menu Visual (cuando está abierto) -->
            <div v-if="showBackgroundMenu" class="background-menu">
              <div class="bg-options">
                <div class="bg-option" @click="setBackground('transparent')" :class="{ active: backgroundType === 'transparent' }">
                  <div class="bg-preview transparent-pattern"></div>
                  <span>None</span>
                </div>
                <div class="bg-option" @click="setBackground('white')" :class="{ active: backgroundType === 'white' }">
                  <div class="bg-preview white"></div>
                  <span>White</span>
                </div>
                <div class="bg-option" @click="setBackground('gray')" :class="{ active: backgroundType === 'gray' }">
                  <div class="bg-preview gray"></div>
                  <span>Gray</span>
                </div>
                <div class="bg-option" @click="setBackground('red')" :class="{ active: backgroundType === 'red' }">
                  <div class="bg-preview red"></div>
                  <span>Red</span>
                </div>
                <div class="bg-option" @click="setBackground('green')" :class="{ active: backgroundType === 'green' }">
                  <div class="bg-preview green"></div>
                  <span>Green</span>
                </div>
                <div class="bg-option" @click="setBackground('blue')" :class="{ active: backgroundType === 'blue' }">
                  <div class="bg-preview blue"></div>
                  <span>Blue</span>
                </div>
              </div>
            </div>

            <!-- Fila 5: Object Tools -->
            <div class="tool-row">
              <button class="tool-btn obj-btn" @click="duplicateSelectedObject" :class="{ disabled: !selectedObject }" title="Duplicate">
                <i class="fas fa-copy"></i>
                <span>Duplicate</span>
              </button>
              <button class="tool-btn obj-btn" @click="showGridDuplicateOptions" :class="{ disabled: !selectedObject }" title="Grid">
                <i class="fas fa-th"></i>
                <span>Grid</span>
              </button>
              <button class="tool-btn obj-btn danger" @click="deleteSelectedObject" :class="{ disabled: !selectedObject }" title="Delete">
                <i class="fas fa-trash-alt"></i>
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="canvas-area">
        <div class="canvas-container" ref="canvasContainer">
          <!-- REGLAS CORREGIDAS CON CANVAS -->
          <div class="ruler-horizontal">
            <canvas ref="horizontalRuler" class="ruler-canvas" :width="rulerWidth" height="30"></canvas>
          </div>
          <div class="ruler-vertical">
            <canvas ref="verticalRuler" class="ruler-canvas" width="30" :height="rulerHeight"></canvas>
          </div>
          
          <div class="canvas-scroll-area" ref="scrollArea" @scroll="updateRulers">
            <div class="canvas-content" :style="canvasContentStyle">
              <canvas
                ref="mainCanvas"
                :width="canvasWidth"
                :height="canvasHeight"
                class="main-canvas"
                @mousedown="startDrag"
                @mousemove="throttledDrag"
                @mouseup="endDrag"
                @contextmenu.prevent="showContextMenu"
                @touchstart="startTouch"
                @touchmove="moveTouch"
                @touchend="endTouch"
                @wheel="handleWheel"
              ></canvas>
              <div class="grid-overlay" v-if="showGrid"></div>
              <div class="selection-message" v-if="!selectedObject && imagesToDraw.length === 0">
                Select an object to edit or upload images to get started.
              </div>
            </div>
          </div>
          <div class="zoom-controls">
            <button class="zoom-btn" @click="zoomOut"><i class="fas fa-minus"></i></button>
            <span class="zoom-level">{{ Math.round(zoomLevel * 100) }}%</span>
            <button class="zoom-btn" @click="zoomIn"><i class="fas fa-plus"></i></button>
            <button class="zoom-fit-btn" @click="fitToScreen"><i class="fas fa-expand-arrows-alt"></i> <span class="fit-text">Fit</span></button>
          </div>
        </div>
      </div>

      <!-- SIDEBAR DERECHO RESPONSIVE -->
  <div class="sidebar-right" :class="{ 'mobile-open': rightSidebarOpen && isMobile }">
        <div class="sidebar-header">
          <div class="header-info">
            <h3>Active Gang Sheets</h3>
            <span class="sheet-count">(1) Sheet</span>
          </div>
          <button v-if="isMobile" class="mobile-close-btn" @click="toggleRightSidebar">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="sidebar-content"> 
        
          <div class="current-sheet">
            <div class="sheet-preview">
              <div class="preview-canvas">
                <i class="fas fa-image preview-icon"></i>
              </div>
              <div class="sheet-info">
                <div class="sheet-title">
                  <span class="sheet-name">{{ selectedSize }}</span>
                </div>
                <div class="sheet-details">
                  <span class="sheet-subtitle">New Gang Sheet</span>
                  <span class="image-count">{{ uploadedImages.length }} {{ uploadedImages.length === 1 ? 'Image' : 'Images' }}</span>
                </div>
              </div>
            </div>
            
            <div class="canvas-controls">
              <div class="control-group">
                <label class="control-label">
                  <i class="fas fa-expand-arrows-alt"></i>
                  Canvas Size
                </label>
                <div class="size-selector-wrapper">
                  <select v-model="selectedSize" class="canvas-size-select">
                    <option value="24x24">24" × 24"</option>
                    <option value="24x36">24" × 36"</option>
                    <option value="24x48">24" × 48"</option>
                    <option value="24x60">24" × 60"</option>
                    <option value="24x72">24" × 72"</option>
                    <option value="24x84">24" × 84"</option>
                    <option value="24x96">24" × 96"</option>
                    <option value="24x108">24" × 108"</option>
                    <option value="24x120">24" × 120"</option>
                    <option value="24x240">24" × 240"</option>
                    <option value="24x300">24" × 300"</option>
                  </select>
                  <i class="fas fa-chevron-down select-arrow"></i>
                </div>
              </div>
            </div>
          </div>

          <div class="quality-section">
            <div class="section-header">
              <i class="fas fa-info-circle"></i>
              <span>Image Quality Guide</span>
            </div>
            <div class="quality-grid">
              <div class="quality-item">
                <div class="quality-indicator optimal"></div>
                <div class="quality-info">
                  <span class="quality-label">Optimal Resolution</span>
                  <span class="quality-value">≥ 300 dpi</span>
                </div>
                <i class="fas fa-check-circle quality-status"></i>
              </div>
              <div class="quality-item">
                <div class="quality-indicator good"></div>
                <div class="quality-info">
                  <span class="quality-label">Good Resolution</span>
                  <span class="quality-value">≥ 150 dpi</span>
                </div>
                <i class="fas fa-thumbs-up quality-status"></i>
              </div>
              <div class="quality-item">
                <div class="quality-indicator bad"></div>
                <div class="quality-info">
                  <span class="quality-label">Bad Resolution</span>
                  <span class="quality-value">≥ 72 dpi</span>
                </div>
                <i class="fas fa-exclamation-triangle quality-status"></i>
              </div>
              <div class="quality-item">
                <div class="quality-indicator terrible"></div>
                <div class="quality-info">
                  <span class="quality-label">Terrible Resolution</span>
                  <span class="quality-value">≥ 50 dpi</span>
                </div>
                <i class="fas fa-times-circle quality-status"></i>
              </div>
              <div class="quality-item">
                <div class="quality-indicator minimum"></div>
                <div class="quality-info">
                  <span class="quality-label">Minimum Resolution</span>
                  <span class="quality-value">&lt; 50 dpi</span>
                </div>
                <i class="fas fa-ban quality-status"></i>
              </div>
            </div>
          </div>

          <div class="action-section">
            <h4 class="section-title">Actions</h4>
            <div class="action-buttons">
              <button class="action-btn primary" @click="showExportModal = true">
                <i class="fas fa-download"></i>
                <span>Save Design</span>
              </button>
              <button class="action-btn secondary" @click="addNewCanvas">
                <i class="fas fa-plus"></i>
                <span>New Canvas</span>
              </button>
            </div>
          </div>

        </div>

        <div class="footer-section">
          <div class="footer-content">
            <span class="powered-text">Powered by</span>
            <span class="brand-name">Gang Builder</span>
          </div>
        </div>
      </div>

    </div>
    
    <!-- MODAL DE EXPORT SIMPLIFICADO -->
    <div v-if="showExportModal" class="modal-overlay" @click="closeExportModal">
      <div class="export-modal" @click.stop>
        <div class="export-header">
          <div class="export-icon">
            <i class="fas fa-download"></i>
          </div>
          <h3>Export Gang Sheet</h3>
          <button class="modal-close-btn" @click="closeExportModal">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="export-content">
          <p class="export-description">
            Choose your preferred format to download your gang sheet design.
          </p>
          
          <div class="export-options">
            <div class="export-option" @click="exportAs('png')">
              <div class="option-icon png">
                <i class="fas fa-image"></i>
              </div>
              <div class="option-info">
                <h4>PNG Image</h4>
                <p>High quality image format, perfect for printing</p>
                <span class="option-badge">Recommended</span>
              </div>
              <i class="fas fa-chevron-right option-arrow"></i>
            </div>
            
            <div class="export-option" @click="exportAsPDF">
              <div class="option-icon pdf">
                <i class="fas fa-file-pdf"></i>
              </div>
              <div class="option-info">
                <h4>PDF Document</h4>
                <p>Vector format, ideal for professional printing</p>
                <span class="option-badge pro">Print Ready</span>
              </div>
              <i class="fas fa-chevron-right option-arrow"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Modal de información de DPI (para todas las imágenes) -->
    <!-- Modal de información de DPI (para todas las imágenes) -->
    <div v-if="showDpiWarning" class="modal-overlay" @click="closeDpiWarning">
      <div class="dpi-warning-modal" @click.stop>
        <div class="modal-header" :class="getModalHeaderClass()">
          <div class="warning-icon" :class="getIconClass()">
            <i :class="getIconType()"></i>
          </div>
          <h3>{{ getModalTitle() }}</h3>
          <button class="modal-close-btn" @click="closeDpiWarning">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="modal-content">
          <p class="warning-text">
            {{ getModalDescription() }}
          </p>
          
          <div class="dpi-info">
            <span class="current-dpi">Current DPI: <strong>{{ currentImageDpi }}</strong></span>
            <div class="dpi-status" :class="getDpiStatusClass()">
              {{ getDpiStatusText() }}
            </div>
          </div>
          
          <div class="resolution-recommendations">
            <h4>Quality Guidelines:</h4>
            <div class="quality-item optimal" :class="{ active: currentImageDpi >= 300 }">
              <div class="quality-dot"></div>
              <span>Optimal: ≥300 DPI - Perfect for professional printing</span>
            </div>
            <div class="quality-item good" :class="{ active: currentImageDpi >= 150 && currentImageDpi < 300 }">
              <div class="quality-dot"></div>
              <span>Good: ≥150 DPI - Good for most printing uses</span>
            </div>
            <div class="quality-item bad" :class="{ active: currentImageDpi >= 72 && currentImageDpi < 150 }">
              <div class="quality-dot"></div>
              <span>Bad: ≥72 DPI - May show quality issues</span>
            </div>
            <div class="quality-item terrible" :class="{ active: currentImageDpi >= 50 && currentImageDpi < 72 }">
              <div class="quality-dot"></div>
              <span>Terrible: ≥50 DPI - Poor quality, not recommended</span>
            </div>
            <div class="quality-item minimum" :class="{ active: currentImageDpi < 50 }">
              <div class="quality-dot"></div>
              <span>Minimum: &lt;50 DPI - Extremely poor, avoid if possible</span>
            </div>
          </div>
        </div>
        
        <div class="modal-footer">
          <button class="btn-cancel" @click="closeDpiWarning">
            Cancel
          </button>
          <button class="btn-continue" @click="continueWithImage">
            {{ getContinueButtonText() }}
          </button>
        </div>
      </div>
    </div>  
    
    <!-- NUEVO: Modal de progreso para AI operations -->
    <div v-if="showProgressModal" class="modal-overlay">
      <div class="progress-modal" @click.stop>
        <div class="progress-header">
          <div class="progress-icon">
            <i class="fas fa-robot"></i>
          </div>
          <h3>{{ progressTitle }}</h3>
        </div>
        
        <div class="progress-content">
          <p class="progress-text">{{ progressMessage }}</p>
          
          <div class="progress-bar-container">
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
            </div>
            <span class="progress-percentage">{{ progressPercent }}%</span>
          </div>
          
          <div class="progress-steps">
            <div class="step" :class="{ active: progressStep >= 1 }">
              <i class="fas fa-circle"></i>
              <span>Loading AI Model</span>
            </div>
            <div class="step" :class="{ active: progressStep >= 2 }">
              <i class="fas fa-circle"></i>
              <span>Processing Image</span>
            </div>
            <div class="step" :class="{ active: progressStep >= 3 }">
              <i class="fas fa-circle"></i>
              <span>Applying Changes</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ========================================== -->
    <!-- NUEVOS PANELES DE CONFIGURACIÓN -->
    <!-- ========================================== -->
    <div v-if="showResizePanel" class="feature-panel resize-panel">
      <div class="panel-header">
        <div class="panel-title">
          <i class="fas fa-ruler-combined panel-icon"></i> <h3>Resize Image</h3>
        </div>
        <button class="panel-close-btn" @click="hideResizePanel">
          <i class="fas fa-times"></i>
        </button>
      </div>

      <div class="panel-content">
        <div class="panel-description">
          Adjust the dimensions of the selected image in inches. Click the lock icon to fix a dimension.
        </div>

        <div class="control-group dimension-group">
          <label class="control-label" for="resizeWidth">
            <i class="fas fa-arrows-alt-h"></i>
            Width (inches)
          </label>
          <div class="input-with-lock">
             <input
               id="resizeWidth"
               type="number"
               v-model.number="resizeSettings.widthInches"
               min="0.01"
               step="0.01"
               class="dimension-input"
               placeholder="Width"
               :disabled="resizeSettings.widthLocked" >
             <button
               class="lock-btn-inline"
               :class="{ locked: resizeSettings.widthLocked }"
               @click="toggleWidthLock" title="Lock/Unlock Width"
             >
               <i :class="resizeSettings.widthLocked ? 'fas fa-lock' : 'fas fa-lock-open'"></i>
             </button>
          </div>
        </div>

        <div class="control-group dimension-group">
          <label class="control-label" for="resizeHeight">
            <i class="fas fa-arrows-alt-v"></i>
            Height (inches)
          </label>
           <div class="input-with-lock">
             <input
               id="resizeHeight"
               type="number"
               v-model.number="resizeSettings.heightInches"
               min="0.01"
               step="0.01"
               class="dimension-input"
               placeholder="Height"
               :disabled="resizeSettings.heightLocked" >
             <button
               class="lock-btn-inline"
               :class="{ locked: resizeSettings.heightLocked }"
               @click="toggleHeightLock" title="Lock/Unlock Height"
             >
               <i :class="resizeSettings.heightLocked ? 'fas fa-lock' : 'fas fa-lock-open'"></i>
             </button>
           </div>
        </div>

        <div class="resize-info" v-if="selectedObject">
           <p>Current DPI at this size:
             <strong>{{ resizeSettings.widthInches > 0 ? Math.round(selectedObject.originalWidth / resizeSettings.widthInches) : 'N/A' }}</strong>
           </p>
           <p>Original Dimensions:
             <strong>{{ selectedObject.originalWidth }} x {{ selectedObject.originalHeight }}px</strong>
           </p>
         </div>
      </div>

      <div class="panel-footer">
        <button class="btn-cancel" @click="hideResizePanel">Cancel</button>
        <button class="btn-apply" @click="applyResize">
          <i class="fas fa-check"></i>
          Apply Resize
        </button>
      </div>
    </div>
    <!-- PANEL HALFTONE -->
    <div v-if="showHalftonePanel" class="feature-panel halftone-panel">
      <div class="panel-header">
        <div class="panel-title">
          <i class="fas fa-th panel-icon"></i>
          <h3>Halftone Effect</h3>
        </div>
        <button class="panel-close-btn" @click="hideHalftonePanel">
          <i class="fas fa-times"></i>
        </button>
      </div>

      <div class="panel-content">
        <div class="panel-description">
          Transform your image into a vintage halftone pattern with customizable dots, lines, or circles.
        </div>

        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-circle"></i>
            Pattern Type
          </label>
          <div class="pattern-selector">
            <label class="pattern-option" :class="{ active: halftoneSettings.pattern === 'dots' }">
              <input type="radio" v-model="halftoneSettings.pattern" value="dots" name="halftone-pattern">
              <div class="pattern-preview dots-preview"></div>
              <span>Dots</span>
            </label>
          </div>
        </div>

        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-expand-alt"></i>
            Diameter: {{ halftoneSettings.diameter }}px
          </label>
          <div class="slider-container">
            <input 
              type="range" 
              v-model.number="halftoneSettings.diameter" 
              min="2" 
              max="15" 
              step="1"
              class="control-slider"
            >
            <div class="slider-values">
              <span>2px</span>
              <span>15px</span>
            </div>
          </div>
        </div>

        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-arrows-alt-h"></i>
            Distance: {{ halftoneSettings.distance }}px
          </label>
          <div class="slider-container">
            <input 
              type="range" 
              v-model.number="halftoneSettings.distance" 
              min="0" 
              max="10" 
              step="0.5"
              class="control-slider"
            >
            <div class="slider-values">
              <span>0px</span>
              <span>10px</span>
            </div>
          </div>
        </div>

        <div class="control-group" v-if="halftoneSettings.pattern === 'lines'">
          <label class="control-label">
            <i class="fas fa-redo"></i>
            Angle: {{ halftoneSettings.angle }}°
          </label>
          <div class="slider-container">
            <input 
              type="range" 
              v-model.number="halftoneSettings.angle" 
              min="0" 
              max="180" 
              step="15"
              class="control-slider"
            >
            <div class="slider-values">
              <span>0°</span>
              <span>180°</span>
            </div>
          </div>
        </div>

        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-adjust"></i>
            Intensity: {{ halftoneSettings.intensity }}%
          </label>
          <div class="slider-container">
            <input 
              type="range" 
              v-model.number="halftoneSettings.intensity" 
              min="10" 
              max="100" 
              step="5"
              class="control-slider"
            >
            <div class="slider-values">
              <span>10%</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        <!-- NUEVO: Control para preservar colores -->
        <div class="control-group">
          <label class="checkbox-label">
            <input 
              type="checkbox" 
              v-model="halftoneSettings.preserveColors"
              class="control-checkbox"
            >
            <span class="checkbox-custom"></span>
            <span class="checkbox-text">
              <i class="fas fa-palette"></i>
              Preserve original colors
            </span>
          </label>
        </div>
      </div>

      <div class="panel-footer">
        <button class="btn-cancel" @click="hideHalftonePanel">Cancel</button>
        <button class="btn-apply" @click="applyHalftone" :disabled="isProcessingHalftone">
          <i class="fas fa-magic"></i>
          {{ isProcessingHalftone ? 'Applying...' : 'Apply Halftone' }}
        </button>
      </div>
    </div>

    <!-- PANEL BACKGROUND REMOVER AVANZADO -->
    <div v-if="showBackgroundRemoverPanel" class="feature-panel bg-remover-panel">
      <div class="panel-header">
        <div class="panel-title">
          <i class="fas fa-magic panel-icon"></i>
          <h3>Advanced Background Removal</h3>
        </div>
        <button class="panel-close-btn" @click="hideBackgroundRemoverPanel">
          <i class="fas fa-times"></i>
        </button>
      </div>

      <div class="panel-content">
        <div class="panel-description">
          Remove backgrounds with advanced controls for precision and quality.
        </div>

        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-crosshairs"></i>
            Tolerance: {{ backgroundRemoverSettings.tolerance }}%
          </label>
          <div class="slider-container">
            <input 
              type="range" 
              v-model.number="backgroundRemoverSettings.tolerance" 
              min="0" 
              max="100" 
              step="1"
              class="control-slider"
            >
            <div class="slider-values">
              <span>Strict</span>
              <span>Loose</span>
            </div>
          </div>
          <div class="control-hint">
            Higher values remove more background colors
          </div>
        </div>

        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-shield-alt"></i>
            Color Protection: {{ backgroundRemoverSettings.colorProtection }}%
          </label>
          <div class="slider-container">
            <input 
              type="range" 
              v-model.number="backgroundRemoverSettings.colorProtection" 
              min="0" 
              max="100" 
              step="5"
              class="control-slider"
            >
            <div class="slider-values">
              <span>None</span>
              <span>Maximum</span>
            </div>
          </div>
          <div class="control-hint">
            Protects light colors from being removed
          </div>
        </div>

        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-feather-alt"></i>
            Edge Softening: {{ backgroundRemoverSettings.featherRadius }}px
          </label>
          <div class="slider-container">
            <input 
              type="range" 
              v-model.number="backgroundRemoverSettings.featherRadius" 
              min="0" 
              max="10" 
              step="1"
              class="control-slider"
            >
            <div class="slider-values">
              <span>Sharp</span>
              <span>Soft</span>
            </div>
          </div>
        </div>

        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-tint"></i>
            Effect Intensity: {{ backgroundRemoverSettings.intensity }}%
          </label>
          <div class="slider-container">
            <input 
              type="range" 
              v-model.number="backgroundRemoverSettings.intensity" 
              min="25" 
              max="100" 
              step="5"
              class="control-slider"
            >
            <div class="slider-values">
              <span>Subtle</span>
              <span>Strong</span>
            </div>
          </div>
        </div>

        <div class="control-group">
          <label class="checkbox-label">
            <input 
              type="checkbox" 
              v-model="backgroundRemoverSettings.preserveTransparency"
              class="control-checkbox"
            >
            <span class="checkbox-custom"></span>
            <span class="checkbox-text">
              <i class="fas fa-eye"></i>
              Preserve existing transparency
            </span>
          </label>
        </div>
      </div>

      <div class="panel-footer">
        <button class="btn-cancel" @click="hideBackgroundRemoverPanel">Cancel</button>
        <button class="btn-apply" @click="applyAdvancedBackgroundRemoval" :disabled="isProcessingBg">
          <i class="fas fa-cut"></i>
          {{ isProcessingBg ? 'Removing...' : 'Remove Background' }}
        </button>
      </div>
    </div>

    <!-- PANEL GRID DUPLICATE -->
    <div v-if="showGridDuplicatePanel" class="feature-panel grid-duplicate-panel">
      <div class="panel-header">
        <div class="panel-title">
          <i class="fas fa-th panel-icon"></i>
          <h3>Grid Duplication</h3>
        </div>
        <button class="panel-close-btn" @click="hideGridDuplicatePanel">
          <i class="fas fa-times"></i>
        </button>
      </div>

      <div class="panel-content">
        <div class="panel-description">
          Create multiple copies of your object arranged in a professional grid layout.
        </div>

        <div class="grid-layout">
          <div class="control-group half-width">
            <label class="control-label">
              <i class="fas fa-columns"></i>
              Columns
            </label>
            <div class="number-input-wrapper">
              <button class="number-btn" @click="gridDuplicateSettings.columns = Math.max(1, gridDuplicateSettings.columns - 1)">-</button>
              <input 
                type="number" 
                v-model.number="gridDuplicateSettings.columns" 
                min="1" 
                max="10"
                class="number-input"
              >
              <button class="number-btn" @click="gridDuplicateSettings.columns = Math.min(10, gridDuplicateSettings.columns + 1)">+</button>
            </div>
          </div>

          <div class="control-group half-width">
            <label class="control-label">
              <i class="fas fa-list"></i>
              Total Copies
            </label>
            <div class="number-input-wrapper">
              <button class="number-btn" @click="gridDuplicateSettings.copies = Math.max(1, gridDuplicateSettings.copies - 1)">-</button>
              <input 
                type="number" 
                v-model.number="gridDuplicateSettings.copies" 
                min="1" 
                max="50"
                class="number-input"
              >
              <button class="number-btn" @click="gridDuplicateSettings.copies = Math.min(50, gridDuplicateSettings.copies + 1)">+</button>
            </div>
          </div>
        </div>

        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-arrows-alt-h"></i>
            Spacing: {{ gridDuplicateSettings.spacing }}"
          </label>
          <div class="slider-container">
            <input 
              type="range" 
              v-model.number="gridDuplicateSettings.spacing" 
              min="0" 
              max="1" 
              step="0.05"
              class="control-slider"
            >
            <div class="slider-values">
              <span>0"</span>
              <span>1"</span>
            </div>
          </div>
        </div>

        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-border-all"></i>
            Margin: {{ gridDuplicateSettings.margin }}"
          </label>
          <div class="slider-container">
            <input 
              type="range" 
              v-model.number="gridDuplicateSettings.margin" 
              min="0" 
              max="0.5" 
              step="0.025"
              class="control-slider"
            >
            <div class="slider-values">
              <span>0"</span>
              <span>0.5"</span>
            </div>
          </div>
        </div>

        <div class="control-options">
          <label class="checkbox-label">
            <input 
              type="checkbox" 
              v-model="gridDuplicateSettings.autoFit23"
              class="control-checkbox"
            >
            <span class="checkbox-custom"></span>
            <span class="checkbox-text">
              <i class="fas fa-compress-arrows-alt"></i>
              Auto-fit to 23" width
            </span>
          </label>

          <label class="checkbox-label">
            <input 
              type="checkbox" 
              v-model="gridDuplicateSettings.preserveScale"
              class="control-checkbox"
            >
            <span class="checkbox-custom"></span>
            <span class="checkbox-text">
              <i class="fas fa-expand-arrows-alt"></i>
              Preserve scale
            </span>
          </label>

          <label class="checkbox-label">
            <input 
              type="checkbox" 
              v-model="gridDuplicateSettings.preserveFilters"
              class="control-checkbox"
            >
            <span class="checkbox-custom"></span>
            <span class="checkbox-text">
              <i class="fas fa-filter"></i>
              Preserve filters & effects
            </span>
          </label>
        </div>

        <div class="grid-preview">
          <div class="preview-title">Preview Layout:</div>
          <div class="preview-grid" :style="{ 
            'grid-template-columns': `repeat(${gridDuplicateSettings.columns}, 1fr)`,
            'gap': '2px'
          }">
            <div 
              v-for="n in Math.min(gridDuplicateSettings.copies, 12)" 
              :key="n" 
              class="preview-item"
              :class="{ active: n === 1 }"
            >
              {{ n }}
            </div>
          </div>
          <div v-if="gridDuplicateSettings.copies > 12" class="preview-more">
            +{{ gridDuplicateSettings.copies - 12 }} more...
          </div>
        </div>
      </div>

      <div class="panel-footer">
        <button class="btn-cancel" @click="hideGridDuplicatePanel">Cancel</button>
        <button class="btn-apply" @click="applyGridDuplication">
          <i class="fas fa-th"></i>
          Create Grid ({{ gridDuplicateSettings.copies }} copies)
        </button>
      </div>
    </div>

    <!-- PANEL UPSCALE -->
    <div v-if="showUpscalePanel" class="feature-panel upscale-panel">
      <div class="panel-header">
        <div class="panel-title">
          <i class="fas fa-expand-alt panel-icon"></i>
          <h3>Image Upscaling</h3>
        </div>
        <button class="panel-close-btn" @click="hideUpscalePanel">
          <i class="fas fa-times"></i>
        </button>
      </div>

      <div class="panel-content">
        <div class="panel-description">
          Enhance your image resolution using advanced upscaling algorithms with AI-powered improvements.
        </div>

        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-expand"></i>
            Scale Factor
          </label>
          <div class="scale-selector">
            <label class="scale-option" :class="{ active: upscaleSettings.factor === 2 }">
              <input type="radio" v-model.number="upscaleSettings.factor" :value="2" name="scale-factor">
              <span class="scale-preview">2×</span>
              <span>Double</span>
            </label>
            <label class="scale-option" :class="{ active: upscaleSettings.factor === 4 }">
              <input type="radio" v-model.number="upscaleSettings.factor" :value="4" name="scale-factor">
              <span class="scale-preview">4×</span>
              <span>Quadruple</span>
            </label>
          </div>
        </div>

        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-brain"></i>
            Upscaling Method
          </label>
          <div class="method-selector">
            <label class="method-option" :class="{ active: upscaleSettings.method === 'ai' }">
              <input type="radio" v-model="upscaleSettings.method" value="ai" name="upscale-method">
              <div class="method-info">
                <span class="method-name">AI Enhanced</span>
                <span class="method-desc">Best quality with AI improvements</span>
              </div>
              <span class="method-badge ai">AI</span>
            </label>
            <label class="method-option" :class="{ active: upscaleSettings.method === 'bicubic' }">
              <input type="radio" v-model="upscaleSettings.method" value="bicubic" name="upscale-method">
              <div class="method-info">
                <span class="method-name">Bicubic</span>
                <span class="method-desc">Fast and reliable interpolation</span>
              </div>
            </label>
            <label class="method-option" :class="{ active: upscaleSettings.method === 'lanczos' }">
              <input type="radio" v-model="upscaleSettings.method" value="lanczos" name="upscale-method">
              <div class="method-info">
                <span class="method-name">Lanczos</span>
                <span class="method-desc">Sharp edges and details</span>
              </div>
            </label>
          </div>
        </div>

        <div class="enhancement-options" v-if="upscaleSettings.method === 'ai'">
          <h4 class="options-title">
            <i class="fas fa-magic"></i>
            AI Enhancements
          </h4>
          
          <label class="checkbox-label">
            <input 
              type="checkbox" 
              v-model="upscaleSettings.enhanceDetails"
              class="control-checkbox"
            >
            <span class="checkbox-custom"></span>
            <span class="checkbox-text">
              <i class="fas fa-search-plus"></i>
              Enhance fine details
            </span>
          </label>

          <label class="checkbox-label">
            <input 
              type="checkbox" 
              v-model="upscaleSettings.reduceNoise"
              class="control-checkbox"
            >
            <span class="checkbox-custom"></span>
            <span class="checkbox-text">
              <i class="fas fa-broom"></i>
              Reduce image noise
            </span>
          </label>

          <label class="checkbox-label">
            <input 
              type="checkbox" 
              v-model="upscaleSettings.preserveSharpness"
              class="control-checkbox"
            >
            <span class="checkbox-custom"></span>
            <span class="checkbox-text">
              <i class="fas fa-eye"></i>
              Preserve sharpness
            </span>
          </label>
        </div>

        <div class="upscale-info" v-if="selectedObject">
          <h4 class="info-title">Current Image Info</h4>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">Current Size:</span>
              <span class="info-value">{{ selectedObject.originalWidth || 'N/A' }} × {{ selectedObject.originalHeight || 'N/A' }}px</span>
            </div>
            <div class="info-item">
              <span class="info-label">After {{ upscaleSettings.factor }}× upscale:</span>
              <span class="info-value new-size">{{ (selectedObject.originalWidth || 0) * upscaleSettings.factor }} × {{ (selectedObject.originalHeight || 0) * upscaleSettings.factor }}px</span>
            </div>
            <div class="info-item">
              <span class="info-label">New DPI:</span>
              <span class="info-value new-dpi">{{ (selectedObject.originalDPI || 72) * upscaleSettings.factor }} DPI</span>
            </div>
          </div>
        </div>
      </div>

      <div class="panel-footer">
        <button class="btn-cancel" @click="hideUpscalePanel">Cancel</button>
        <button class="btn-apply" @click="applyImageUpscaling" :disabled="isProcessingUpscale">
          <i class="fas fa-expand-alt"></i>
          {{ isProcessingUpscale ? 'Upscaling...' : `Upscale ${upscaleSettings.factor}×` }}
        </button>
      </div>
    </div>

    <!-- ========================================== -->
    <!-- CONTEXT MENU COMPACTO CON SUBMENÚ -->
    <!-- ========================================== -->
    
    <div v-if="isContextMenuVisible" class="menu-overlay" @click="hideContextMenu"></div>
    <div v-if="isContextMenuVisible" class="context-menu" :style="contextMenuStyle" @click.stop>
      
      <!-- ACCIONES BÁSICAS -->
      <div class="menu-item" @click="flipVertical">
        <i class="fas fa-arrows-alt-v"></i> Flip Vertical
      </div>
      <div class="menu-item" @click="flipHorizontal">
        <i class="fas fa-arrows-alt-h"></i> Flip Horizontal
      </div>
      
      <div class="menu-separator"></div>
      
      <div class="menu-item" @click="duplicateSelectedObject">
        <i class="fas fa-copy"></i> Duplicate
      </div>
      <div class="menu-item" @click="deleteSelectedObject">
        <i class="fas fa-trash-alt"></i> Delete
      </div>
      
      <div class="menu-separator"></div>
      
      <div class="menu-item" @click="rotate90AntiClockwise">
        <i class="fas fa-undo"></i> Rotate 90° Left
      </div>
      <div class="menu-item" @click="rotate90Clockwise">
        <i class="fas fa-redo"></i> Rotate 90° Right
      </div>
      
      <div class="menu-separator"></div>
      
      <!-- HERRAMIENTAS PRINCIPALES -->
      <div class="menu-item" @click="showAutofillMenu">
        <i class="fas fa-th-large"></i> Autofill...
      </div>
      <div class="menu-item" @click="showGridDuplicateOptions">
        <i class="fas fa-th"></i> Grid Duplicate...
      </div>
      
      <!-- BACKGROUND REMOVAL (MÁS USADO) -->
      <div class="menu-item ai-item" @click="removeBackground" :class="{ disabled: isProcessingBg }">
        <i class="fas fa-cut"></i> {{ isProcessingBg ? 'Removing...' : 'Remove BG' }}
      </div>
      
      
      <!-- SUBMENÚ AI TOOLS -->
      <div class="menu-item submenu-item" @click.stop>
        <i class="fas fa-robot"></i> More AI Tools
        <i class="fas fa-chevron-right submenu-arrow"></i>
        
        <!-- SUBMENÚ DESPLEGABLE -->
        <div class="submenu">
          <div class="menu-item ai-item" @click="showBackgroundRemoverOptions" :class="{ disabled: isProcessingBg }">
            <i class="fas fa-magic"></i> Advanced BG...
          </div>
          <div class="menu-item ai-item" @click="vectorizeImage" :class="{ disabled: isVectorizing }">
            <i class="fas fa-bezier-curve"></i> Vectorize
          </div>
          <div class="menu-item ai-item" @click="showHalftoneOptions">
            <i class="fas fa-th"></i> Halftone...
          </div>
          <div class="menu-item ai-item" @click="showUpscaleOptions">
            <i class="fas fa-expand-alt"></i> Upscale...
          </div>
        </div>
      </div>
      
    </div>

    <!-- AUTOFILL PANEL (SIN CAMBIOS) -->
    <div v-if="showAutofill" class="menu-overlay" @click="hideContextMenu"></div>
    <div v-if="showAutofill" class="autofill-panel" @click.stop>
      <div class="autofill-header">
        <h4><i class="fas fa-th-large"></i> Autofill Options</h4>
        <button class="close-btn" @click="hideContextMenu">
          <i class="fas fa-times"></i>
        </button>
      </div>
      
      <div class="autofill-content">
        <div class="autofill-group">
          <label>Number of Copies:</label>
          <div class="input-with-controls">
            <button class="qty-btn" @click="autofillCopies = Math.max(1, autofillCopies - 1)">-</button>
            <input 
              type="number" 
              v-model.number="autofillCopies" 
              min="1" 
              max="50"
              class="qty-input"
              @keyup.enter="confirmAutofill"
            >
            <button class="qty-btn" @click="autofillCopies = Math.min(50, autofillCopies + 1)">+</button>
          </div>
        </div>
        
        <div class="autofill-group">
          <label>Gap Between Items:</label>
          <div class="input-with-unit">
            <input 
              type="number" 
              v-model.number="autofillGap" 
              min="0" 
              step="0.1"
              class="gap-input"
              @keyup.enter="confirmAutofill"
            >
            <span class="unit">inches</span>
          </div>
        </div>
        
        <div class="autofill-direction">
          <label>Direction:</label>
          <div class="direction-options">
            <label class="radio-option">
              <input type="radio" v-model="autofillDirection" value="horizontal" name="direction">
              <span><i class="fas fa-arrows-alt-h"></i> Horizontal</span>
            </label>
            <label class="radio-option">
              <input type="radio" v-model="autofillDirection" value="vertical" name="direction">
              <span><i class="fas fa-arrows-alt-v"></i> Vertical</span>
            </label>
            <label class="radio-option">
              <input type="radio" v-model="autofillDirection" value="auto" name="direction">
              <span><i class="fas fa-magic"></i> Auto</span>
            </label>
          </div>
        </div>
      </div>
      
      <div class="autofill-footer">
        <button class="btn-cancel" @click="hideContextMenu">Cancel</button>
        <button class="btn-apply" @click="confirmAutofill">
          <i class="fas fa-check"></i> Apply Autofill
        </button>
      </div>
    </div>

    <!-- MOBILE OVERLAY -->
    <div v-if="(leftSidebarOpen || rightSidebarOpen) && isMobile" class="mobile-overlay" @click="closeMobileSidebars"></div>
  </div>
</template>

<script>
// AGREGAR ESTAS IMPORTACIONES AL INICIO DEL ARCHIVO
import { jsPDF } from "jspdf";
import ImageTracer from 'imagetracerjs';
import { PDFDocument } from 'pdf-lib'; 
import { removeBackground } from '@imgly/background-removal';
const EXPORT_DPI = 300;
const FALLBACK_DPI = 150;


export default {
  name: 'Editor',
  data() {
        return {
      selectedSize: '22x24',
      quantity: 1,
      showGrid: true,
      rulerOffset: { x: 0, y: 0 },
      zoomLevel: 0.6,
      canvasWidth: 2112,
      canvasHeight: 2304,
      uploadedImages: [],
      selectedObject: null,
      canvasDPI: 96,
      isDragging: false,
      isResizing: false,
      isRotating: false,
      activeHandle: null,
      dragStart: { x: 0, y: 0 },
      initialDrag: { x: 0, y: 0, width: 0, height: 0, rotation: 0 },
      ctx: null,
      imagesToDraw: [],
      handles: ['tl', 'tm', 'tr', 'ml', 'mr', 'bl', 'bm', 'br', 'rot'],
      handleSize: 10,
      
      isContextMenuVisible: false,
      contextMenuPosition: { top: '0px', left: '0px' },
      showAutofill: false,
      autofillCopies: 3,
      autofillGap: 0.2,
      autofillDirection: 'auto',
      
      isQualityGuideOpen: false,
      // Nuevas propiedades para las reglas
      rulerWidth: 1000,
      rulerHeight: 1000,
      horizontalRulerCtx: null,
      verticalRulerCtx: null,
      
      // Modo de interacción
      panMode: false,
      isPanning: false,
      panStart: { x: 0, y: 0 },
      
      // Sistema de historial de acciones
      actionHistory: [],
      currentHistoryIndex: -1,
      maxHistorySize: 50,
      
      // Configuración de fondo
      backgroundType: 'white',
      showBackgroundMenu: true,
      
      // Zona segura de impresión
      showSafeZone: true,
      safeZoneMargin: 0.25, // 1 pulgada de margen
      
      // Modal de advertencia de DPI
      showDpiWarning: false,
      pendingImageData: null,
      currentImageDpi: 0,
      
      // Modal de Export
      showExportModal: false,
      exportQuality: 'high',
      includeBleedLines: false,
      
      // RESPONSIVE: Nuevas propiedades
      isMobile: false,
      isTablet: false,
      leftSidebarOpen: false,
      rightSidebarOpen: false,
      
      // CLIPBOARD: Nueva propiedad para manejo del portapapeles
      clipboardData: null,
      
      // Performance optimizations - MANTENER ESTO
      needsRedraw: false,
      animationFrameId: null,
      
      // NOTA: Eliminar los timers de throttle de los datos. Se crearán dinámicamente.
      
      // TOUCH SUPPORT - Nuevas propiedades
      touches: [],
      lastTouchDistance: 0,
      lastTouchCenter: { x: 0, y: 0 },
      pinchStartZoom: 0,
      touchStartTime: 0,
      touchMoved: false,

      // AI TOOLS - Propiedades
      isProcessingBg: false,
      isVectorizing: false,
      isProcessingTrim: false,
      showProgressModal: false,
      progressTitle: '',
      progressMessage: '',
      progressPercent: 0,
      progressStep: 0,

      // NUEVAS PROPIEDADES PARA LAS HERRAMIENTAS ADICIONALES
      
      // Herramienta Halftone MEJORADA Y CORREGIDA
      showHalftonePanel: false,
      isProcessingHalftone: false,
      halftoneSettings: {
        diameter: 9,      // REDUCIDO: Puntos más pequeños
        distance: 1,      // CAMBIADO: Sin distancia (puntos juntos)    
        pattern: 'dots',  // dots, lines, circles
        intensity: 90,
        preserveColors: true,    // Intensidad moderada
   
          // Sin ajuste de brillo
      },

      // Background Remover Mejorado
      showBackgroundRemoverPanel: false,
      backgroundRemoverSettings: {
        tolerance: 25,
        colorProtection: 50,
        featherRadius: 2,
        intensity: 100,
        preserveTransparency: true
      },

      // Duplicación en Cuadrícula
      showGridDuplicatePanel: false,
      gridDuplicateSettings: {
        columns: 3,
        copies: 9,
        spacing: 0.25,
        margin: 0.125,
        autoFit23: true,
        preserveScale: true,
        preserveFilters: true
      },

      // Upscaling de Imagen
      showUpscalePanel: false,
      isProcessingUpscale: false,
      upscaleSettings: {
        factor: 2, // 2x, 4x, 8x
        method: 'ai', // ai, bicubic, lanczos
        enhanceDetails: true,
        reduceNoise: true,
        preserveSharpness: true
      },

      showResizePanel: false,
      resizeSettings: {
        widthInches: 0,
        heightInches: 0,
        keepAspectRatio: true,
        originalAspectRatio: 1,
        widthLocked: false, // Nuevo: estado del candado de ancho
        heightLocked: false // Nuevo: estado del candado de alto
      }
    };
  },

  computed: {
    canvasContentStyle() {
      return {
        transform: `scale(${this.zoomLevel})`,
        transformOrigin: 'top left',
        width: `${this.canvasWidth}px`,
        height: `${this.canvasHeight}px`,
      };
    },

    contextMenuStyle() {
      return {
        top: this.contextMenuPosition.top,
        left: this.contextMenuPosition.left,
      };
    },
    
    canUndo() {
      return this.currentHistoryIndex > 0;
    },
    
    canRedo() {
      return this.currentHistoryIndex < this.actionHistory.length - 1;
    }
  },

  watch: {
    uploadedImages: {
      handler() {
        this.scheduleRedraw();
      },
      deep: true,
    },

    '$route'(to, from) {
      // Si la ruta cambia y hay un nuevo tamaño, actualizar el canvas
      if (to.query.size && to.query.size !== from.query.size) {
        this.selectedSize = to.query.size;
        this.updateCanvasSize(this.selectedSize);
      }
    },
    zoomLevel() {
      this.$nextTick(() => {
        this.updateRulers();
        this.scheduleRedraw();
      });
    },
    selectedSize(newSize) {
      this.updateCanvasSize(newSize);
    },
     'halftoneSettings.pattern'(newValue, oldValue) {
        console.log(`El patrón de Halftone ha cambiado de ${oldValue} a ${newValue}`);
     }
  },

  mounted() {
    this.initializeCanvasFromRoute();
    this.checkDevice();
    this.initCanvas();
    this.initRulers();
    this.updateRulerSizes();
    //this.createThrottledFunctions();
    
    this.$nextTick(() => {
      this.centerCanvas();
      this.updateRulers();
    });
    
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('click', this.hideContextMenu);
    //window.addEventListener('click', this.hideBackgroundMenu);
    window.addEventListener('orientationchange', this.handleOrientationChange);

    window.addEventListener('mousemove', this.drag);
    window.addEventListener('mouseup', this.endDrag);
  },

  beforeUnmount() {
        if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('click', this.hideContextMenu);
    window.removeEventListener('click', this.hideBackgroundMenu);
    window.removeEventListener('orientationchange', this.handleOrientationChange);

    window.removeEventListener('mousemove', this.drag);
    window.removeEventListener('mouseup', this.endDrag);
  },

  methods: {
    async applyAutoTrim() {
  if (!this.selectedObject || this.isProcessingTrim) return;

  try {
    this.isProcessingTrim = true;
    this.hideContextMenu();
    this.showProgress('Auto-Trimming Image', 'Analyzing image...', 25, 1);

    const imgElement = this.selectedObject.imgElement;
    const hadAlphaHint = imgElement.src.startsWith('data:image/png') || /\.png/i.test(this.selectedObject.name);

    // --- Lógica de recorte integrada directamente ---
    const canvas = document.createElement('canvas');
    canvas.width = imgElement.naturalWidth;
    canvas.height = imgElement.naturalHeight;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(imgElement, 0, 0);

    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;

    const options = { alphaThreshold: 1, nearWhiteLumaThreshold: 252 };

    const isEmpty = (idx) => {
      const a = data[idx + 3];
      if (a <= options.alphaThreshold) return true;
      if (!hadAlphaHint) {
        const r = data[idx], g = data[idx + 1], b = data[idx + 2];
        const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        if (luma >= options.nearWhiteLumaThreshold) return true;
      }
      return false;
    };

    let top = 0, bottom = canvas.height - 1, left = 0, right = canvas.width - 1;

    scanTop: for (; top < canvas.height; top++) for (let x = 0; x < canvas.width; x++) if (!isEmpty((top * canvas.width + x) * 4)) break scanTop;
    scanBottom: for (; bottom >= 0; bottom--) for (let x = 0; x < canvas.width; x++) if (!isEmpty((bottom * canvas.width + x) * 4)) break scanBottom;
    scanLeft: for (; left < canvas.width; left++) for (let y = top; y <= bottom; y++) if (!isEmpty((y * canvas.width + left) * 4)) break scanLeft;
    scanRight: for (; right >= 0; right--) for (let y = top; y <= bottom; y++) if (!isEmpty((y * canvas.width + right) * 4)) break scanRight;

    if (top > bottom || left > right) {
      throw new Error("Image is completely empty.");
    }
    
    const padding = 2;
    left = Math.max(0, left - padding);
    top = Math.max(0, top - padding);
    right = Math.min(canvas.width - 1, right + padding);
    bottom = Math.min(canvas.height - 1, bottom + padding);

    const newWidth = right - left + 1;
    const newHeight = bottom - top + 1;

    const outCanvas = document.createElement('canvas');
    outCanvas.width = newWidth;
    outCanvas.height = newHeight;
    const octx = outCanvas.getContext('2d');
    octx.drawImage(canvas, left, top, newWidth, newHeight, 0, 0, newWidth, newHeight);
    
    this.showProgress('Auto-Trimming Image', 'Applying changes...', 90, 3);
    
    const blob = await new Promise((resolve) => outCanvas.toBlob(resolve, 'image/png'));
    // --- Fin de la lógica de recorte ---

    const newUrl = URL.createObjectURL(blob);
    const newImg = new Image();

    newImg.onload = () => {
      const oldObject = this.selectedObject;
      const oldCenterX = oldObject.x + oldObject.width / 2;
      const oldCenterY = oldObject.y + oldObject.height / 2;

      const scale = oldObject.width / oldObject.originalWidth;
      const finalWidth = newImg.naturalWidth * scale;
      const finalHeight = newImg.naturalHeight * scale;

      oldObject.imgElement = newImg;
      oldObject.src = newUrl;
      oldObject.originalWidth = newImg.naturalWidth;
      oldObject.originalHeight = newImg.naturalHeight;
      oldObject.width = finalWidth;
      oldObject.height = finalHeight;
      oldObject.x = oldCenterX - (finalWidth / 2);
      oldObject.y = oldCenterY - (finalHeight / 2);
      oldObject.name = oldObject.name.replace(' (Trimmed)', '') + ' (Trimmed)';

      const uploadedIndex = this.uploadedImages.findIndex(img => img.id === oldObject.id);
      if (uploadedIndex > -1) {
        this.uploadedImages[uploadedIndex].pixelSize = `${newImg.naturalWidth} × ${newImg.naturalHeight}px`;
        this.uploadedImages[uploadedIndex].name = oldObject.name;
      }

      this.saveState('auto_trim');
      this.scheduleRedraw();
      this.hideProgress();
      this.showSuccessMessage('Image trimmed successfully!');
      this.isProcessingTrim = false;
    };

    newImg.onerror = () => {
      this.handleProcessingError('Failed to load trimmed image.');
    };

    newImg.src = newUrl;

  } catch (error) {
    console.error('Auto-trim error:', error);
    this.handleProcessingError('Auto-trim failed: ' + error.message);
  }
    },

    // ... dentro de methods:
  async browserRemoveBackground() {
    if (!this.selectedObject || this.isProcessingBg) return;

    try {
      this.isProcessingBg = true;
      this.hideContextMenu();
      
      // Mostramos el modal de progreso
      this.showProgress('AI Background Removal', 'Processing image in browser...', 20, 1);

      const img = this.selectedObject.imgElement;
      
      // 1. Convertimos la imagen a un formato que la biblioteca entiende (Blob)
      const imageBlob = await this.imageElementToBlob(img);
      
      this.showProgress('AI Background Removal', 'AI is detecting the subject...', 60, 2);

      // 2. Llamamos a la función de la biblioteca para quitar el fondo
      const resultBlob = await removeBackground(imageBlob);

      // 3. Convertimos el resultado de vuelta a un canvas para poder usarlo
      const processedCanvas = await this.blobToCanvas(resultBlob);

      if (processedCanvas) {
        // 4. Reutilizamos tu función existente para aplicar el resultado final
        await this.applyFinalResult(processedCanvas, img);
      } else {
        throw new Error('In-browser background removal failed to return a result.');
      }

    } catch (error) {
      console.error('In-browser background removal error:', error);
      this.handleProcessingError('AI removal failed: ' + error.message);
    }
  },

    // Función auxiliar para convertir un elemento de imagen a Blob
    async imageElementToBlob(imgElement) {
      const canvas = document.createElement('canvas');
      canvas.width = imgElement.naturalWidth;
      canvas.height = imgElement.naturalHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(imgElement, 0, 0);
      return new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    },
    async exportCanvasWithDPI(canvas, dpi, fileName) {
      try {
        // 1. Obtener los datos del canvas como un Blob y luego como un ArrayBuffer.
        const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
        if (!blob) {
          this.showErrorMessage('Error al crear el Blob de la imagen.');
          return;
        }
        const buffer = await blob.arrayBuffer();
        const originalBytes = new Uint8Array(buffer);

        // 2. Crear el chunk pHYs con la información de los DPI.
        const pixelsPerMeter = Math.round(dpi / 0.0254);
        
        // CORRECCIÓN: El tamaño total del chunk es 21 bytes (4 de largo, 4 de tipo, 9 de datos, 4 de CRC).
        const physChunk = new Uint8Array(21); 
        const view = new DataView(physChunk.buffer);

        view.setUint32(0, 9);      // Largo de los datos del chunk (siempre 9 para pHYs)
        physChunk[4] = 112;      // 'p'
        physChunk[5] = 72;       // 'H'
        physChunk[6] = 89;       // 'Y'
        physChunk[7] = 115;      // 's'
        view.setUint32(8, pixelsPerMeter); // Píxeles por metro en X
        view.setUint32(12, pixelsPerMeter);// Píxeles por metro en Y
        physChunk[16] = 1;       // La unidad es metros (1)

        // 3. Calcular el CRC-32 para el chunk (necesario para un PNG válido).
        const crcTable = new Int32Array(256);
        for (let n = 0; n < 256; n++) {
          let c = n;
          for (let k = 0; k < 8; k++) {
            c = ((c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1));
          }
          crcTable[n] = c;
        }

        const crc = (buf) => {
          let c = -1;
          for (let i = 0; i < buf.length; i++) {
            c = (c >>> 8) ^ crcTable[(c ^ buf[i]) & 0xFF];
          }
          return (c ^ -1) >>> 0;
        };

        // El CRC se calcula sobre el tipo de chunk y los datos del chunk.
        const physChunkData = physChunk.subarray(4, 17);
        const crcValue = crc(physChunkData);
        view.setUint32(17, crcValue); // Escribir el CRC al final del chunk

        // 4. Inyectar el chunk pHYs en el archivo PNG.
        // El mejor lugar es justo después del header IHDR, que siempre ocupa los primeros 33 bytes.
        const newBytes = new Uint8Array(originalBytes.length + physChunk.length);
        newBytes.set(originalBytes.subarray(0, 33)); // Parte 1: El header del PNG original
        newBytes.set(physChunk, 33);                 // Parte 2: Nuestro chunk de DPI
        newBytes.set(originalBytes.subarray(33), 33 + physChunk.length); // Parte 3: El resto de los datos del PNG

        // 5. Crear el Blob final y el enlace de descarga.
        const finalBlob = new Blob([newBytes], { type: 'image/png' });
        const link = document.createElement('a');
        link.download = fileName;
        link.href = URL.createObjectURL(finalBlob);
        link.click();
        URL.revokeObjectURL(link.href);
        this.showSuccessMessage('PNG con 300 DPI exportado!');
      } catch (error) {
          console.error('Error al exportar con DPI:', error);
          this.showErrorMessage('Hubo un error al generar el archivo PNG.');
      }
    },

    // Lógica principal de recorte (la adaptamos para que sea un método)
    async autoTrimImage(file, opts = {}) {
        // ... (el código de esta función es largo, pégalo desde abajo)
        const options = { alphaThreshold: opts.alphaThreshold ?? 1, nearWhiteLumaThreshold: opts.nearWhiteLumaThreshold ?? 252, padding: opts.padding ?? 0 };
        const bitmap = await createImageBitmap(file);
        const hadAlphaHint = /png|webp/i.test(file.type);
        const srcW = bitmap.width, srcH = bitmap.height;
        const canvas = document.createElement('canvas');
        canvas.width = srcW; canvas.height = srcH;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(bitmap, 0, 0);
        const imgData = ctx.getImageData(0, 0, srcW, srcH);
        const data = imgData.data;
        const isEmpty = (idx) => {
            const a = data[idx + 3];
            if (a <= options.alphaThreshold) return true;
            if (!hadAlphaHint) {
                const r = data[idx], g = data[idx + 1], b = data[idx + 2];
                const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
                if (luma >= options.nearWhiteLumaThreshold) return true;
            }
            return false;
        };
        let top = 0, bottom = srcH - 1, left = 0, right = srcW - 1;
        scanTop: for (; top < srcH; top++) for (let x = 0; x < srcW; x++) if (!isEmpty((top * srcW + x) * 4)) break scanTop;
        scanBottom: for (; bottom >= 0; bottom--) for (let x = 0; x < srcW; x++) if (!isEmpty((bottom * srcW + x) * 4)) break scanBottom;
        scanLeft: for (; left < srcW; left++) for (let y = top; y <= bottom; y++) if (!isEmpty((y * srcW + left) * 4)) break scanLeft;
        scanRight: for (; right >= 0; right--) for (let y = top; y <= bottom; y++) if (!isEmpty((y * srcW + right) * 4)) break scanRight;
        if (top > bottom || left > right) {
            const out = document.createElement('canvas'); out.width = 1; out.height = 1;
            const blob = await new Promise((res) => out.toBlob((b) => res(b), 'image/png'));
            return { blob, width: 1, height: 1 };
        }
        left = Math.max(0, left - options.padding);
        top = Math.max(0, top - options.padding);
        right = Math.min(srcW - 1, right + options.padding);
        bottom = Math.min(srcH - 1, bottom + options.padding);
        const w = right - left + 1, h = bottom - top + 1;
        const outCanvas = document.createElement('canvas'); outCanvas.width = w; outCanvas.height = h;
        const octx = outCanvas.getContext('2d');
        octx.drawImage(canvas, left, top, w, h, 0, 0, w, h);
        const blob = await new Promise((res) => outCanvas.toBlob((b) => res(b), 'image/png'));
        return { blob, width: w, height: h };
    },
    rgbToHsl(r, g, b) {
      r /= 255, g /= 255, b /= 255;
      let max = Math.max(r, g, b), min = Math.min(r, g, b);
      let h, s, l = (max + min) / 2;

      if (max == min) {
        h = s = 0; // achromatic
      } else {
        let d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
          case r: h = (g - b) / d + (g < b ? 6 : 0); break;
          case g: h = (b - r) / d + 2; break;
          case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
      }
      return [h, s, l];
    },

    hslToRgb(h, s, l) {
      let r, g, b;
      if (s == 0) {
        r = g = b = l; // achromatic
      } else {
        const hue2rgb = (p, q, t) => {
          if (t < 0) t += 1;
          if (t > 1) t -= 1;
          if (t < 1/6) return p + (q - p) * 6 * t;
          if (t < 1/2) return q;
          if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
          return p;
        }
        let q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        let p = 2 * l - q;
        r = hue2rgb(p, q, h + 1/3);
        g = hue2rgb(p, q, h);
        b = hue2rgb(p, q, h - 1/3);
      }
      return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
    },
showHalftoneOptions() {
  if (!this.selectedObject) return;
  this.hideContextMenu();
  this.showHalftonePanel = true;
},

hideHalftonePanel() {
  this.showHalftonePanel = false;
},

async applyHalftone() {
  if (!this.selectedObject || this.isProcessingHalftone) return;

  try {
    this.isProcessingHalftone = true;
    this.hideHalftonePanel();

    this.showProgress('Applying Halftone Effect', 'Analyzing image...', 15, 1);
    const img = this.selectedObject.imgElement;

    this.showProgress('Applying Halftone Effect', 'Creating halftone pattern...', 65, 2);
    const halftoneCanvas = await this.createHalftoneEffect(img);

    if (halftoneCanvas) {
      await this.applyHalftoneResult(halftoneCanvas);
    } else {
      throw new Error('Failed to generate halftone effect');
    }

  } catch (error) {
    console.error('Halftone error:', error);
    this.handleProcessingError('Halftone effect failed: ' + error.message);
  } finally {
    this.isProcessingHalftone = false;
  }
},

async createHalftoneEffect(img) {
  try {
    const { diameter, distance, pattern, intensity, preserveColors } = this.halftoneSettings;

    // Canvas para leer los datos de la imagen original
    const readCanvas = document.createElement('canvas');
    const readCtx = readCanvas.getContext('2d', { willReadFrequently: true });
    readCanvas.width = img.naturalWidth;
    readCanvas.height = img.naturalHeight;
    readCtx.drawImage(img, 0, 0);
    const imageData = readCtx.getImageData(0, 0, readCanvas.width, readCanvas.height);
    const data = imageData.data;

    // Canvas final donde se creará el efecto
    const outputCanvas = document.createElement('canvas');
    const outputCtx = outputCanvas.getContext('2d');
    outputCanvas.width = readCanvas.width;
    outputCanvas.height = readCanvas.height;

    // 1. Se dibuja la imagen original como base
    outputCtx.drawImage(img, 0, 0, outputCanvas.width, outputCanvas.height);

    const spacing = Math.max(diameter + distance, diameter);

    for (let y = 0; y < readCanvas.height; y += spacing) {
      for (let x = 0; x < readCanvas.width; x += spacing) {
        // Usamos getSampleArea para un resultado de color más suave
        const sample = this.getSampleArea(data, x, y, Math.max(spacing * 0.8, 3), readCanvas.width, readCanvas.height);
        
        const luminosity = (sample.r * 0.299 + sample.g * 0.587 + sample.b * 0.114) / 255;

        // ✨ LA CORRECCIÓN CLAVE ESTÁ AQUÍ
        // Se asegura de que incluso las áreas negras (luminosidad = 0) tengan un pequeño punto transparente.
        const basePerforation = 0.1; // 10% de perforación mínima para crear textura
        const dotSizePercent = basePerforation + (Math.pow(luminosity, 1.2) * (1 - basePerforation));

        const dotSize = diameter * dotSizePercent * (intensity / 100);

        if (dotSize > 0.5) {
          // Se activa el modo "borrado" para crear transparencia
          outputCtx.globalCompositeOperation = 'destination-out';

          this.drawHalftonePoint(
            outputCtx,
            x + spacing / 2,
            y + spacing / 2,
            dotSize,
            pattern,
            '#000' // El color no importa, solo la forma
          );

          // Se restaura el modo de dibujo normal
          outputCtx.globalCompositeOperation = 'source-over';
        }
      }
    }
    return outputCanvas;
  } catch (error) {
    console.error('Error creating halftone effect:', error);
    throw error;
  }
},

drawHalftonePoint(ctx, centerX, centerY, size, pattern, color) {
  if (size < 0.5) return;

  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.translate(centerX, centerY);

  switch (pattern) {
    case 'dots':
      ctx.beginPath();
      ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'lines':
      ctx.lineWidth = Math.max(0.5, size * 0.6);
      ctx.beginPath();
      ctx.moveTo(-size / 2, 0);
      ctx.lineTo(size / 2, 0);
      ctx.stroke();
      break;

    case 'circles':
      ctx.lineWidth = Math.max(0.5, size * 0.3);
      ctx.beginPath();
      ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
      ctx.stroke();
      break;
  }

  ctx.restore();
},

getSampleArea(data, startX, startY, sampleSize, imageWidth, imageHeight) {
    let totalR = 0, totalG = 0, totalB = 0, totalA = 0;
    let pixelCount = 0;

    const halfSample = Math.floor(sampleSize / 2);
    const centerX = Math.floor(startX);
    const centerY = Math.floor(startY);
    const step = Math.max(1, Math.floor(sampleSize / 4));

    for (let y = centerY - halfSample; y <= centerY + halfSample; y += step) {
        for (let x = centerX - halfSample; x <= centerX + halfSample; x += step) {
            if (x >= 0 && x < imageWidth && y >= 0 && y < imageHeight) {
                const index = (y * imageWidth + x) * 4;
                const a = data[index + 3];

                if (a > 8) {
                    totalR += data[index];
                    totalG += data[index + 1];
                    totalB += data[index + 2];
                    totalA += a;
                    pixelCount++;
                }
            }
        }
    }

    if (pixelCount === 0) {
        return { r: 255, g: 255, b: 255, alpha: 0 };
    }

    return {
        r: Math.round(totalR / pixelCount),
        g: Math.round(totalG / pixelCount),
        b: Math.round(totalB / pixelCount),
        alpha: totalA / pixelCount
    };
},

async applyHalftoneResult(halftoneCanvas) {
  this.showProgress('Applying Halftone Effect', 'Finalizing...', 95, 3);

  const finalUrl = halftoneCanvas.toDataURL('image/png');
  const finalImg = new Image();

  finalImg.onload = () => {
    this.selectedObject.imgElement = finalImg;
    this.selectedObject.src = finalUrl;
    this.selectedObject.name = this.selectedObject.name.replace(' (Halftone)', '') + ' (Halftone)';
    this.selectedObject.isHalftone = true;

    const uploadedIndex = this.uploadedImages.findIndex(img => img.id === this.selectedObject.id);
    if (uploadedIndex > -1) {
      this.uploadedImages[uploadedIndex].name = this.selectedObject.name;
    }

    this.saveState('apply_halftone');
    this.scheduleRedraw();
    this.hideProgress();
    this.showSuccessMessage('Halftone effect applied!');
    this.isProcessingHalftone = false;
  };

  finalImg.onerror = () => {
    this.handleProcessingError('Failed to apply halftone effect');
  };

  finalImg.src = finalUrl;
},
    // NUEVO: Dibujar punto halftone a color
    drawColorHalftoneDot(ctx, centerX, centerY, size, angle, pattern, color) {
      if (size < 0.5) return;
      
      ctx.save();
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      
      ctx.translate(centerX, centerY);
      
      switch (pattern) {
        case 'dots':
          ctx.beginPath();
          ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
          ctx.fill();
          break;
          
        case 'lines':
          const angleRad = (angle * Math.PI) / 180;
          ctx.rotate(angleRad);
          ctx.lineWidth = Math.max(0.5, size * 0.6);
          ctx.beginPath();
          ctx.moveTo(-size / 2, 0);
          ctx.lineTo(size / 2, 0);
          ctx.stroke();
          break;
          
        case 'circles':
          ctx.lineWidth = Math.max(0.5, size * 0.3);
          ctx.beginPath();
          ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
          ctx.stroke();
          break;
      }
      
      ctx.restore();
    },

    // NUEVO: Halftone en escala de grises - CORREGIDO
    async applyGrayscaleHalftone(ctx, imageData, width, height) {
      const { diameter, distance, angle, pattern, intensity, preserveColors } = this.halftoneSettings;
      const spacing = Math.max(diameter + distance, diameter); // CORREGIDO: Mínimo el diámetro
      const data = imageData.data;
      
      console.log('Aplicando halftone en escala de grises con colores preservados:', preserveColors);
      
      for (let y = 0; y < height; y += spacing) {
        for (let x = 0; x < width; x += spacing) {
          // Tomar muestra de la región
          const sample = this.getSampleArea(data, x, y, Math.max(spacing * 0.8, 3), width, height);
          if (sample.alpha < 50) continue;
          
          // Convertir a escala de grises
          const gray = (sample.r * 0.299 + sample.g * 0.587 + sample.b * 0.114);
          const grayNormalized = gray / 255;
          
          // En halftone, las áreas oscuras tienen puntos más grandes
          const dotSizePercent = Math.pow(1 - grayNormalized, 0.8);
          const dotSize = diameter * dotSizePercent * (intensity / 100);
          
          if (dotSize > 0.5) {
            // Elegir color según configuración
            let dotColor;
            if (preserveColors) {
              // Usar color original oscurecido
              const darkeningFactor = 0.6;
              dotColor = `rgb(${Math.round(sample.r * darkeningFactor)}, ${Math.round(sample.g * darkeningFactor)}, ${Math.round(sample.b * darkeningFactor)})`;
            } else {
              // Color negro para halftone tradicional
              dotColor = '#000000';
            }
            
            this.drawColorHalftoneDot(
              ctx, 
              x + spacing / 2, 
              y + spacing / 2, 
              dotSize, 
              angle, 
              pattern, 
              dotColor
            );
          }
        }
      }
    },


    // ========================================
    // RESTO DE MÉTODOS (BACKGROUND REMOVER, UPSCALE, ETC.)
    // ========================================

    showBackgroundRemoverOptions() {
      if (!this.selectedObject) return;
      this.hideContextMenu();
      this.showBackgroundRemoverPanel = true;
    },

    hideBackgroundRemoverPanel() {
      this.showBackgroundRemoverPanel = false;
    },

    async applyAdvancedBackgroundRemoval() {
      if (!this.selectedObject || this.isProcessingBg) return;
      
      try {
        this.isProcessingBg = true;
        this.hideBackgroundRemoverPanel();
        
        this.showProgress('Advanced Background Removal', 'Analyzing image...', 10, 1);
        
        const img = this.selectedObject.imgElement;
        
        this.showProgress('Advanced Background Removal', 'Removing background...', 50, 2);
        const processedCanvas = await this.advancedBackgroundRemoval(img);
        
        if (processedCanvas) {
          await this.applyFinalResult(processedCanvas, img);
        } else {
          throw new Error('Failed to process background removal');
        }
        
      } catch (error) {
        console.error('Advanced background removal error:', error);
        this.handleProcessingError('Advanced background removal failed: ' + error.message);
      }
    },

    async advancedBackgroundRemoval(img) {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        const { tolerance, colorProtection, featherRadius, intensity, preserveTransparency } = this.backgroundRemoverSettings;
        
        const backgroundColors = this.detectBackgroundColors(data, canvas.width, canvas.height);
        
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];
          
          if (preserveTransparency && a < 128) {
            continue;
          }
          
          let shouldRemove = false;
          let minDistance = Infinity;
          
          for (const bgColor of backgroundColors) {
            const distance = Math.sqrt(
              Math.pow(r - bgColor.r, 2) + 
              Math.pow(g - bgColor.g, 2) + 
              Math.pow(b - bgColor.b, 2)
            );
            
            minDistance = Math.min(minDistance, distance);
            
            const normalizedDistance = (distance / 441) * 100;
            
            if (normalizedDistance <= tolerance) {
              shouldRemove = true;
              break;
            }
          }
          
          if (shouldRemove) {
            const brightness = (r + g + b) / 3;
            const saturation = this.calculateSaturation(r, g, b);
            
            const protectionFactor = Math.max(0, (saturation / 100) * (colorProtection / 100));
            const brightnessProtection = Math.max(0, Math.min(1, (brightness - 50) / 205)) * (colorProtection / 100);
            
            const distanceNormalized = (minDistance / 441) * 100;
            let newAlpha = Math.max(0, distanceNormalized / tolerance) * 255;
            
            newAlpha = Math.min(255, newAlpha + (protectionFactor * 255) + (brightnessProtection * 255));
            newAlpha = newAlpha * (intensity / 100);
            
            data[i + 3] = Math.round(Math.max(0, Math.min(255, newAlpha)));
          }
        }
        
        if (featherRadius > 0) {
          this.applyFeathering(data, canvas.width, canvas.height, featherRadius);
        }
        
        ctx.putImageData(imageData, 0, 0);
        return canvas;
        
      } catch (error) {
        console.error('Advanced background removal error:', error);
        throw error;
      }
    },

    detectBackgroundColors(data, width, height) {
      const edgePixels = [];
      const sampleSize = 5;
      
      for (let x = 0; x < width; x += sampleSize) {
        const index = x * 4;
        edgePixels.push({ r: data[index], g: data[index + 1], b: data[index + 2] });
      }
      
      for (let x = 0; x < width; x += sampleSize) {
        const index = ((height - 1) * width + x) * 4;
        edgePixels.push({ r: data[index], g: data[index + 1], b: data[index + 2] });
      }
      
      for (let y = 0; y < height; y += sampleSize) {
        const index = (y * width) * 4;
        edgePixels.push({ r: data[index], g: data[index + 1], b: data[index + 2] });
      }
      
      for (let y = 0; y < height; y += sampleSize) {
        const index = (y * width + (width - 1)) * 4;
        edgePixels.push({ r: data[index], g: data[index + 1], b: data[index + 2] });
      }
      
      const backgroundColors = [];
      const tolerance = 30;
      
      for (const pixel of edgePixels) {
        let found = false;
        for (const bgColor of backgroundColors) {
          const distance = Math.sqrt(
            Math.pow(pixel.r - bgColor.r, 2) + 
            Math.pow(pixel.g - bgColor.g, 2) + 
            Math.pow(pixel.b - bgColor.b, 2)
          );
          
          if (distance < tolerance) {
            bgColor.count++;
            bgColor.r = Math.round((bgColor.r * (bgColor.count - 1) + pixel.r) / bgColor.count);
            bgColor.g = Math.round((bgColor.g * (bgColor.count - 1) + pixel.g) / bgColor.count);
            bgColor.b = Math.round((bgColor.b * (bgColor.count - 1) + pixel.b) / bgColor.count);
            found = true;
            break;
          }
        }
        
        if (!found) {
          backgroundColors.push({ ...pixel, count: 1 });
        }
      }
      
      return backgroundColors
        .sort((a, b) => b.count - a.count)
        .slice(0, 3);
    },

    calculateSaturation(r, g, b) {
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const delta = max - min;
      
      if (max === 0) return 0;
      return (delta / max) * 100;
    },

    applyFeathering(data, width, height, radius) {
      const tempData = new Uint8ClampedArray(data);
      
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const index = (y * width + x) * 4;
          const currentAlpha = data[index + 3];
          
          if (currentAlpha > 0 && currentAlpha < 255) {
            let alphaSum = 0;
            let count = 0;
            
            for (let dy = -radius; dy <= radius; dy++) {
              for (let dx = -radius; dx <= radius; dx++) {
                const nx = x + dx;
                const ny = y + dy;
                
                if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                  const nIndex = (ny * width + nx) * 4;
                  const distance = Math.sqrt(dx * dx + dy * dy);
                  
                  if (distance <= radius) {
                    const weight = 1 - (distance / radius);
                    alphaSum += tempData[nIndex + 3] * weight;
                    count += weight;
                  }
                }
              }
            }
            
            if (count > 0) {
              data[index + 3] = Math.round(alphaSum / count);
            }
          }
        }
      }
    },

    showGridDuplicateOptions() {
      if (!this.selectedObject) return;
      this.hideContextMenu();
      this.showGridDuplicatePanel = true;
    },

    hideGridDuplicatePanel() {
      this.showGridDuplicatePanel = false;
    },

    applyGridDuplication() {
      if (!this.selectedObject) return;
      
      this.hideGridDuplicatePanel();
      
      const original = this.selectedObject;
      const { columns, copies, spacing, margin, autoFit23, preserveScale, preserveFilters } = this.gridDuplicateSettings;
      
      const spacingPixels = spacing * this.canvasDPI;
      const marginPixels = margin * this.canvasDPI;
      
      let itemWidth = original.width;
      let itemHeight = original.height;
      
      if (autoFit23) {
        const maxWidth = 23 * this.canvasDPI;
        const totalSpacing = (columns - 1) * spacingPixels + (2 * marginPixels);
        const availableWidth = maxWidth - totalSpacing;
        const maxItemWidth = availableWidth / columns;
        
        if (itemWidth > maxItemWidth) {
          const scale = maxItemWidth / itemWidth;
          itemWidth = maxItemWidth;
          itemHeight = original.height * scale;
        }
      }
      
      const rows = Math.ceil(copies / columns);
      const newObjects = [];
      
      for (let i = 0; i < copies; i++) {
        const row = Math.floor(i / columns);
        const col = i % columns;
        
        const x = original.x + marginPixels + col * (itemWidth + spacingPixels);
        const y = original.y + marginPixels + row * (itemHeight + spacingPixels);
        
        if (x + itemWidth <= this.canvasWidth && y + itemHeight <= this.canvasHeight) {
          const newObject = {
            ...original,
            id: Date.now() + Math.random() + i,
            x: x,
            y: y,
            width: itemWidth,
            height: itemHeight,
            gridIndex: i,
            gridRow: row,
            gridColumn: col
          };
          
          if (preserveScale) {
            newObject.originalScale = original.originalScale || 1;
          }
          
          if (preserveFilters) {
            newObject.filters = original.filters ? [...original.filters] : [];
          }
          
          if (i === 0) {
            Object.assign(original, {
              x: x,
              y: y,
              width: itemWidth,
              height: itemHeight,
              gridIndex: 0,
              gridRow: 0,
              gridColumn: 0
            });
          } else {
            newObjects.push(newObject);
            this.imagesToDraw.push(newObject);
            this.uploadedImages.push({
              id: newObject.id,
              name: `${newObject.name} (Grid ${i + 1})`,
              dpi: newObject.originalDPI || 'Vector',
              realSize: newObject.isVector ? 'Scalable' : `${(newObject.width / this.canvasDPI).toFixed(2)}" × ${(newObject.height / this.canvasDPI).toFixed(2)}"`,
              pixelSize: newObject.isVector ? 'SVG Vector' : `${Math.round(newObject.width)} × ${Math.round(newObject.height)}px`
            });
          }
        }
      }
      
      this.saveState('grid_duplication');
      this.scheduleRedraw();
      this.showSuccessMessage(`Created ${copies} copies in ${columns}x${rows} grid!`);
    },

    showUpscaleOptions() {
      if (!this.selectedObject) return;
      this.hideContextMenu();
      this.showUpscalePanel = true;
    },

    hideUpscalePanel() {
      this.showUpscalePanel = false;
    },

    async applyImageUpscaling() {
      if (!this.selectedObject || this.isProcessingUpscale) return;
      
      try {
        this.isProcessingUpscale = true;
        this.hideUpscalePanel();
        
        this.showProgress('Image Upscaling', 'Analyzing image quality...', 10, 1);
        
        const img = this.selectedObject.imgElement;
        
        this.showProgress('Image Upscaling', 'Enhancing image resolution...', 50, 2);
        const upscaledCanvas = await this.performImageUpscaling(img);
        
        if (upscaledCanvas) {
          await this.applyUpscaleResult(upscaledCanvas, img);
        } else {
          throw new Error('Failed to upscale image');
        }
        
      } catch (error) {
        console.error('Image upscaling error:', error);
        this.handleProcessingError('Image upscaling failed: ' + error.message);
      }
    },

    async performImageUpscaling(img) {
      try {
        const { factor, method, enhanceDetails, reduceNoise, preserveSharpness } = this.upscaleSettings;
        
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        const newWidth = img.width * factor;
        const newHeight = img.height * factor;
        
        canvas.width = newWidth;
        canvas.height = newHeight;
        
        switch (method) {
          case 'ai':
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, newWidth, newHeight);
            
            if (enhanceDetails || reduceNoise || preserveSharpness) {
              await this.applyAIEnhancements(ctx, newWidth, newHeight, {
                enhanceDetails,
                reduceNoise,
                preserveSharpness
              });
            }
            break;
            
          case 'bicubic':
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, newWidth, newHeight);
            break;
            
          case 'lanczos':
            await this.applyLanczosUpscaling(ctx, img, newWidth, newHeight);
            break;
        }
        
        return canvas;
        
      } catch (error) {
        console.error('Upscaling processing error:', error);
        throw error;
      }
    },

    async applyAIEnhancements(ctx, width, height, options) {
      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;
      
      if (options.reduceNoise) {
        this.applyNoiseReduction(data, width, height);
      }
      
      if (options.enhanceDetails) {
        this.applyDetailEnhancement(data, width, height);
      }
      
      if (options.preserveSharpness) {
        this.applySharpening(data, width, height);
      }
      
      ctx.putImageData(imageData, 0, 0);
    },

    applyNoiseReduction(data, width, height) {
      const tempData = new Uint8ClampedArray(data);
      
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const index = (y * width + x) * 4;
          
          for (let c = 0; c < 3; c++) {
            let sum = 0;
            let count = 0;
            
            for (let dy = -1; dy <= 1; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                const nIndex = ((y + dy) * width + (x + dx)) * 4;
                const weight = dx === 0 && dy === 0 ? 4 : (Math.abs(dx) + Math.abs(dy) === 1 ? 2 : 1);
                sum += tempData[nIndex + c] * weight;
                count += weight;
              }
            }
            
            data[index + c] = Math.round(sum / count);
          }
        }
      }
    },

    applyDetailEnhancement(data, width, height) {
      const tempData = new Uint8ClampedArray(data);
      
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const index = (y * width + x) * 4;
          
          for (let c = 0; c < 3; c++) {
            const original = tempData[index + c];
            
            let neighborSum = 0;
            let neighborCount = 0;
            
            for (let dy = -1; dy <= 1; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                if (dx !== 0 || dy !== 0) {
                  const nIndex = ((y + dy) * width + (x + dx)) * 4;
                  neighborSum += tempData[nIndex + c];
                  neighborCount++;
                }
              }
            }
            
            const neighborAvg = neighborSum / neighborCount;
            const difference = original - neighborAvg;
            
            data[index + c] = Math.max(0, Math.min(255, original + difference * 0.5));
          }
        }
      }
    },

    applySharpening(data, width, height) {
      const tempData = new Uint8ClampedArray(data);
      
      const kernel = [
        [0, -1, 0],
        [-1, 5, -1],
        [0, -1, 0]
      ];
      
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const index = (y * width + x) * 4;
          
          for (let c = 0; c < 3; c++) {
            let sum = 0;
            
            for (let ky = 0; ky < 3; ky++) {
              for (let kx = 0; kx < 3; kx++) {
                const pixelIndex = ((y + ky - 1) * width + (x + kx - 1)) * 4;
                sum += tempData[pixelIndex + c] * kernel[ky][kx];
              }
            }
            
            data[index + c] = Math.max(0, Math.min(255, sum));
          }
        }
      }
    },

    async applyLanczosUpscaling(ctx, img, newWidth, newHeight) {
      ctx.imageSmoothingEnabled = false;
      
      const tempCanvas = document.createElement('canvas');
      const tempCtx = tempCanvas.getContext('2d');
      tempCanvas.width = img.width;
      tempCanvas.height = img.height;
      tempCtx.drawImage(img, 0, 0);
      
      const sourceData = tempCtx.getImageData(0, 0, img.width, img.height);
      const targetData = ctx.createImageData(newWidth, newHeight);
      
      const scaleX = img.width / newWidth;
      const scaleY = img.height / newHeight;
      
      for (let y = 0; y < newHeight; y++) {
        for (let x = 0; x < newWidth; x++) {
          const sourceX = x * scaleX;
          const sourceY = y * scaleY;
          
          const x1 = Math.floor(sourceX);
          const y1 = Math.floor(sourceY);
          const x2 = Math.min(x1 + 1, img.width - 1);
          const y2 = Math.min(y1 + 1, img.height - 1);
          
          const fx = sourceX - x1;
          const fy = sourceY - y1;
          
          const targetIndex = (y * newWidth + x) * 4;
          
          for (let c = 0; c < 4; c++) {
            const p1 = sourceData.data[(y1 * img.width + x1) * 4 + c];
            const p2 = sourceData.data[(y1 * img.width + x2) * 4 + c];
            const p3 = sourceData.data[(y2 * img.width + x1) * 4 + c];
            const p4 = sourceData.data[(y2 * img.width + x2) * 4 + c];
            
            const interpolated = 
              p1 * (1 - fx) * (1 - fy) +
              p2 * fx * (1 - fy) +
              p3 * (1 - fx) * fy +
              p4 * fx * fy;
            
            targetData.data[targetIndex + c] = Math.round(interpolated);
          }
        }
      }
      
      ctx.putImageData(targetData, 0, 0);
    },

    async applyUpscaleResult(upscaledCanvas, originalImg) {
      this.showProgress('Image Upscaling', 'Applying changes...', 90, 3);
      
      const finalUrl = upscaledCanvas.toDataURL('image/png', 1.0);
      const finalImg = new Image();
      
      finalImg.onload = () => {
        const scaleFactor = this.upscaleSettings.factor;
        
        const newCanvasWidth = this.selectedObject.width * scaleFactor;
        const newCanvasHeight = this.selectedObject.height * scaleFactor;
        
        this.selectedObject.imgElement = finalImg;
        this.selectedObject.src = finalUrl;
        this.selectedObject.name = this.selectedObject.name.replace(/ \(Upscaled \d+x\)/, '') + ` (Upscaled ${scaleFactor}x)`;
        
        this.selectedObject.width = newCanvasWidth;
        this.selectedObject.height = newCanvasHeight;
        
        this.selectedObject.originalWidth = finalImg.width;
        this.selectedObject.originalHeight = finalImg.height;
        this.selectedObject.originalDPI = (this.selectedObject.originalDPI || 72) * scaleFactor;
        
        this.selectedObject.realWidthInches = this.selectedObject.originalWidth / this.selectedObject.originalDPI;
        this.selectedObject.realHeightInches = this.selectedObject.originalHeight / this.selectedObject.originalDPI;
        
        const uploadedIndex = this.uploadedImages.findIndex(img => img.id === this.selectedObject.id);
        if (uploadedIndex > -1) {
          this.uploadedImages[uploadedIndex].name = this.selectedObject.name;
          this.uploadedImages[uploadedIndex].dpi = this.selectedObject.originalDPI;
          this.uploadedImages[uploadedIndex].realSize = `${this.selectedObject.realWidthInches.toFixed(2)}" × ${this.selectedObject.realHeightInches.toFixed(2)}"`;
          this.uploadedImages[uploadedIndex].pixelSize = `${this.selectedObject.originalWidth} × ${this.selectedObject.originalHeight}px`;
        }
        
        if (this.selectedObject.x + this.selectedObject.width > this.canvasWidth) {
          this.selectedObject.x = this.canvasWidth - this.selectedObject.width;
        }
        if (this.selectedObject.y + this.selectedObject.height > this.canvasHeight) {
          this.selectedObject.y = this.canvasHeight - this.selectedObject.height;
        }
        
        this.selectedObject.x = Math.max(0, this.selectedObject.x);
        this.selectedObject.y = Math.max(0, this.selectedObject.y);
        
        this.saveState('image_upscale');
        this.scheduleRedraw();
        this.hideProgress();
        this.showSuccessMessage(`Image is now ${scaleFactor}× bigger! From ${Math.round(newCanvasWidth/scaleFactor)}×${Math.round(newCanvasHeight/scaleFactor)}px to ${Math.round(newCanvasWidth)}×${Math.round(newCanvasHeight)}px`);
        this.isProcessingUpscale = false;
      };
      
      finalImg.onerror = () => {
        this.handleProcessingError('Failed to apply upscaled image');
      };
      
      finalImg.src = finalUrl;
    },

    hideAllPanels() {
      this.showHalftonePanel = false;
      this.showBackgroundRemoverPanel = false;
      this.showGridDuplicatePanel = false;
      this.showUpscalePanel = false;
    },

    async removeBackground() {
      if (!this.selectedObject || this.isProcessingBg) return;
      
      try {
        this.isProcessingBg = true;
        this.hideContextMenu();
        
        this.showProgress('Background Removal', 'Preparing image...', 10, 1);
        
        const img = this.selectedObject.imgElement;
        
        this.showProgress('Background Removal', 'Processing with remove.bg...', 30, 2);
        const processedCanvas = await this.useRemoveBgAPI(img);
        
        if (processedCanvas) {
          await this.applyFinalResult(processedCanvas, img);
        } else {
          throw new Error('Failed to process with remove.bg API');
        }
        
      } catch (error) {
        console.error('Background removal error:', error);
        this.handleProcessingError('Background removal failed: ' + error.message);
      }
    },

    async useRemoveBgAPI(img) {
      try {
        const API_KEY = 'aE8s1W7anoLHBtG6yhqUnFiJ';
        
        if (!API_KEY) {
          throw new Error('No API key provided');
        }
        
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        const maxSize = 1024;
        let { width, height } = img;
        
        if (width > maxSize || height > maxSize) {
          const scale = Math.min(maxSize / width, maxSize / height);
          width = Math.floor(width * scale);
          height = Math.floor(height * scale);
        }
        
        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);
        
        const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
        
        const formData = new FormData();
        formData.append('image_file', blob);
        formData.append('size', 'auto');
        
        const response = await fetch('https://api.remove.bg/v1.0/removebg', {
          method: 'POST',
          headers: {
            'X-Api-Key': API_KEY,
          },
          body: formData
        });
        
        if (response.ok) {
          const resultBlob = await response.blob();
          return await this.blobToCanvas(resultBlob);
        } else {
          const errorData = await response.json();
          throw new Error(`remove.bg API error: ${errorData.errors?.[0]?.title || 'Unknown error'}`);
        }
        
      } catch (error) {
        console.error('remove.bg error:', error);
        throw error;
      }
    },

    async blobToCanvas(blob) {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          canvas.width = img.width;
          canvas.height = img.height;
          ctx.drawImage(img, 0, 0);
          resolve(canvas);
        };
        img.onerror = reject;
        img.src = URL.createObjectURL(blob);
      });
    },

    async applyFinalResult(processedCanvas, originalImg) {
      this.showProgress('Background Removal', 'Finalizing...', 95, 3);
      
      const finalCanvas = document.createElement('canvas');
      const finalCtx = finalCanvas.getContext('2d');
      finalCanvas.width = originalImg.width;
      finalCanvas.height = originalImg.height;
      
      finalCtx.drawImage(processedCanvas, 0, 0, originalImg.width, originalImg.height);
      
      const finalUrl = finalCanvas.toDataURL('image/png');
      const finalImg = new Image();
      
      finalImg.onload = () => {
        const originalWidth = this.selectedObject.width;
        const originalHeight = this.selectedObject.height;
        
        this.selectedObject.imgElement = finalImg;
        this.selectedObject.src = finalUrl;
        this.selectedObject.name = this.selectedObject.name.replace(' (BG Removed)', '') + ' (BG Removed)';
        this.selectedObject.width = originalWidth;
        this.selectedObject.height = originalHeight;
        
        const uploadedIndex = this.uploadedImages.findIndex(img => img.id === this.selectedObject.id);
        if (uploadedIndex > -1) {
          this.uploadedImages[uploadedIndex].name = this.selectedObject.name;
        }
        
        this.saveState('background_removal');
        this.scheduleRedraw();
        this.hideProgress();
        this.showSuccessMessage('Background removed successfully with remove.bg!');
        this.isProcessingBg = false;
      };
      
      finalImg.onerror = () => {
        this.handleProcessingError('Failed to apply final result');
      };
      
      finalImg.src = finalUrl;
    },

// REEMPLAZA TU FUNCIÓN vectorizeImage() EXISTENTE CON ESTA
async vectorizeImage() {
  if (!this.selectedObject || this.isVectorizing) {
    return;
  }

  try {
    this.isVectorizing = true;
    this.hideContextMenu();

    this.showProgress('Vectorizando', 'Analizando la imagen...', 25, 1);

    const img = this.selectedObject.imgElement;
    if (!img || !img.src) {
      throw new Error('El objeto seleccionado no tiene una imagen válida.');
    }

    // Opciones para ImageTracer (puedes experimentar con estos valores)
    const options = {
      ltres: 1,
      qtres: 1,
      pathomit: 8,
      colorsampling: 1, // 1 para usar todos los colores, 0 para blanco y negro
      numberofcolors: 16 // Reduce la paleta a 16 colores para un SVG más simple
    };

    this.showProgress('Vectorizando', 'Trazando los vectores... Esto puede tardar un momento.', 60, 2);

    // ImageTracer necesita una URL de imagen. Si es un blob, la usamos, si no, usamos el src.
    const imageUrl = img.src;

    // Usamos una Promesa para poder usar async/await con el callback de ImageTracer
    const svgText = await new Promise((resolve) => {
      ImageTracer.imageToSVG(
        imageUrl,
        (svgString) => {
          resolve(svgString); // La promesa se resuelve cuando la librería termina
        },
        options
      );
    });

    if (svgText) {
      this.showProgress('Vectorizando', 'Aplicando resultado...', 90, 3);
      // La función applyVectorResult que ya tienes funciona perfectamente
      await this.applyVectorResult(svgText, img); 
    } else {
      throw new Error('ImageTracer no pudo generar el SVG.');
    }

  } catch (error) {
    console.error('Error de vectorización local:', error);
    this.handleProcessingError('La vectorización falló: ' + error.message);
  } finally {
    // La función applyVectorResult ya se encarga de esto, pero lo dejamos por seguridad
    this.isVectorizing = false; 
    this.hideProgress();
  }
},


// Método auxiliar para interactuar con la API de Vectorizer AI

    async applyVectorResult(svgText, originalImg) {
      this.showProgress('Vectorization', 'Applying vectorization...', 90, 3);
      
      const svgBlob = new Blob([svgText], { type: 'image/svg+xml' });
      const svgUrl = URL.createObjectURL(svgBlob);
      
      const newImg = new Image();
      
      newImg.onload = () => {
        const originalWidth = this.selectedObject.width;
        const originalHeight = this.selectedObject.height;
        
        this.selectedObject.imgElement = newImg;
        this.selectedObject.src = svgUrl;
        this.selectedObject.name = this.selectedObject.name.replace(' (Vectorized)', '') + ' (Vectorized)';
        this.selectedObject.width = originalWidth;
        this.selectedObject.height = originalHeight;
        this.selectedObject.isVector = true;
        this.selectedObject.svgData = svgText;
        
        const uploadedIndex = this.uploadedImages.findIndex(img => img.id === this.selectedObject.id);
        if (uploadedIndex > -1) {
          this.uploadedImages[uploadedIndex].name = this.selectedObject.name;
          this.uploadedImages[uploadedIndex].dpi = 'Vector';
          this.uploadedImages[uploadedIndex].realSize = 'Scalable';
          this.uploadedImages[uploadedIndex].pixelSize = 'SVG Vector';
        }
        
        this.saveState('vectorization');
        this.scheduleRedraw();
        this.hideProgress();
        this.showSuccessMessage('Image vectorized successfully!');
        this.isVectorizing = false;
      };
      
      newImg.onerror = () => {
        this.handleVectorizationError('Failed to apply vectorization');
      };
      
      newImg.src = svgUrl;
    },

    handleVectorizationError(message) {
      this.hideProgress();
      this.showErrorMessage(message);
      this.isVectorizing = false;
    },

    handleProcessingError(message) {
      this.hideProgress();
      this.showErrorMessage(message);
      this.isProcessingBg = false;
      this.isVectorizing = false;
      this.isProcessingHalftone = false;
      this.isProcessingUpscale = false;
      this.isProcessingTrim = false;
    },

        async getImageDPI(file) {
      const buf = await file.arrayBuffer();
      const dv = new DataView(buf);

      // Quick PNG check: 0x89504E47 = "\x89PNG"
      const isPNG = dv.getUint32(0) === 0x89504E47;
      if (isPNG) {
        // Walk chunks to find pHYs
        let pos = 8;
        while (pos + 8 <= dv.byteLength) {
          const length = dv.getUint32(pos); pos += 4;
          const type =
            String.fromCharCode(dv.getUint8(pos)) +
            String.fromCharCode(dv.getUint8(pos+1)) +
            String.fromCharCode(dv.getUint8(pos+2)) +
            String.fromCharCode(dv.getUint8(pos+3));
          pos += 4;
          if (type === 'pHYs') {
            const ppux = dv.getUint32(pos);      // pixels per unit X
            const unit = dv.getUint8(pos + 8);   // 1 = meter, 0 = unknown
            if (unit === 1) {
              const dpi = ppux * 0.0254;         // px/m → px/in
              return Math.round(dpi);
            }
          }
          pos += length + 4; // skip data + CRC
        }
        return null; // no DPI in PNG
      }

      // Por ahora, no se implementa la lectura de JPEG para mantenerlo simple.
      // Se puede añadir una librería como 'exifr' aquí en el futuro.
      return null;
    },

     async getSourceDPI(file) { // Ya no necesita el segundo parámetro 'imgElement'
      // Primero, siempre intentamos leer el DPI real del archivo. Esto es lo más preciso.
      const pngDPI = await this.getImageDPI(file);
      if (pngDPI) {
        console.log(`DPI real detectado en el archivo PNG: ${pngDPI}`);
        return pngDPI;
      }

      // Si el archivo no tiene DPI, usamos nuestro valor por defecto seguro.
      console.log(`El archivo no contenía DPI. Usando el valor por defecto seguro: ${FALLBACK_DPI} DPI.`);
      return FALLBACK_DPI;
    },

    guessImageDPI(img) {
      const width = img.naturalWidth;
      const height = img.naturalHeight;
      const totalPixels = width * height;

      // Lógica de estimación basada en la cantidad de píxeles.
      // Puedes ajustar estos umbrales si lo necesitas.
      if (totalPixels > 8000000) return 300;  // > 8 Megapíxeles (típico de fotos de alta calidad)
      if (totalPixels > 5000000) return 250;
      if (totalPixels > 3000000) return 200;  // > 3 Megapíxeles (calidad decente)
      if (totalPixels > 1000000) return 150;  // > 1 Megapíxel (calidad media/baja)
      if (totalPixels > 500000) return 96;   // Calidad de pantalla
      
      // Si la imagen es muy pequeña, se asume que es de baja resolución.
      return 72;
    },


    showProgress(title, message, percent = 0, step = 0) {
      this.progressTitle = title;
      this.progressMessage = message;
      this.progressPercent = percent;
      this.progressStep = step;
      this.showProgressModal = true;
    },

    hideProgress() {
      this.showProgressModal = false;
    },

    autoAlignImages() {
      if (this.imagesToDraw.length < 2) return;
      
      this.hideContextMenu();
      
      const canvasWidth = this.canvasWidth;
      const canvasHeight = this.canvasHeight;
      const margin = 50;
      const gap = 20;
      
      const availableWidth = canvasWidth - (margin * 2);
      const availableHeight = canvasHeight - (margin * 2);
      
      const totalArea = this.imagesToDraw.reduce((sum, img) => sum + (img.width * img.height), 0);
      const avgArea = totalArea / this.imagesToDraw.length;
      const avgSize = Math.sqrt(avgArea);
      
      const estimatedCols = Math.floor(availableWidth / (avgSize + gap));
      const actualCols = Math.max(1, Math.min(estimatedCols, this.imagesToDraw.length));
      const rows = Math.ceil(this.imagesToDraw.length / actualCols);
      
      this.imagesToDraw.forEach((img, index) => {
        const col = index % actualCols;
        const row = Math.floor(index / actualCols);
        
        const colWidth = availableWidth / actualCols;
        const rowHeight = availableHeight / rows;
        
        const cellX = margin + (col * colWidth);
        const cellY = margin + (row * rowHeight);
        
        img.x = cellX + (colWidth - img.width) / 2;
        img.y = cellY + (rowHeight - img.height) / 2;
        
        img.x = Math.max(margin, Math.min(img.x, canvasWidth - img.width - margin));
        img.y = Math.max(margin, Math.min(img.y, canvasHeight - img.height - margin));
      });
      
      this.saveState('auto_align');
      this.scheduleRedraw();
      this.showSuccessMessage(`${this.imagesToDraw.length} images aligned automatically!`);
    },

    showSuccessMessage(message) {
      const notification = document.createElement('div');
      notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
          <i class="fas fa-check-circle" style="color: #10b981; font-size: 20px;"></i>
          <span>${message}</span>
        </div>
      `;
      notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
        color: #065f46;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(16, 185, 129, 0.15);
        border: 1px solid rgba(16, 185, 129, 0.2);
        z-index: 10001;
        font-weight: 500;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        animation: slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        backdrop-filter: blur(10px);
        max-width: 350px;
      `;
      
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        setTimeout(() => {
          if (document.body.contains(notification)) {
            document.body.removeChild(notification);
          }
        }, 400);
      }, 4000);
    },

    showErrorMessage(message) {
      const notification = document.createElement('div');
      notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
          <i class="fas fa-exclamation-circle" style="color: #ef4444; font-size: 20px;"></i>
          <span>${message}</span>
        </div>
      `;
      notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
        color: #991b1b;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(239, 68, 68, 0.15);
        border: 1px solid rgba(239, 68, 68, 0.2);
        z-index: 10001;
        font-weight: 500;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        animation: slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        backdrop-filter: blur(10px);
        max-width: 350px;
      `;
      
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        setTimeout(() => {
          if (document.body.contains(notification)) {
            document.body.removeChild(notification);
          }
        }, 5000);
      }, 5000);
    },

    

    // ========================================
    // MÉTODOS RESPONSIVE Y UI
    // ========================================

    checkDevice() {
      const width = window.innerWidth;
      this.isMobile = width <= 768;
      this.isTablet = width > 768 && width <= 1024;
      
      if (this.isMobile) {
        this.closeMobileSidebars();
      }
    },

    handleOrientationChange() {
      setTimeout(() => {
        this.checkDevice();
        this.updateRulerSizes();
        this.centerCanvas();
      }, 300);
    },

    toggleLeftSidebar() {
      if (this.isMobile) {
        this.leftSidebarOpen = !this.leftSidebarOpen;
        if (this.leftSidebarOpen) this.rightSidebarOpen = false;
      }
    },

    toggleRightSidebar() {
      if (this.isMobile) {
        this.rightSidebarOpen = !this.rightSidebarOpen;
        if (this.rightSidebarOpen) this.leftSidebarOpen = false;
      }
    },

    closeMobileSidebars() {
      this.leftSidebarOpen = false;
      this.rightSidebarOpen = false;
    },


    initializeCanvasFromRoute() {
      const sizeFromRoute = this.$route?.query?.size;
      
      if (sizeFromRoute && sizeFromRoute.match(/^\d+x\d+$/)) {
        this.selectedSize = sizeFromRoute;
        console.log('Canvas size set from route:', sizeFromRoute);
      } else {
        this.selectedSize = '22x24';
        console.log('Using default canvas size: 22x24');
      }
      
      this.updateCanvasSize(this.selectedSize);
    },

    updateCanvasSize(size) {
      const [widthInches, heightInches] = size.split('x').map(Number);
      
      if (!widthInches || !heightInches) {
        console.error('Invalid canvas size:', size);
        return;
      }
      
      this.canvasWidth = widthInches * this.canvasDPI;
      this.canvasHeight = heightInches * this.canvasDPI;
      
      console.log(`Canvas updated to ${widthInches}" x ${heightInches}" (${this.canvasWidth}px x ${this.canvasHeight}px)`);
      
      this.$nextTick(() => {
        this.scheduleRedraw();
        this.centerCanvas();
        this.updateRulers();
      });
    },
    
    scheduleRedraw() {
      if (this.needsRedraw || this.animationFrameId) return;
      
      this.needsRedraw = true;
      this.animationFrameId = requestAnimationFrame(() => {
        this.redrawCanvas();
        this.needsRedraw = false;
        this.animationFrameId = null;
      });
    },

    handleWheel(e) {
      if (!e.ctrlKey && !e.metaKey) {
        return;
      }
      
      e.preventDefault();
      
      const rect = this.$refs.mainCanvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      
      const delta = e.deltaY > 0 ? -0.15 : 0.15;
      const newZoom = Math.max(0.1, Math.min(5, this.zoomLevel + delta));
      
      if (newZoom !== this.zoomLevel) {
        const scrollArea = this.$refs.scrollArea;
        const oldZoom = this.zoomLevel;
        this.zoomLevel = newZoom;
        
        this.$nextTick(() => {
          const zoomRatio = newZoom / oldZoom;
          const newScrollLeft = (scrollArea.scrollLeft + mouseX) * zoomRatio - mouseX;
          const newScrollTop = (scrollArea.scrollTop + mouseY) * zoomRatio - mouseY;
          
          scrollArea.scrollLeft = newScrollLeft;
          scrollArea.scrollTop = newScrollTop;
          
          this.updateRulers();
        });
      }
    },

    // ========================================
    // SOPORTE TÁCTIL MEJORADO
    // ========================================

    startTouch(e) {
      e.preventDefault();
      this.hideContextMenu();
      this.hideAllPanels();
      
      this.touches = Array.from(e.touches);
      this.touchStartTime = Date.now();
      this.touchMoved = false;
      
      if (this.touches.length === 1) {
        const touch = this.touches[0];
        const rect = this.$refs.mainCanvas.getBoundingClientRect();
        const x = (touch.clientX - rect.left) / this.zoomLevel;
        const y = (touch.clientY - rect.top) / this.zoomLevel;
        
        this.handleSingleTouchStart(x, y);
        
      } else if (this.touches.length === 2) {
        this.setupPinchZoom();
      }
    },

    moveTouch(e) {
      e.preventDefault();
      this.touchMoved = true;
      
      this.touches = Array.from(e.touches);
      
      if (this.touches.length === 1) {
        const touch = this.touches[0];
        const rect = this.$refs.mainCanvas.getBoundingClientRect();
        const x = (touch.clientX - rect.left) / this.zoomLevel;
        const y = (touch.clientY - rect.top) / this.zoomLevel;
        
        this.handleSingleTouchMove(x, y);
        
      } else if (this.touches.length === 2) {
        this.handlePinchZoom();
      }
    },

    endTouch(e) {
      e.preventDefault();
      
      const touchDuration = Date.now() - this.touchStartTime;
      
      if (!this.touchMoved && touchDuration < 300 && e.changedTouches.length === 1) {
        const touch = e.changedTouches[0];
        const rect = this.$refs.mainCanvas.getBoundingClientRect();
        const x = (touch.clientX - rect.left) / this.zoomLevel;
        const y = (touch.clientY - rect.top) / this.zoomLevel;
        
        this.handleTap(x, y);
      }
      
      this.touches = Array.from(e.touches);
      
      if (this.touches.length === 0) {
        if (this.isPanning) {
          this.isPanning = false;
        }
        
        if (this.isDragging || this.isResizing || this.isRotating) {
          let actionType = 'general';
          if (this.isDragging) actionType = 'move';
          else if (this.isResizing) actionType = 'resize';
          else if (this.isRotating) actionType = 'rotate';
          
          this.saveState(actionType);
        }
        
        this.endDrag();
        this.lastTouchDistance = 0;
        this.pinchStartZoom = 0;
      }
    },

    handleSingleTouchStart(x, y) {
      const targetObject = this.imagesToDraw.find(img => this.isPointInObject(x, y, img));
      
      if (this.panMode || !targetObject) {
        this.isPanning = true;
        this.panStart = { x: x * this.zoomLevel, y: y * this.zoomLevel };
        return;
      }
      
      this.activeHandle = null;
      this.isResizing = false;
      this.isRotating = false;

      if (this.selectedObject) {
        this.activeHandle = this.getHandleAtPosition(x, y, this.selectedObject);
        if (this.activeHandle) {
          if (this.activeHandle === 'rot') {
            this.isRotating = true;
          } else {
            this.isResizing = true;
          }
          this.initialDrag = {
            x: this.selectedObject.x,
            y: this.selectedObject.y,
            width: this.selectedObject.width,
            height: this.selectedObject.height,
            rotation: this.selectedObject.rotation || 0
          };
          this.dragStart = { x, y };
          return;
        }
      }
      
      if (targetObject) {
        this.selectedObject = targetObject;
        this.isDragging = true;
        this.dragStart = { x: x, y: y };
        this.saveState('move_start');
      } else {
        this.selectedObject = null;
        this.isPanning = true;
        this.panStart = { x: x * this.zoomLevel, y: y * this.zoomLevel };
      }
      
      this.scheduleRedraw();
    },

    handleSingleTouchMove(x, y) {
      if (this.isPanning) {
        const currentPanX = x * this.zoomLevel;
        const currentPanY = y * this.zoomLevel;
        const deltaX = currentPanX - this.panStart.x;
        const deltaY = currentPanY - this.panStart.y;
        
        const scrollArea = this.$refs.scrollArea;
        if (scrollArea) {
          scrollArea.scrollLeft -= deltaX;
          scrollArea.scrollTop -= deltaY;
          this.updateRulers();
        }
        
        this.panStart = { x: currentPanX, y: currentPanY };
        return;
      }
      
      if (!this.isDragging && !this.isResizing && !this.isRotating) return;
      
      if (this.isDragging) {
        const deltaX = x - this.dragStart.x;
        const deltaY = y - this.dragStart.y;
        this.selectedObject.x += deltaX;
        this.selectedObject.y += deltaY;
        this.dragStart = { x: x, y: y };
      } else if (this.isResizing) {
        this.resizeObject(x, y);
      } else if (this.isRotating) {
        const centerX = this.selectedObject.x + this.selectedObject.width / 2;
        const centerY = this.selectedObject.y + this.selectedObject.height / 2;
        const currentAngle = Math.atan2(y - centerY, x - centerX);
        this.selectedObject.rotation = currentAngle + Math.PI / 2;
      }

      this.scheduleRedraw();
    },

    setupPinchZoom() {
      const touch1 = this.touches[0];
      const touch2 = this.touches[1];
      
      this.lastTouchDistance = Math.sqrt(
        Math.pow(touch2.clientX - touch1.clientX, 2) +
        Math.pow(touch2.clientY - touch1.clientY, 2)
      );
      
      this.lastTouchCenter = {
        x: (touch1.clientX + touch2.clientX) / 2,
        y: (touch1.clientY + touch2.clientY) / 2
      };
      
      this.pinchStartZoom = this.zoomLevel;
    },

    handlePinchZoom() {
      const touch1 = this.touches[0];
      const touch2 = this.touches[1];
      
      const currentDistance = Math.sqrt(
        Math.pow(touch2.clientX - touch1.clientX, 2) +
        Math.pow(touch2.clientY - touch1.clientY, 2)
      );
      
      if (this.lastTouchDistance > 0) {
        const scale = currentDistance / this.lastTouchDistance;
        const newZoom = Math.max(0.1, Math.min(5, this.pinchStartZoom * scale));
        
        if (newZoom !== this.zoomLevel) {
          const currentCenter = {
            x: (touch1.clientX + touch2.clientX) / 2,
            y: (touch1.clientY + touch2.clientY) / 2
          };
          
          const scrollArea = this.$refs.scrollArea;
          const rect = this.$refs.mainCanvas.getBoundingClientRect();
          
          const canvasX = currentCenter.x - rect.left;
          const canvasY = currentCenter.y - rect.top;
          
          const oldZoom = this.zoomLevel;
          this.zoomLevel = newZoom;
          
          this.$nextTick(() => {
            const zoomRatio = newZoom / oldZoom;
            const newScrollLeft = (scrollArea.scrollLeft + canvasX) * zoomRatio - canvasX;
            const newScrollTop = (scrollArea.scrollTop + canvasY) * zoomRatio - canvasY;
            
            scrollArea.scrollLeft = newScrollLeft;
            scrollArea.scrollTop = newScrollTop;
            
            this.updateRulers();
          });
        }
      }
    },

    handleTap(x, y) {
      const targetObject = this.imagesToDraw.find(img => this.isPointInObject(x, y, img));
      if (targetObject) {
        this.selectedObject = targetObject;
      } else {
        this.selectedObject = null;
      }
      this.scheduleRedraw();
    },

    // ========================================
    // FUNCIONES PDF Y EXPORT
    // ========================================

    // ... dentro de la sección methods:
    // ... dentro de la sección methods:
    // Busca el método exportAsPDF y modifícalo así:
    async exportAsPDF() {
        this.showSuccessMessage('Preparing high-quality transparent PDF...');

        // Obtenemos el alto, pero fijamos el ancho a 22.5
        let [, heightInches] = this.selectedSize.split('x').map(Number);
        let widthInches = 22.5; // <--- Cambiado de 24 a 22.5
        
        const highResWidth = widthInches * EXPORT_DPI;
        const highResHeight = heightInches * EXPORT_DPI;
        
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = highResWidth;
        exportCanvas.height = highResHeight;
        const exportCtx = exportCanvas.getContext('2d');
        
        const scaleFactor = EXPORT_DPI / this.canvasDPI;
        
        this.imagesToDraw.forEach(imgData => {
          const scaledData = {
            ...imgData,
            x: imgData.x * scaleFactor,
            y: imgData.y * scaleFactor,
            width: imgData.width * scaleFactor,
            height: imgData.height * scaleFactor
          };
          this.drawSingleImageOnContext(exportCtx, scaledData);
        });
        
        const pngImageBytes = await fetch(exportCanvas.toDataURL('image/png')).then(res => res.arrayBuffer());
        const pdfDoc = await PDFDocument.create();
        const pngImage = await pdfDoc.embedPng(pngImageBytes);

        // PDF usa puntos (1 pulgada = 72 puntos)
        const page = pdfDoc.addPage([widthInches * 72, heightInches * 72]);

        page.drawImage(pngImage, {
          x: 0,
          y: 0,
          width: widthInches * 72,
          height: heightInches * 72,
        });

        const pdfBytes = await pdfDoc.save();
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `gang-sheet-22.5x${heightInches}.pdf`;
        link.click();
        
        this.showExportModal = false;
    },
    drawSingleImageOnContext(ctx, imgData) {
      ctx.save();
      
      const centerX = imgData.x + imgData.width / 2;
      const centerY = imgData.y + imgData.height / 2;
      
      ctx.translate(centerX, centerY);
      ctx.rotate(imgData.rotation || 0);

      let scaleX = imgData.flippedX ? -1 : 1;
      let scaleY = imgData.flippedY ? -1 : 1;
      ctx.scale(scaleX, scaleY);
      
      ctx.drawImage(
        imgData.imgElement, 
        -imgData.width / 2, 
        -imgData.height / 2, 
        imgData.width, 
        imgData.height
      );
      
      ctx.restore();
    },

    // ========================================
    // SISTEMA DE HISTORIAL
    // ========================================

    saveState(actionType = 'general') {
      const state = {
        imagesToDraw: JSON.parse(JSON.stringify(this.imagesToDraw.map(img => ({
          ...img,
          imgElement: null
        })))),
        uploadedImages: JSON.parse(JSON.stringify(this.uploadedImages)),
        selectedObjectId: this.selectedObject?.id || null,
        timestamp: Date.now(),
        actionType
      };
      
      if (this.currentHistoryIndex < this.actionHistory.length - 1) {
        this.actionHistory = this.actionHistory.slice(0, this.currentHistoryIndex + 1);
      }
      
      this.actionHistory.push(state);
      this.currentHistoryIndex++;
      
      if (this.actionHistory.length > this.maxHistorySize) {
        this.actionHistory.shift();
        this.currentHistoryIndex--;
      }
    },
    
    async restoreState(state) {
      this.imagesToDraw = [];
      this.uploadedImages = [...state.uploadedImages];
      
      for (const imgData of state.imagesToDraw) {
        const img = new Image();
        img.onload = () => {
          const restoredImg = {
            ...imgData,
            imgElement: img
          };
          this.imagesToDraw.push(restoredImg);
          
          if (this.imagesToDraw.length === state.imagesToDraw.length) {
            this.selectedObject = state.selectedObjectId 
              ? this.imagesToDraw.find(img => img.id === state.selectedObjectId) 
              : null;
            this.scheduleRedraw();
          }
        };
        img.src = imgData.src;
      }
      
      if (state.imagesToDraw.length === 0) {
        this.selectedObject = null;
        this.scheduleRedraw();
      }
    },
    
    undo() {
      if (!this.canUndo) return;
      
      this.currentHistoryIndex--;
      const state = this.actionHistory[this.currentHistoryIndex];
      this.restoreState(state);
    },
    
    redo() {
      if (!this.canRedo) return;
      
      this.currentHistoryIndex++;
      const state = this.actionHistory[this.currentHistoryIndex];
      this.restoreState(state);
    },
    
    togglePanMode() {
      this.panMode = !this.panMode;
      const canvas = this.$refs.mainCanvas;
      if (canvas) {
        canvas.style.cursor = this.panMode ? 'grab' : 'crosshair';
      }
    },
    
    toggleBackgroundMenu(e) {
      e.stopPropagation();
      this.showBackgroundMenu = !this.showBackgroundMenu;
    },
    
    setBackground(type) {
      this.backgroundType = type;
      //this.showBackgroundMenu = false;
      this.saveState('change_background');
      this.scheduleRedraw();
    },
    
    // hideBackgroundMenu(e) {
    //  if (e && (e.target.closest('.bg-option') || e.target.closest('.background-menu'))) return;
    //  this.showBackgroundMenu = false;
    //},
      
    toggleSafeZone() {
      this.showSafeZone = !this.showSafeZone;
      this.scheduleRedraw();
    },
    
    // ========================================
    // INICIALIZACIÓN Y CANVAS
    // ========================================
    
    initCanvas() {
      const canvas = this.$refs.mainCanvas;
      if (canvas) {
        this.ctx = canvas.getContext('2d');
        this.ctx.imageSmoothingEnabled = true;
        this.ctx.imageSmoothingQuality = 'high';
        this.scheduleRedraw();
      }
    },

    initRulers() {
      const hRuler = this.$refs.horizontalRuler;
      const vRuler = this.$refs.verticalRuler;
      
      if (hRuler && vRuler) {
        this.horizontalRulerCtx = hRuler.getContext('2d');
        this.verticalRulerCtx = vRuler.getContext('2d');
        
        const dpr = window.devicePixelRatio || 1;
        
        hRuler.width = this.rulerWidth * dpr;
        hRuler.height = 30 * dpr;
        hRuler.style.width = this.rulerWidth + 'px';
        hRuler.style.height = '30px';
        this.horizontalRulerCtx.scale(dpr, dpr);
        
        vRuler.width = 30 * dpr;
        vRuler.height = this.rulerHeight * dpr;
        vRuler.style.width = '30px';
        vRuler.style.height = this.rulerHeight + 'px';
        this.verticalRulerCtx.scale(dpr, dpr);
        
        this.updateRulers();
      }
    },

    updateRulerSizes() {
      const container = this.$refs.canvasContainer;
      if (container) {
        this.rulerWidth = container.clientWidth + 200;
        this.rulerHeight = container.clientHeight + 200;
        
        this.$nextTick(() => {
          this.initRulers();
        });
      }
    },

    updateRulers() {
      if (!this.horizontalRulerCtx || !this.verticalRulerCtx) return;
      
      const scrollArea = this.$refs.scrollArea;
      if (!scrollArea) return;
      
      const scrollLeft = scrollArea.scrollLeft;
      const scrollTop = scrollArea.scrollTop;
      
      this.drawHorizontalRuler(scrollLeft);
      this.drawVerticalRuler(scrollTop);
    },

    drawHorizontalRuler(scrollLeft) {
      const ctx = this.horizontalRulerCtx;
      const width = this.rulerWidth;
      const height = 30;
      
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
      
      ctx.strokeStyle = '#d1d5db';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height - 1);
      ctx.lineTo(width, height - 1);
      ctx.stroke();
      
      const pixelsPerInch = this.canvasDPI * this.zoomLevel;
      
      let increment = 1;
      if (this.zoomLevel < 0.3) increment = 5;
      else if (this.zoomLevel < 0.5) increment = 2;
      else if (this.zoomLevel > 2) increment = 0.5;
      else if (this.zoomLevel > 4) increment = 0.25;
      
      const extraMargin = 100;
      const startInch = Math.floor((scrollLeft - extraMargin) / pixelsPerInch / increment) * increment;
      const endInch = Math.ceil((scrollLeft + width + extraMargin) / pixelsPerInch / increment) * increment;
      
      const canvasWidthInches = this.canvasWidth / this.canvasDPI;
      const maxInch = Math.max(endInch, Math.ceil(canvasWidthInches) + 2);
      
      ctx.fillStyle = '#374151';
      ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      for (let inch = startInch; inch <= maxInch; inch += increment) {
        if (inch < 0) continue;
        
        const x = (inch * pixelsPerInch) - scrollLeft;
        if (x < -100 || x > width + 100) continue;
        
        ctx.strokeStyle = '#6b7280';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, height - 12);
        ctx.lineTo(x, height - 1);
        ctx.stroke();
        
        if (inch % 1 === 0 && x > 15 && x < width - 15) {
          ctx.fillText(inch.toString(), x, 10);
        }
        
        if (increment <= 1 && this.zoomLevel > 0.5) {
          const halfX = ((inch + 0.5) * pixelsPerInch) - scrollLeft;
          if (halfX > 0 && halfX < width) {
            ctx.strokeStyle = '#9ca3af';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(halfX, height - 6);
            ctx.lineTo(halfX, height - 1);
            ctx.stroke();
          }
        }
      }
      
      const canvasStartX = 50 * this.zoomLevel - scrollLeft;
      const canvasEndX = canvasStartX + (this.canvasWidth * this.zoomLevel);
      
      if (canvasStartX < width && canvasEndX > 0) {
        ctx.fillStyle = 'rgba(59, 130, 246, 0.08)';
        ctx.fillRect(Math.max(0, canvasStartX), 0, Math.min(width, canvasEndX) - Math.max(0, canvasStartX), height);
        
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 2;
        
        if (canvasStartX >= 0 && canvasStartX <= width) {
          ctx.beginPath();
          ctx.moveTo(canvasStartX, 0);
          ctx.lineTo(canvasStartX, height);
          ctx.stroke();
        }
        
        if (canvasEndX >= 0 && canvasEndX <= width) {
          ctx.beginPath();
          ctx.moveTo(canvasEndX, 0);
          ctx.lineTo(canvasEndX, height);
          ctx.stroke();
        }
      }
    },

    drawVerticalRuler(scrollTop) {
      const ctx = this.verticalRulerCtx;
      const width = 30;
      const height = this.rulerHeight;
      
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
      
      ctx.strokeStyle = '#d1d5db';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(width - 1, 0);
      ctx.lineTo(width - 1, height);
      ctx.stroke();
      
      const pixelsPerInch = this.canvasDPI * this.zoomLevel;
      
      let increment = 1;
      if (this.zoomLevel < 0.3) increment = 5;
      else if (this.zoomLevel < 0.5) increment = 2;
      else if (this.zoomLevel > 2) increment = 0.5;
      else if (this.zoomLevel > 4) increment = 0.25;
      
      const [, canvasHeightInches] = this.selectedSize.split('x').map(Number);
      const extraMargin = 200;
      const startInch = Math.floor((scrollTop - extraMargin) / pixelsPerInch / increment) * increment;
      const endInch = Math.ceil((scrollTop + height + extraMargin) / pixelsPerInch / increment) * increment;
      
      const maxInch = Math.max(endInch, canvasHeightInches + 3);
      
      ctx.fillStyle = '#374151';
      ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      for (let inch = startInch; inch <= maxInch; inch += increment) {
        if (inch < 0) continue;
        
        const y = (inch * pixelsPerInch) - scrollTop;
        if (y < -200 || y > height + 200) continue;
        
        ctx.strokeStyle = '#6b7280';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(width - 12, y);
        ctx.lineTo(width - 1, y);
        ctx.stroke();
        
        if (inch % 1 === 0 && y > 15 && y < height - 15) {
          ctx.save();
          ctx.translate(10, y);
          ctx.rotate(-Math.PI / 2);
          
          if (inch === canvasHeightInches) {
            ctx.fillStyle = '#3b82f6';
            ctx.font = 'bold 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
          } else {
            ctx.fillStyle = '#374151';
            ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
          }
          
          ctx.fillText(inch.toString(), 0, 0);
          ctx.restore();
        }
        
        if (increment <= 1 && this.zoomLevel > 0.5) {
          const halfY = ((inch + 0.5) * pixelsPerInch) - scrollTop;
          if (halfY > 0 && halfY < height) {
            ctx.strokeStyle = '#9ca3af';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(width - 6, halfY);
            ctx.lineTo(width - 1, halfY);
            ctx.stroke();
          }
        }
      }
      
      const canvasMargin = 50;
      const canvasStartY = (canvasMargin * this.zoomLevel) - scrollTop;
      const canvasEndY = canvasStartY + (this.canvasHeight * this.zoomLevel);
      
      if (canvasStartY < height && canvasEndY > 0) {
        ctx.fillStyle = 'rgba(59, 130, 246, 0.08)';
        ctx.fillRect(0, Math.max(0, canvasStartY), width, Math.min(height, canvasEndY) - Math.max(0, canvasStartY));
        
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 2;
        
        if (canvasStartY >= -2 && canvasStartY <= height + 2) {
          ctx.beginPath();
          ctx.moveTo(0, Math.round(canvasStartY));
          ctx.lineTo(width, Math.round(canvasStartY));
          ctx.stroke();
        }
        
        if (canvasEndY >= -2 && canvasEndY <= height + 2) {
          ctx.beginPath();
          ctx.moveTo(0, Math.round(canvasEndY));
          ctx.lineTo(width, Math.round(canvasEndY));
          ctx.stroke();
        }
      }
    },

    handleResize() {
      this.checkDevice();
      this.updateRulerSizes();
      if (this.isMobile) {
        this.closeMobileSidebars();
      }
    },

    redrawCanvas() {
      if (!this.ctx) return;
      
      this.ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
      
      this.drawBackground();
      
      if (this.showGrid) {
        this.drawGrid();
      }

      if (this.showSafeZone) {
        this.drawSafeZone();
      }

      if (this.imagesToDraw.length > 0) {
        this.drawImages();
      }
    },

    drawBackground() {
      const backgroundColors = {
        'white': '#ffffff',
        'black': '#000000',
        'gray': '#808080',
        'red': '#ff0000',
        'green': '#00ff00',
        'blue': '#0000ff',
        'transparent': null
      };

      if (this.backgroundType === 'transparent') {
        this.ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
      } else {
        this.ctx.fillStyle = backgroundColors[this.backgroundType] || '#ffffff';
        this.ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);
      }

      if (this.zoomLevel > 0.3 && this.backgroundType !== 'transparent') {
        const size = Math.max(20, 20 / this.zoomLevel);
        
        let patternColor = '#f8f8f8';
        if (this.backgroundType === 'black') patternColor = '#333333';
        else if (this.backgroundType === 'gray') patternColor = '#909090';
        else if (this.backgroundType === 'red') patternColor = '#ff3333';
        else if (this.backgroundType === 'green') patternColor = '#33ff33';
        else if (this.backgroundType === 'blue') patternColor = '#3333ff';
        
        this.ctx.fillStyle = patternColor;
        
        const stepsX = Math.ceil(this.canvasWidth / (size * 2));
        const stepsY = Math.ceil(this.canvasHeight / (size * 2));
        
        for (let i = 0; i < stepsX; i++) {
          for (let j = 0; j < stepsY; j++) {
            const x = i * size * 2;
            const y = j * size * 2;
            this.ctx.fillRect(x, y, size, size);
            this.ctx.fillRect(x + size, y + size, size, size);
          }
        }
      }
    },

    drawSafeZone() {
      const safeMarginPixels = this.safeZoneMargin * this.canvasDPI;
      
      this.ctx.save();
      
      this.ctx.strokeStyle = '#dc2626';
      this.ctx.lineWidth = 3;
      this.ctx.setLineDash([]);
      
      this.ctx.strokeRect(
        safeMarginPixels,
        safeMarginPixels,
        this.canvasWidth - (safeMarginPixels * 2),
        this.canvasHeight - (safeMarginPixels * 2)
      );
      
      this.ctx.fillStyle = '#dc2626';
      this.ctx.font = 'bold 12px Arial';
      this.ctx.textAlign = 'left';
      
      this.ctx.fillText('SAFE ZONE', safeMarginPixels + 10, safeMarginPixels + 20);
      
      if (this.zoomLevel > 0.5) {
        this.ctx.font = '10px Arial';
        this.ctx.fillText(`${this.safeZoneMargin}" margin`, safeMarginPixels + 10, safeMarginPixels + 35);
        
        const cornerSize = 30;
        this.ctx.strokeStyle = '#dc2626';
        this.ctx.lineWidth = 2;
        
        this.ctx.beginPath();
        this.ctx.moveTo(safeMarginPixels, safeMarginPixels + cornerSize);
        this.ctx.lineTo(safeMarginPixels, safeMarginPixels);
        this.ctx.lineTo(safeMarginPixels + cornerSize, safeMarginPixels);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.moveTo(this.canvasWidth - safeMarginPixels - cornerSize, safeMarginPixels);
        this.ctx.lineTo(this.canvasWidth - safeMarginPixels, safeMarginPixels);
        this.ctx.lineTo(this.canvasWidth - safeMarginPixels, safeMarginPixels + cornerSize);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.moveTo(safeMarginPixels, this.canvasHeight - safeMarginPixels - cornerSize);
        this.ctx.lineTo(safeMarginPixels, this.canvasHeight - safeMarginPixels);
        this.ctx.lineTo(safeMarginPixels + cornerSize, this.canvasHeight - safeMarginPixels);
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.moveTo(this.canvasWidth - safeMarginPixels - cornerSize, this.canvasHeight - safeMarginPixels);
        this.ctx.lineTo(this.canvasWidth - safeMarginPixels, this.canvasHeight - safeMarginPixels);
        this.ctx.lineTo(this.canvasWidth - safeMarginPixels, this.canvasHeight - safeMarginPixels - cornerSize);
        this.ctx.stroke();
      }
      
      this.ctx.restore();
    },

    drawGrid() {
      if (this.zoomLevel < 0.2) return;
      
      this.ctx.strokeStyle = '#e0e0e0';
      this.ctx.lineWidth = 1;
      const pixelsPerInch = this.canvasDPI;

      this.ctx.beginPath();
      
      for (let x = 0; x <= this.canvasWidth; x += pixelsPerInch) {
        this.ctx.moveTo(x, 0);
        this.ctx.lineTo(x, this.canvasHeight);
      }

      for (let y = 0; y <= this.canvasHeight; y += pixelsPerInch) {
        this.ctx.moveTo(0, y);
        this.ctx.lineTo(this.canvasWidth, y);
      }
      
      this.ctx.stroke();
    },
    
    drawImages() {
      const sortedImages = [...this.imagesToDraw].sort((a, b) => {
        if (this.selectedObject && a.id === this.selectedObject.id) return 1;
        if (this.selectedObject && b.id === this.selectedObject.id) return -1;
        return 0;
      });
      
      sortedImages.forEach(imgData => {
        this.drawSingleImage(imgData);
      });
    },
    
    drawSingleImage(imgData) {
      this.ctx.save();
      
      const centerX = imgData.x + imgData.width / 2;
      const centerY = imgData.y + imgData.height / 2;
      
      this.ctx.translate(centerX, centerY);
      this.ctx.rotate(imgData.rotation || 0);

      let scaleX = imgData.flippedX ? -1 : 1;
      let scaleY = imgData.flippedY ? -1 : 1;
      this.ctx.scale(scaleX, scaleY);
      
      this.ctx.drawImage(
        imgData.imgElement, 
        -imgData.width / 2, 
        -imgData.height / 2, 
        imgData.width, 
        imgData.height
      );
      
      this.ctx.restore();

      if (this.selectedObject && this.selectedObject.id === imgData.id) {
        this.drawSelectionOutline(imgData);
      }
    },

    getResolutionColor(imgData) {
      if (!imgData.originalWidth || imgData.width === 0) {
        return '#6b7280';
      }

      const dpi = (imgData.originalWidth / (imgData.width / this.canvasDPI));

        if (dpi >= 300) return '#22c55e';  // Verde - Optimal Resolution
        if (dpi >= 150) return '#eab308';  // Amarillo - Good Resolution  
        if (dpi >= 72) return '#f97316';   // Naranja - Bad Resolution
        if (dpi >= 50) return '#ef4444';   // Rojo - Terrible Resolution
        return '#7c2d12';                  // Rojo oscuro - Minimum Resolution
    },

    drawSelectionOutline(imgData) {
      this.ctx.save();
      const centerX = imgData.x + imgData.width / 2;
      const centerY = imgData.y + imgData.height / 2;

      this.ctx.translate(centerX, centerY);
      this.ctx.rotate(imgData.rotation || 0);
      
      const resolutionColor = this.getResolutionColor(imgData);
      
      this.ctx.strokeStyle = resolutionColor;
      this.ctx.lineWidth = Math.max(5, 5 / this.zoomLevel);
      this.ctx.strokeRect(-imgData.width / 2, -imgData.height / 2, imgData.width, imgData.height);
      
      if (this.zoomLevel > 0.4) {
        const dpi = imgData.isVector ? 'Vector' : Math.round(imgData.originalWidth / (imgData.width / this.canvasDPI));
        const fontSize = Math.max(12, 12 / this.zoomLevel);
        
        this.ctx.fillStyle = resolutionColor;
        this.ctx.font = `bold ${fontSize}px Arial`;
        this.ctx.textAlign = 'left';
        this.ctx.textBaseline = 'top';
        
        const text = imgData.isVector ? 'VECTOR' : `${dpi} DPI`;
        const textWidth = this.ctx.measureText(text).width;
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(-imgData.width / 2, -imgData.height / 2, textWidth + 8, fontSize + 6);
        
        this.ctx.fillStyle = 'white';
        this.ctx.fillText(text, -imgData.width / 2 + 4, -imgData.height / 2 + 3);
      }
      
      this.drawSelectionHandles(imgData);
      
      this.ctx.restore();
    },
    
    drawSelectionHandles(imgData) {
      const handleSize = Math.max(12, 12 / this.zoomLevel);
      
      this.handles.forEach(handle => {
        const { x, y } = this.getHandlePosition(imgData, handle, true); 
        
        this.ctx.fillStyle = 'white'; 
        this.ctx.strokeStyle = this.getResolutionColor(imgData);
        this.ctx.lineWidth = Math.max(3, 3 / this.zoomLevel);

        if (handle === 'rot') {
          this.ctx.beginPath();
          this.ctx.moveTo(0, -imgData.height / 2);
          this.ctx.lineTo(x, y);
          this.ctx.stroke();
          
          this.ctx.beginPath();
          this.ctx.arc(x, y, handleSize / 2, 0, 2 * Math.PI);
          this.ctx.fill();
          this.ctx.stroke();
        } else {
          this.ctx.fillRect(x - handleSize / 2, y - handleSize / 2, handleSize, handleSize);
          this.ctx.strokeRect(x - handleSize / 2, y - handleSize / 2, handleSize, handleSize);
        }
      });
    },

    // ========================================
    // MANEJO DE ARCHIVOS Y DPI
    // ========================================

    handleFileDrop(e) {
      e.preventDefault();
      const files = Array.from(e.dataTransfer.files);
      this.processFiles(files);
    },

    triggerFileInput() {
      this.$refs.fileInput.click();
    },

    handleFileSelect(e) {
      const files = Array.from(e.target.files);
      this.processFiles(files);
      e.target.value = '';
    },

    
    
    processImageData(data) {
      const { img, imageSrc, fileName, originalWidth, originalHeight, imageDPI } = data;

      // =================================================================
      // ✅ LÓGICA DE ESCALADO BASADA EN EL NUEVO ANCHO DE 22.5"
      // =================================================================
      
      // 1. Calcular el tamaño físico REAL de la imagen en pulgadas según sus metadatos
      const width_in = originalWidth / imageDPI;
      const height_in = originalHeight / imageDPI;

      // 2. Limitar al área imprimible de 22.5 pulgadas de ancho
      const maxPrintWidth_in = 22.5; // <-- Cambiado de 23 a 22.5
      let displayW_in = width_in;
      let displayH_in = height_in;

      // Si la imagen es más ancha que el lienzo de 22.5", la escalamos proporcionalmente
      if (displayW_in > maxPrintWidth_in) {
        const scale = maxPrintWidth_in / displayW_in;
        displayW_in *= scale;
        displayH_in *= scale;
      }
      
      // 3. Convertir las pulgadas finales a los píxeles de TU lienzo de trabajo (96 DPI interno)
      const canvasWidthPx = displayW_in * this.canvasDPI;
      const canvasHeightPx = displayH_in * this.canvasDPI;
      
      // =================================================================

      const padding = 20;
      const x = padding;
      const y = padding;

      const imgData = {
        id: Date.now() + Math.random(),
        name: fileName,
        x: x,
        y: y,
        width: canvasWidthPx,      // Usamos el ancho ajustado al límite de 22.5"
        height: canvasHeightPx,     // Usamos el alto proporcional
        src: imageSrc,
        imgElement: img,
        rotation: 0,
        originalWidth: originalWidth,
        originalHeight: originalHeight,
        originalDPI: imageDPI,      
        realWidthInches: width_in,  
        realHeightInches: height_in,
        flippedX: false,
        flippedY: false,
        isVector: false
      };

      this.imagesToDraw.push(imgData);
      this.uploadedImages.push({
        id: imgData.id,
        name: fileName,
        dpi: imageDPI,
        realSize: `${displayW_in.toFixed(2)}" × ${displayH_in.toFixed(2)}"`,
        pixelSize: `${originalWidth} × ${originalHeight}px`
      });

      this.saveState('add_image');
      this.scheduleRedraw();
    },


        async processFiles(files) {
      for (const file of files) {
        if (file.type.startsWith('image/')) {
          // Ya no usamos FileReader aquí, pasamos el archivo directamente
          // para poder leer sus metadatos de DPI.
          await this.addImageToCanvas(file);
        }
      }
    },

    // REEMPLAZA ESTA FUNCIÓN
    async addImageToCanvas(file) {
      const imageSrc = URL.createObjectURL(file);
      const fileName = file.name;

      const img = new Image();
      img.onload = async () => {
        const originalWidth = img.naturalWidth;
        const originalHeight = img.naturalHeight;

        // ✅ AJUSTE REALIZADO: La llamada ahora solo necesita el 'file'.
        const imageDPI = await this.getSourceDPI(file);
        
        this.currentImageDpi = imageDPI;
        this.pendingImageData = {
          img,
          imageSrc,
          fileName,
          originalWidth,
          originalHeight,
          imageDPI
        };
        this.showDpiWarning = true;
      };
      img.src = imageSrc;
    },

    // ========================================
    // MODAL DPI
    // ========================================
    
    closeDpiWarning() {
      this.showDpiWarning = false;
      this.pendingImageData = null;
      this.currentImageDpi = 0;
    },
    
    continueWithImage() {
      if (this.pendingImageData) {
        this.processImageData(this.pendingImageData);
        this.closeDpiWarning();
      }
    },
    
    getModalTitle() {
      if (this.currentImageDpi >= 300) return 'Optimal Quality Detected';
      if (this.currentImageDpi >= 150) return 'Good Quality Detected';
      if (this.currentImageDpi >= 72) return 'Bad Resolution Warning';
      if (this.currentImageDpi >= 50) return 'Terrible Resolution Warning';
      return 'Minimum Resolution Critical Warning';
    },
    
    getModalDescription() {
      if (this.currentImageDpi >= 300) {
        return 'Excellent! This image has optimal resolution for professional printing. The detected DPI ensures crisp, clear output at any size.';
      }
      if (this.currentImageDpi >= 150) {
        return 'Good quality detected. This image has good resolution for most printing applications and will produce satisfactory results.';
      }
      if (this.currentImageDpi >= 72) {
        return 'This image has bad resolution that may not guarantee optimal printing quality. While usable, you may notice some quality issues when printed at larger sizes.';
      }
      if (this.currentImageDpi >= 50) {
        return 'Warning: This image has terrible resolution that will result in poor print quality. The image will appear pixelated or blurry when printed.';
      }
      return 'Critical Warning: This image has minimum resolution that will result in extremely poor print quality. The image will be heavily pixelated and unprofessional. Strongly consider using a higher resolution version.';
    },
    
    getModalHeaderClass() {
        if (this.currentImageDpi >= 300) return 'header-optimal';
        if (this.currentImageDpi >= 150) return 'header-good';
        if (this.currentImageDpi >= 72) return 'header-bad';
        if (this.currentImageDpi >= 50) return 'header-terrible';
        return 'header-minimum';
    },
    
    getIconClass() {
        if (this.currentImageDpi >= 300) return 'icon-optimal';
        if (this.currentImageDpi >= 150) return 'icon-good';
        if (this.currentImageDpi >= 72) return 'icon-bad';
        if (this.currentImageDpi >= 50) return 'icon-terrible';
        return 'icon-minimum';
    },
    
    getIconType() {
      if (this.currentImageDpi >= 300) return 'fas fa-check-circle';
      if (this.currentImageDpi >= 150) return 'fas fa-thumbs-up';
      if (this.currentImageDpi >= 72) return 'fas fa-exclamation-triangle';
      if (this.currentImageDpi >= 50) return 'fas fa-times-circle';
      return 'fas fa-ban'

    },
    
    getContinueButtonText() {
        if (this.currentImageDpi >= 150) return 'Add Image';
        if (this.currentImageDpi >= 50) return 'Continue Anyway';
        return 'Force Continue';
    },
    
    getDpiStatusClass() {
      if (this.currentImageDpi >= 300) return 'status-optimal';
      if (this.currentImageDpi >= 150) return 'status-good';
      if (this.currentImageDpi >= 72) return 'status-bad';
      if (this.currentImageDpi >= 50) return 'status-terrible';
      return 'status-minimum';
    },
    
    getDpiStatusText() {
        if (this.currentImageDpi >= 300) return 'Optimal Quality';
        if (this.currentImageDpi >= 150) return 'Good Quality';
        if (this.currentImageDpi >= 72) return 'Bad Quality';
        if (this.currentImageDpi >= 50) return 'Terrible Quality';
        return 'Minimum Quality';
    },

    // ========================================
    // INTERACCIONES DEL CANVAS
    // ========================================

    startDrag(e) {
      this.hideContextMenu();
      this.hideAllPanels();
      
      const rect = this.$refs.mainCanvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / this.zoomLevel;
      const y = (e.clientY - rect.top) / this.zoomLevel;
      
      if (this.panMode) {
        this.isPanning = true;
        this.panStart = { x: e.clientX, y: e.clientY };
        const canvas = this.$refs.mainCanvas;
        if (canvas) canvas.style.cursor = 'grabbing';
        return;
      }
      
      this.activeHandle = null;
      this.isResizing = false;
      this.isRotating = false;

      if (this.selectedObject) {
        this.activeHandle = this.getHandleAtPosition(x, y, this.selectedObject);
        if (this.activeHandle) {
          if (this.activeHandle === 'rot') {
            this.isRotating = true;
          } else {
            this.isResizing = true;
          }
          this.initialDrag = {
            x: this.selectedObject.x,
            y: this.selectedObject.y,
            width: this.selectedObject.width,
            height: this.selectedObject.height,
            rotation: this.selectedObject.rotation || 0
          };
          this.dragStart = { x, y };
          return;
        }
      }
      
      if (e.button === 0) {
        const targetObject = this.imagesToDraw.find(img => this.isPointInObject(x, y, img));
        if (targetObject) {
          this.selectedObject = targetObject;
          this.isDragging = true;
          this.dragStart = { x: x, y: y };
          this.saveState('move_start');
        } else {
          this.isDragging = false;
          this.selectedObject = null;
        }
      } else {
        this.isDragging = false;
        this.selectedObject = null;
      }
      this.scheduleRedraw();
    },

    drag(e) {
      if (this.isPanning) {
        const deltaX = e.clientX - this.panStart.x;
        const deltaY = e.clientY - this.panStart.y;
        
        const scrollArea = this.$refs.scrollArea;
        if (scrollArea) {
          scrollArea.scrollLeft -= deltaX;
          scrollArea.scrollTop -= deltaY;
          this.updateRulers(); // Las reglas se actualizan con el scroll
        }
        
        this.panStart = { x: e.clientX, y: e.clientY };
        return;
      }
      
      if (!this.isDragging && !this.isResizing && !this.isRotating) return;
      e.preventDefault();
      
      const rect = this.$refs.mainCanvas.getBoundingClientRect();
      const currentX = (e.clientX - rect.left) / this.zoomLevel;
      const currentY = (e.clientY - rect.top) / this.zoomLevel;

      if (this.isDragging) {
        const deltaX = currentX - this.dragStart.x;
        const deltaY = currentY - this.dragStart.y;
        this.selectedObject.x += deltaX;
        this.selectedObject.y += deltaY;
        this.dragStart = { x: currentX, y: currentY };
      } else if (this.isResizing) {
        this.resizeObject(currentX, currentY);
      } else if (this.isRotating) {
        const centerX = this.selectedObject.x + this.selectedObject.width / 2;
        const centerY = this.selectedObject.y + this.selectedObject.height / 2;
        const currentAngle = Math.atan2(currentY - centerY, currentX - centerX);
        this.selectedObject.rotation = currentAngle + Math.PI / 2;
      }

      // En lugar de llamar directamente a redrawCanvas, usamos el scheduler
      this.scheduleRedraw();
    },

    endDrag() {
        if (this.isPanning) {
          this.isPanning = false;
          const canvas = this.$refs.mainCanvas;
          if (canvas) canvas.style.cursor = this.panMode ? 'grab' : 'crosshair';
          return;
        }
        
        let actionType = 'general';
        if (this.isDragging) actionType = 'move';
        else if (this.isResizing) actionType = 'resize';
        else if (this.isRotating) actionType = 'rotate';
        
        if (this.isDragging || this.isResizing || this.isRotating) {
          this.saveState(actionType);
        }
        
        this.isDragging = false;
        this.isResizing = false;
        this.isRotating = false;
        this.activeHandle = null;
        this.initialDrag = { x: 0, y: 0, width: 0, height: 0, rotation: 0 };
        this.dragStart = { x: 0, y: 0 };
        
        const canvas = this.$refs.mainCanvas;
        if (canvas) {
          canvas.style.cursor = this.panMode ? 'grab' : 'crosshair';
        }
        
        this.scheduleRedraw();
      },
    updateCursor(x, y) {
      if (!this.selectedObject) {
        this.$refs.mainCanvas.style.cursor = 'crosshair';
        return;
      }

      const handle = this.getHandleAtPosition(x, y, this.selectedObject);
      if (handle) {
        const cursors = {
          'tl': 'nwse-resize', 'br': 'nwse-resize',
          'tr': 'nesw-resize', 'bl': 'nesw-resize',
          'tm': 'ns-resize', 'bm': 'ns-resize',
          'ml': 'ew-resize', 'mr': 'ew-resize',
          'rot': 'grabbing'
        };
        this.$refs.mainCanvas.style.cursor = cursors[handle] || 'default';
      } else if (this.isPointInObject(x, y, this.selectedObject)) {
        this.$refs.mainCanvas.style.cursor = 'grab';
      } else {
        this.$refs.mainCanvas.style.cursor = 'crosshair';
      }
    },

    isPointInObject(x, y, object) {
      const rotation = object.rotation || 0;
      const centerX = object.x + object.width / 2;
      const centerY = object.y + object.height / 2;

      const rotatedX = Math.cos(-rotation) * (x - centerX) - Math.sin(-rotation) * (y - centerY) + centerX;
      const rotatedY = Math.sin(-rotation) * (x - centerX) + Math.cos(-rotation) * (y - centerY) + centerY;

      return rotatedX >= object.x && rotatedX <= object.x + object.width &&
             rotatedY >= object.y && rotatedY <= object.y + object.height;
    },

    getHandleAtPosition(x, y, object) {
      const detectionSize = Math.max(16, 16 / this.zoomLevel);
      
      for (const handle of this.handles) {
        const { x: hx, y: hy } = this.getHandlePosition(object, handle);
        const dist = Math.sqrt((x - hx) ** 2 + (y - hy) ** 2);
        if (dist <= detectionSize) {
          return handle;
        }
      }
      return null;
    },

    getHandlePosition(object, handle, relative = false) {
      const { x, y, width, height, rotation } = object;
      
      let handleX, handleY;
      const offset = 40;

      const positions = {
        'tl': [x, y], 'tm': [x + width / 2, y], 'tr': [x + width, y],
        'ml': [x, y + height / 2], 'mr': [x + width, y + height / 2],
        'bl': [x, y + height], 'bm': [x + width / 2, y + height], 'br': [x + width, y + height],
        'rot': [x + width / 2, y - offset]
      };
      
      [handleX, handleY] = positions[handle] || [0, 0];
      
      if (relative) {
        return { 
          x: handleX - (x + width / 2), 
          y: handleY - (y + height / 2) 
        };
      } else {
        const centerX = x + width / 2;
        const centerY = y + height / 2;
        const rotatedX = Math.cos(rotation) * (handleX - centerX) - Math.sin(rotation) * (handleY - centerY) + centerX;
        const rotatedY = Math.sin(rotation) * (handleX - centerX) + Math.cos(rotation) * (handleY - centerY) + centerY;
        return { x: rotatedX, y: rotatedY };
      }
    },

    resizeObject(currentX, currentY) {
      if (!this.selectedObject || !this.activeHandle) return;
    
      const { x, y, width, height, rotation } = this.initialDrag;
      const centerX = x + width / 2;
      const centerY = y + height / 2;
      
      const rotatedCurrentX = Math.cos(-rotation) * (currentX - centerX) - Math.sin(-rotation) * (currentY - centerY) + centerX;
      const rotatedCurrentY = Math.sin(-rotation) * (currentX - centerX) + Math.cos(-rotation) * (currentY - centerY) + centerY;

      let newX = x;
      let newY = y;
      let newWidth = rotatedCurrentX - x;
      let newHeight = rotatedCurrentY - y;
      const minSize = 20;

      const resizeOperations = {
        'tl': () => { newX = rotatedCurrentX; newY = rotatedCurrentY; newWidth = width + (x - newX); newHeight = height + (y - newY); },
        'tm': () => { newY = rotatedCurrentY; newWidth = width; newHeight = height + (y - newY); },
        'tr': () => { newY = rotatedCurrentY; newHeight = height + (y - newY); },
        'ml': () => { newX = rotatedCurrentX; newWidth = width + (x - newX); newHeight = height; },
        'mr': () => { newX = x; newWidth = rotatedCurrentX - x; newHeight = height; },
        'bl': () => { newX = rotatedCurrentX; newWidth = width + (x - newX); newHeight = rotatedCurrentY - y; },
        'bm': () => { newX = x; newWidth = width; newHeight = rotatedCurrentY - y; },
        'br': () => { /* default values already set */ }
      };
      
      if (resizeOperations[this.activeHandle]) {
        resizeOperations[this.activeHandle]();
      }
      
      if (['tl', 'tr', 'bl', 'br'].includes(this.activeHandle)) {
        const aspectRatio = this.initialDrag.width / this.initialDrag.height;
        if (newWidth / newHeight > aspectRatio) {
          newWidth = newHeight * aspectRatio;
        } else {
          newHeight = newWidth / aspectRatio;
        }

        const adjustments = {
          'tl': () => { newX = this.initialDrag.x + this.initialDrag.width - newWidth; newY = this.initialDrag.y + this.initialDrag.height - newHeight; },
          'tr': () => { newY = this.initialDrag.y + this.initialDrag.height - newHeight; },
          'bl': () => { newX = this.initialDrag.x + this.initialDrag.width - newWidth; }
        };
        
        if (adjustments[this.activeHandle]) {
          adjustments[this.activeHandle]();
        }
      }

      if (newWidth > minSize && newHeight > minSize) {
        Object.assign(this.selectedObject, { x: newX, y: newY, width: newWidth, height: newHeight });
      }
    },

    // ========================================
    // MENÚ CONTEXTUAL
    // ========================================

    showContextMenu(e) {
      e.preventDefault();
      const rect = this.$refs.mainCanvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / this.zoomLevel;
      const y = (e.clientY - rect.top) / this.zoomLevel;
      
      const targetObject = this.imagesToDraw.find(img => this.isPointInObject(x, y, img));
      
      if (targetObject) {
        this.selectedObject = targetObject;
        this.isContextMenuVisible = true;
        
        let menuX = e.clientX;
        let menuY = e.clientY;
        
        const menuWidth = 200;
        const menuHeight = 400;
        
        if (menuX + menuWidth > window.innerWidth) {
          menuX = window.innerWidth - menuWidth - 10;
        }
        
        if (menuY + menuHeight > window.innerHeight) {
          menuY = window.innerHeight - menuHeight - 10;
        }
        
        this.contextMenuPosition = {
          top: `${menuY}px`,
          left: `${menuX}px`,
        };
      } else {
        this.selectedObject = null;
        this.hideContextMenu();
      }
      this.scheduleRedraw();
    },

    hideContextMenu() {
      this.isContextMenuVisible = false;
      this.showAutofill = false;
    },

    flipVertical() {
      if (this.selectedObject) {
        this.selectedObject.flippedY = !this.selectedObject.flippedY;
        this.saveState('flip_vertical');
        this.scheduleRedraw();
      }
      this.hideContextMenu();
    },

    flipHorizontal() {
      if (this.selectedObject) {
        this.selectedObject.flippedX = !this.selectedObject.flippedX;
        this.saveState('flip_horizontal');
        this.scheduleRedraw();
      }
      this.hideContextMenu();
    },

    rotate90Clockwise() {
      if (this.selectedObject) {
        this.selectedObject.rotation = (this.selectedObject.rotation || 0) + Math.PI / 2;
        this.saveState('rotate_90_cw');
        this.scheduleRedraw();
      }
      this.hideContextMenu();
    },

    rotate90AntiClockwise() {
      if (this.selectedObject) {
        this.selectedObject.rotation = (this.selectedObject.rotation || 0) - Math.PI / 2;
        this.saveState('rotate_90_ccw');
        this.scheduleRedraw();
      }
      this.hideContextMenu();
    },
    
    duplicateSelectedObject() {
      if (!this.selectedObject) {
        this.showErrorMessage('No object selected to duplicate');
        return;
      }

      const original = this.selectedObject;
      const gap = 15; // Espacio de separación
      
      // Calculamos la nueva posición a la derecha
      let newX = original.x + original.width + gap;
      let newY = original.y;

      // Si se sale del ancho del canvas, lo bajamos a la siguiente "fila"
      if (newX + original.width > this.canvasWidth) {
        newX = gap; 
        newY = original.y + original.height + gap;
      }

      const newObject = {
        ...original,
        id: Date.now() + Math.random(),
        x: newX,
        y: newY,
      };

      this.imagesToDraw.push(newObject);
      this.uploadedImages.push({
        id: newObject.id,
        name: `${newObject.name} (Copy)`,
        dpi: newObject.originalDPI || 'Vector',
        realSize: newObject.isVector ? 'Scalable' : `${newObject.realWidthInches?.toFixed(2) || 'N/A'}" × ${newObject.realHeightInches?.toFixed(2) || 'N/A'}"`,
        pixelSize: newObject.isVector ? 'SVG Vector' : `${newObject.originalWidth || 'N/A'} × ${newObject.originalHeight || 'N/A'}px`
      });
      
      // Seleccionamos el nuevo para que el siguiente duplicado se base en este
      this.selectedObject = newObject; 
      this.saveState('duplicate');
      this.scheduleRedraw();
      this.hideContextMenu();
    }, // <--- ¡ASEGÚRATE DE QUE ESTA COMA ESTÉ AQUÍ!

    deleteSelectedObject() {
      if (this.selectedObject) {
        const index = this.imagesToDraw.findIndex(obj => obj.id === this.selectedObject.id);
        if (index > -1) {
          this.imagesToDraw.splice(index, 1);
          const uploadedIndex = this.uploadedImages.findIndex(obj => obj.id === this.selectedObject.id);
          if (uploadedIndex > -1) {
            this.uploadedImages.splice(uploadedIndex, 1);
          }
          this.selectedObject = null;
          this.saveState('delete');
          this.scheduleRedraw();
        }
      }
      this.hideContextMenu();
    },

    showAutofillMenu(e) {
      if (!this.selectedObject) return;
      
      if (e) e.stopPropagation();
      this.showAutofill = true;
      this.isContextMenuVisible = false;
    },

    confirmAutofill() {
      if (!this.selectedObject || this.autofillCopies < 1) return;

      const original = this.selectedObject;
      const gapPixels = this.autofillGap * this.canvasDPI;
      const newObjects = [];

      const spaceRight = this.canvasWidth - (original.x + original.width);
      const spaceDown = this.canvasHeight - (original.y + original.height);
      
      const spaceNeededHorizontal = (this.autofillCopies - 1) * (original.width + gapPixels);
      
      let direction = 'vertical';
      if (this.autofillDirection === 'horizontal') {
        direction = 'horizontal';
      } else if (this.autofillDirection === 'vertical') {
        direction = 'vertical';
      } else if (this.autofillDirection === 'auto') {
        if (spaceRight > spaceDown && spaceNeededHorizontal <= spaceRight) {
          direction = 'horizontal';
        }
      }
      
      for (let i = 1; i < this.autofillCopies; i++) {
        let newX, newY;
        
        if (direction === 'horizontal') {
          newX = original.x + i * (original.width + gapPixels);
          newY = original.y;
        } else {
          newX = original.x;
          newY = original.y + i * (original.height + gapPixels);
        }
        
        if (newX + original.width <= this.canvasWidth && 
            newY + original.height <= this.canvasHeight) {
          
          const newObject = {
            ...original,
            id: Date.now() + Math.random() + i,
            x: newX,
            y: newY,
          };
          
          newObjects.push(newObject);
          this.imagesToDraw.push(newObject);
          this.uploadedImages.push({
            id: newObject.id,
            name: `${newObject.name} (Copy ${i})`,
            dpi: newObject.originalDPI || 'Vector',
            realSize: newObject.isVector ? 'Scalable' : `${newObject.realWidthInches.toFixed(2)}" × ${newObject.realHeightInches.toFixed(2)}"`,
            pixelSize: newObject.isVector ? 'SVG Vector' : `${newObject.originalWidth} × ${newObject.originalHeight}px`
          });
        }
      }

      this.saveState('autofill');
      this.scheduleRedraw();
      this.hideContextMenu();
    },

    handleKeyDown(e) {
      // Prevenir que los atajos funcionen cuando hay inputs activos
      const activeElement = document.activeElement;
      const isInputActive = activeElement && (
        activeElement.tagName === 'INPUT' || 
        activeElement.tagName === 'TEXTAREA' || 
        activeElement.isContentEditable
      );

      if (isInputActive) return;

      // DELETE o BACKSPACE - Eliminar objeto seleccionado
      if (this.selectedObject && (e.key === 'Delete' || e.key === 'Backspace')) {
        e.preventDefault();
        this.deleteSelectedObject();
        return;
      }
      
      // ATAJOS CON CTRL/CMD
      if (e.ctrlKey || e.metaKey) {
        switch(e.key.toLowerCase()) {
          case 'z':
            e.preventDefault();
            if (e.shiftKey) {
              this.redo(); // Ctrl+Shift+Z = Redo
            } else {
              this.undo(); // Ctrl+Z = Undo
            }
            break;
            
          case 'y':
            e.preventDefault();
            this.redo(); // Ctrl+Y = Redo alternativo
            break;
            
          case 'c':
            e.preventDefault();
            this.copySelectedObject(); // Ctrl+C = Copiar
            break;
            
          case 'v':
            e.preventDefault();
            this.pasteObject(); // Ctrl+V = Pegar
            break;
            
          case 'd':
            e.preventDefault();
            this.duplicateSelectedObject(); // Ctrl+D = Duplicar
            break;

          case 'a':
            e.preventDefault();
            this.selectAllObjects(); // Ctrl+A = Seleccionar todo
            break;

          case 's':
            e.preventDefault();
            this.showExportModal = true; // Ctrl+S = Guardar/Exportar
            break;
        }
      }

      // TECLAS INDIVIDUALES
      switch(e.key) {
        case 'Escape':
          // ESC - Deseleccionar y cerrar paneles
          this.selectedObject = null;
          this.hideAllPanels();
          this.hideContextMenu();
          this.scheduleRedraw();
          break;
          
        case 'h':
          // H - Toggle hand tool
          if (!isInputActive) {
            this.togglePanMode();
          }
          break;
      }
    },

    // ========================================
    // FUNCIONES CLIPBOARD (COPIAR/PEGAR)
    // ========================================

    copySelectedObject() {
      if (!this.selectedObject) {
        this.showErrorMessage('No object selected to copy');
        return;
      }

      // Crear copia profunda del objeto seleccionado
      this.clipboardData = {
        ...this.selectedObject,
        // Limpiar propiedades que no se deben copiar
        id: null,
        imgElement: this.selectedObject.imgElement, // Mantener referencia a la imagen
      };

      console.log('Object copied to clipboard:', this.clipboardData.name);
      this.showSuccessMessage(`"${this.selectedObject.name}" copied to clipboard`);
    },

    async pasteObject() {
      if (!this.clipboardData) {
        this.showErrorMessage('Nothing to paste. Copy an object first with Ctrl+C');
        return;
      }

      const gap = 15; // Espacio entre imágenes
      // Usamos el objeto seleccionado como referencia, o el del portapapeles si no hay nada
      const referenceObj = this.selectedObject || this.clipboardData;
      
      let newX = referenceObj.x + referenceObj.width + gap;
      let newY = referenceObj.y;

      // Si no cabe a la derecha, saltar abajo
      if (newX + referenceObj.width > this.canvasWidth) {
        // CORRECCIÓN: En lugar de usar 'gap', usamos el X exacto de la primera imagen que se copió
        newX = this.clipboardData.x; 
        newY = referenceObj.y + referenceObj.height + gap;
      }

      // Si se sale por abajo, lo centramos para no perderlo de vista
      if (newY + referenceObj.height > this.canvasHeight) {
        newX = (this.canvasWidth - referenceObj.width) / 2;
        newY = (this.canvasHeight - referenceObj.height) / 2;
      }

      const newObject = {
        ...this.clipboardData,
        id: Date.now() + Math.random(),
        x: Math.max(0, newX),
        y: Math.max(0, newY),
        imgElement: this.clipboardData.imgElement // Mantiene la referencia a la imagen
      };

      this.imagesToDraw.push(newObject);
      this.uploadedImages.push({
        id: newObject.id,
        name: `${newObject.name} (Pasted)`,
        dpi: newObject.originalDPI || 'Vector',
        realSize: newObject.isVector ? 'Scalable' : `${newObject.realWidthInches?.toFixed(2) || 'N/A'}" × ${newObject.realHeightInches?.toFixed(2) || 'N/A'}"`,
        pixelSize: newObject.isVector ? 'SVG Vector' : `${newObject.originalWidth || 'N/A'} × ${newObject.originalHeight || 'N/A'}px`
      });

      // Seleccionamos la nueva imagen para que el siguiente Ctrl+V se alinee a esta
      this.selectedObject = newObject;

      this.saveState('paste_object');
      this.scheduleRedraw();
      this.showSuccessMessage(`"${newObject.name}" pasted and aligned`);
    },

    selectAllObjects() {
      if (this.imagesToDraw.length === 0) {
        this.showErrorMessage('No objects to select');
        return;
      }

      // Por ahora, seleccionar el primer objeto
      // En el futuro se podría implementar selección múltiple
      this.selectedObject = this.imagesToDraw[0];
      this.scheduleRedraw();
      
      this.showSuccessMessage(`Selected "${this.selectedObject.name}". Multi-selection coming soon!`);
    },

    // ========================================
    // ZOOM Y VISTA
    // ========================================
    
    zoomIn() {
      this.zoomLevel = Math.min(this.zoomLevel * 1.2, 5);
    },

    zoomOut() {
      this.zoomLevel = Math.max(this.zoomLevel / 1.2, 0.1);
    },

    fitToScreen() {
      const container = this.$refs.canvasContainer;
      const scrollArea = this.$refs.scrollArea;
      if (container && scrollArea) {
        const containerRect = container.getBoundingClientRect();
        const availableWidth = containerRect.width - 60;
        const availableHeight = containerRect.height - 60;

        const scaleX = availableWidth / this.canvasWidth;
        const scaleY = availableHeight / this.canvasHeight;

        this.zoomLevel = Math.min(scaleX, scaleY, 1);
        this.$nextTick(() => {
          this.centerCanvas();
        });
      }
    },

    centerCanvas() {
      this.$nextTick(() => {
        const scrollArea = this.$refs.scrollArea;
        const container = this.$refs.canvasContainer;
        
        if (scrollArea && container) {
          const containerRect = container.getBoundingClientRect();
          const scaledWidth = this.canvasWidth * this.zoomLevel;
          const scaledHeight = this.canvasHeight * this.zoomLevel;
          const margin = 50 * this.zoomLevel;
          
          const totalWidth = scaledWidth + (margin * 2);
          const totalHeight = scaledHeight + (margin * 2);
          
          const centerScrollX = Math.max(0, (totalWidth - containerRect.width) / 2);
          const centerScrollY = Math.max(0, (totalHeight - containerRect.height) / 2);
          
          scrollArea.scrollLeft = centerScrollX;
          scrollArea.scrollTop = centerScrollY;
          
          this.updateRulers();
        }
      });
    },

    // ========================================
    // EXPORT Y ACCIONES
    // ========================================
    
    closeExportModal() {
      this.showExportModal = false;
    },
    
    // ... dentro de la sección methods:
    // Reemplaza tu método exportAs con este:
    // Busca esta función en tu sección de methods y reemplaza el inicio:
    async exportAs(format) {
      if (format === 'png') {
        this.showSuccessMessage('Preparing high-quality PNGs...');
        
        // Obtenemos el alto del tamaño seleccionado, pero fijamos el ancho a 22.5
        let [, heightInches] = this.selectedSize.split('x').map(Number);
        let widthInches = 22.5; // <--- Cambiado de 24 a 22.5
        
        const highResWidth = widthInches * EXPORT_DPI;
        const highResHeight = heightInches * EXPORT_DPI;

        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = highResWidth;
        exportCanvas.height = highResHeight;
        const exportCtx = exportCanvas.getContext('2d');
        
        // El factor de escala ahora se basa en el ancho real del canvas vs el de exportación
        // Para asegurar que el contenido no se deforme:
        const scaleFactor = EXPORT_DPI / this.canvasDPI;

        this.imagesToDraw.forEach(imgData => {
          const scaledData = {
            ...imgData,
            x: imgData.x * scaleFactor,
            y: imgData.y * scaleFactor,
            width: imgData.width * scaleFactor,
            height: imgData.height * scaleFactor
          };
          this.drawSingleImageOnContext(exportCtx, scaledData);
        });

        const fileName = `gang-sheet-22.5x${heightInches}-${EXPORT_DPI}dpi.png`;
        await this.exportCanvasWithDPI(exportCanvas, EXPORT_DPI, fileName);
      }
      this.showExportModal = false;
    },
    goToDesign() {
      if (this.$router) {
        this.$router.push('/');
      } else {
        window.location.href = '/';
      }
    },
    
    addNewCanvas() {
      if (this.imagesToDraw.length > 0) {
        const confirmed = confirm('Are you sure you want to start a new canvas? This will clear all current images.');
        if (!confirmed) return;
      }
      
      this.uploadedImages = [];
      this.imagesToDraw = [];
      this.selectedObject = null;
      this.actionHistory = [];
      this.currentHistoryIndex = -1;
      this.backgroundType = 'white';
      this.scheduleRedraw();
      
      this.showSuccessMessage('New canvas created successfully!');
    },
    showResizeOptions() {
      if (!this.selectedObject) {
        this.showErrorMessage("Select an image first to resize.");
        return;
      }
      this.hideContextMenu();
      this.hideAllPanels(); // Asegúrate que esta función exista y oculte todos los paneles

      // Calcular pulgadas actuales
      this.resizeSettings.widthInches = parseFloat((this.selectedObject.width / this.canvasDPI).toFixed(2));
      this.resizeSettings.heightInches = parseFloat((this.selectedObject.height / this.canvasDPI).toFixed(2));

      // Guardar la relación de aspecto original SI ES POSIBLE
      if (this.resizeSettings.keepAspectRatio && this.selectedObject.height !== 0) {
        this.resizeSettings.originalAspectRatio = this.selectedObject.width / this.selectedObject.height;
      } else if (this.selectedObject.height === 0) {
         // Caso borde: Si la altura es 0, usar 1 para evitar división por cero
         this.resizeSettings.originalAspectRatio = 1;
      } else {
         // Si no se mantiene el aspect ratio, calcularlo igual por si se activa después
         this.resizeSettings.originalAspectRatio = this.selectedObject.width / this.selectedObject.height;
      }


      this.showResizePanel = true; // <-- Esto hace visible el panel HTML
    },
    hideResizePanel() {
      this.showResizePanel = false;
    },

    toggleWidthLock() {
       this.resizeSettings.widthLocked = !this.resizeSettings.widthLocked;
    },

    // NUEVA FUNCIÓN para el candado de alto
    toggleHeightLock() {
        this.resizeSettings.heightLocked = !this.resizeSettings.heightLocked;
    },

    applyResize() {
      if (!this.selectedObject) {
        this.showErrorMessage("No image selected to apply resize.");
        return;
      }

      const newWidthInches = parseFloat(this.resizeSettings.widthInches);
      const newHeightInches = parseFloat(this.resizeSettings.heightInches);

      if (isNaN(newWidthInches) || isNaN(newHeightInches) || newWidthInches <= 0 || newHeightInches <= 0) {
        this.showErrorMessage("Invalid dimensions. Width and height must be positive numbers greater than 0.");
        this.resizeSettings.widthInches = parseFloat((this.selectedObject.width / this.canvasDPI).toFixed(2));
        this.resizeSettings.heightInches = parseFloat((this.selectedObject.height / this.canvasDPI).toFixed(2));
        return;
      }

      const newWidthPixels = newWidthInches * this.canvasDPI;
      const newHeightPixels = newHeightInches * this.canvasDPI;

      this.selectedObject.width = newWidthPixels;
      this.selectedObject.height = newHeightPixels;

      const uploadedIndex = this.uploadedImages.findIndex(img => img.id === this.selectedObject.id);
      if (uploadedIndex > -1) {
          this.uploadedImages[uploadedIndex].realSize = `${newWidthInches.toFixed(2)}" × ${newHeightInches.toFixed(2)}"`;
          const currentDPI = newWidthInches > 0 ? (this.selectedObject.originalWidth / newWidthInches) : 0;
          this.uploadedImages[uploadedIndex].dpi = isFinite(currentDPI) && currentDPI > 0 ? Math.round(currentDPI) : this.selectedObject.originalDPI;
       }


      this.saveState('resize');
      this.scheduleRedraw();
      this.hideResizePanel();
      this.showSuccessMessage("Image resized successfully!");
    },

    // Asegúrate que esta función exista y contenga la línea para showResizePanel
    hideAllPanels() {
      this.showHalftonePanel = false;
      this.showBackgroundRemoverPanel = false;
      this.showGridDuplicatePanel = false;
      this.showUpscalePanel = false;
      this.showResizePanel = false; // <-- ASEGÚRATE QUE ESTA LÍNEA EXISTA
    },

  hideResizePanel() {
    this.showResizePanel = false;
  },

  toggleAspectRatioLock() {
    this.resizeSettings.keepAspectRatio = !this.resizeSettings.keepAspectRatio;
    if (this.resizeSettings.keepAspectRatio && this.selectedObject && this.selectedObject.height !== 0) {
      this.resizeSettings.originalAspectRatio = this.selectedObject.width / this.selectedObject.height;
      this.updateDimension('width');
    } else if (this.selectedObject && this.selectedObject.height === 0) {
        this.resizeSettings.originalAspectRatio = 1;
    }
  },

  updateDimension(changedDimension) {
    if (!this.selectedObject || !this.resizeSettings.keepAspectRatio) {
      return;
    }

    const aspectRatio = this.resizeSettings.originalAspectRatio;

    if (!isFinite(aspectRatio) || aspectRatio === 0) {
        console.warn("Invalid aspect ratio detected:", aspectRatio);
        this.resizeSettings.keepAspectRatio = false;
        this.showErrorMessage("Could not maintain aspect ratio. Lock disabled.");
        return;
    }

    try {
        if (changedDimension === 'width') {
            const newHeight = this.resizeSettings.widthInches / aspectRatio;
            if (isFinite(newHeight) && newHeight >= 0) { // Permitir cero temporalmente
                this.resizeSettings.heightInches = parseFloat(newHeight.toFixed(2));
            } else if (this.resizeSettings.widthInches === 0) {
                this.resizeSettings.heightInches = 0;
            }
        } else if (changedDimension === 'height') {
            const newWidth = this.resizeSettings.heightInches * aspectRatio;
             if (isFinite(newWidth) && newWidth >= 0) { // Permitir cero temporalmente
                this.resizeSettings.widthInches = parseFloat(newWidth.toFixed(2));
            } else if (this.resizeSettings.heightInches === 0) {
                this.resizeSettings.widthInches = 0;
            }
        }
    } catch (error) {
         console.error("Error updating dimension:", error);
        this.resizeSettings.keepAspectRatio = false;
        this.showErrorMessage("Error calculating aspect ratio. Lock disabled.");
    }
  },

  applyResize() {
    if (!this.selectedObject) {
       this.showErrorMessage("No image selected to apply resize.");
       return;
    }

    // Leer valores directamente como números flotantes
    const newWidthInches = parseFloat(this.resizeSettings.widthInches);
    const newHeightInches = parseFloat(this.resizeSettings.heightInches);

    // Validar que sean números positivos > 0
    if (isNaN(newWidthInches) || isNaN(newHeightInches) || newWidthInches <= 0 || newHeightInches <= 0) {
      this.showErrorMessage("Invalid dimensions. Width and height must be positive numbers greater than 0.");
      // Opcional: resetear los inputs a los valores actuales si son inválidos
      this.resizeSettings.widthInches = parseFloat((this.selectedObject.width / this.canvasDPI).toFixed(2));
      this.resizeSettings.heightInches = parseFloat((this.selectedObject.height / this.canvasDPI).toFixed(2));
      return;
    }

    const newWidthPixels = newWidthInches * this.canvasDPI;
    const newHeightPixels = newHeightInches * this.canvasDPI;

    this.selectedObject.width = newWidthPixels;
    this.selectedObject.height = newHeightPixels;

    const uploadedIndex = this.uploadedImages.findIndex(img => img.id === this.selectedObject.id);
    if (uploadedIndex > -1) {
         this.uploadedImages[uploadedIndex].realSize = `${newWidthInches.toFixed(2)}" × ${newHeightInches.toFixed(2)}"`;
         const currentDPI = (this.selectedObject.originalWidth / newWidthInches); // No redondear aún
         this.uploadedImages[uploadedIndex].dpi = isFinite(currentDPI) ? Math.round(currentDPI) : this.selectedObject.originalDPI; // Redondear al final
     }

    this.saveState('resize');
    this.scheduleRedraw();
    this.hideResizePanel();
    this.showSuccessMessage("Image resized successfully!");
  },

  // Asegúrate que esta función exista y contenga la línea para showResizePanel
  hideAllPanels() {
    this.showHalftonePanel = false;
    this.showBackgroundRemoverPanel = false;
    this.showGridDuplicatePanel = false;
    this.showUpscalePanel = false;
    this.showResizePanel = false; // <-- ESTA LÍNEA
  },

    

    
  }
};
</script>
<style scoped>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
/* ========================================== */
/* ESTILOS ESPECÍFICOS PARA RESIZE PANEL */
/* ========================================== */

.resize-panel .panel-header {
  background: linear-gradient(135deg, #fefce8 0%, #fef08a 100%); /* Amarillo claro */
}

.resize-panel .panel-icon {
  color: #ca8a04; /* Amarillo oscuro */
}

.resize-panel .btn-apply {
  background: #ca8a04; /* Amarillo oscuro */
}

.resize-panel .btn-apply:hover {
  background: #a16207; /* Amarillo más oscuro */
}

/* Estilo para los inputs de dimensión */
.dimension-input {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e5e7eb; /* Gris claro */
  border-radius: 8px;
  background: white;
  color: #374151; /* Gris oscuro */
  font-size: 16px;
  font-weight: 500;
  transition: all 0.2s;
  min-height: 48px; /* Buen tamaño para tocar */
  text-align: center;
   /* Ocultar flechas en input number */
  -moz-appearance: textfield;
}
.dimension-input::-webkit-outer-spin-button,
.dimension-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}


.dimension-input:focus {
  outline: none;
  border-color: #ca8a04; /* Amarillo oscuro al enfocar */
  box-shadow: 0 0 0 3px rgba(202, 138, 4, 0.1); /* Sombra suave amarilla */
}



/* Estilo del botón de candado */


/* Estilo del candado cuando está bloqueado */
.input-with-lock {
  display: flex;
  align-items: center;
  gap: 8px; /* Espacio entre input y candado */
}

.input-with-lock .dimension-input {
  flex-grow: 1; /* El input ocupa el espacio restante */
}

/* Estilo base para los candados en línea */
.lock-btn-inline {
  background: white;
  border: 1px solid #d1d5db; /* Gris */
  width: 40px; /* Tamaño similar al anterior */
  height: 40px;
  border-radius: 8px; /* Ligeramente cuadrado */
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  color: #9ca3af; /* Gris medio */
  transition: all 0.2s ease;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  flex-shrink: 0; /* No encoger el botón */
}

.lock-btn-inline:hover {
  background: #f3f4f6; /* Gris muy claro */
  border-color: #9ca3af; /* Gris medio */
}

/* Estilo cuando está bloqueado */
.lock-btn-inline.locked {
  background: #fef9c3; /* Amarillo muy claro */
  border-color: #facc15; /* Amarillo */
  color: #ca8a04; /* Amarillo oscuro */
}

.lock-btn-inline.locked:hover {
   background: #fef08a; /* Amarillo un poco más oscuro */
 }

/* Ajuste opcional para alinear mejor label e input+lock */
.dimension-group {
    display: flex;
    flex-direction: column;
}
.dimension-group .control-label {
    margin-bottom: 8px; /* Menos espacio si están uno encima del otro */
}


/* Sección de información adicional */
.resize-info {
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px dashed #e5e7eb; /* Línea separadora */
  font-size: 13px;
  color: #6b7280; /* Gris */
}
.resize-info p {
    margin-bottom: 8px;
}
.resize-info strong {
  color: #374151; /* Gris oscuro */
  font-weight: 600;
}

/* Estilos para el botón "Resize" en la barra lateral (si quieres destacarlo) */
.transform-btn { /* Asegúrate que esta clase exista en tu botón del tools-grid */
  background: linear-gradient(135deg, #fefce8 0%, #fef9c3 100%) !important;
  border-color: #fde68a !important;
}
.transform-btn:hover:not(.disabled) {
  background: linear-gradient(135deg, #fef9c3 0%, #fef08a 100%) !important;
  border-color: #facc15 !important;
}
.transform-btn i {
    color: #ca8a04 !important;
}

body, html {
  margin: 0;
  padding: 0;
  overflow: hidden;
}

.editor-container {
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  background: #f8fafc;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  overflow: hidden;
  position: fixed;
  top: 0;
  left: 0;
}

/* Header MEJORADO PARA MÓVIL */
.editor-header {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  border-bottom: 2px solid #e2e8f0;
  padding: 0.75rem 1rem;
  height: 60px;
  flex-shrink: 0;
  z-index: 150;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  max-width: 1400px;
  margin: 0 auto;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  padding: 8px 12px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.3s ease;
  min-width: fit-content;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.header-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  justify-content: center;
  min-width: 0; /* Permite que se comprima */
}

.brand-logo {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: white;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  animation: float 3s ease-in-out infinite;
  flex-shrink: 0;
}

.brand-info {
  text-align: center;
  min-width: 0;
  overflow: hidden;
}

.brand-title {
  font-size: 20px;
  font-weight: 800;
  color: white;
  margin: 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  letter-spacing: -0.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.brand-subtitle {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 2px;
  white-space: nowrap;
}

.header-spacer {
  width: 80px;
  flex-shrink: 0;
}

/* Main Content */
.editor-main {
  display: flex;
  flex: 1;
  overflow: hidden;
  height: calc(100vh - 60px);
  position: relative;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-3px); }
}

/* RESPONSIVE: Mobile sidebar toggles MEJORADOS */
.mobile-sidebar-toggle {
  position: absolute;
  top: 10px;
  z-index: 200;
  background: rgba(59, 130, 246, 0.95);
  backdrop-filter: blur(10px);
  color: white;
  border: none;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: none;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(59, 130, 246, 0.3);
  font-size: 18px;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
  touch-action: manipulation;
}

.mobile-sidebar-toggle:hover,
.mobile-sidebar-toggle:active {
  background: rgba(59, 130, 246, 1);
  transform: scale(1.05);
  box-shadow: 0 6px 25px rgba(59, 130, 246, 0.4);
}

.mobile-sidebar-toggle.left {
  left: 15px;
}

.mobile-sidebar-toggle.right {
  right: 15px;
}

.mobile-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 140;
  backdrop-filter: blur(4px);
  animation: overlayFadeIn 0.3s ease-out;
}

@keyframes overlayFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Sidebar Left - NUEVOS ESTILOS RESPONSIVOS MEJORADOS */
.sidebar-left {
  width: 280px;
  background: white;
  border-right: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  flex-shrink: 0;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.05);
}

.tool-section {
  padding: 0;
  border-bottom: 1px solid #e2e8f0;
}

.section-title {
  padding: 12px 16px 8px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #6b7280;
  background: #f8fafc;
}

.tool-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 14px 16px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 14px;
  position: relative;
  touch-action: manipulation;
  min-height: 48px; /* Mejor para táctil */
}

.tool-item:hover,
.tool-item:active {
  background: #f1f5f9;
  color: #1e293b;
}

.tool-item.active {
  background: #dbeafe;
  color: #1d4ed8;
  border-right: 3px solid #3b82f6;
}

.tool-item.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.tool-item.disabled:hover {
  background: transparent;
}

.tool-item.danger {
  color: #dc2626;
}

.tool-item.danger:hover {
  background: #fef2f2;
  color: #b91c1c;
}

.tool-icon {
  width: 20px;
  text-align: center;
  font-size: 16px;
}

.expand-icon {
  margin-left: auto;
  font-size: 12px;
  opacity: 0.5;
  transition: transform 0.2s;
}

.expand-icon.rotated {
  transform: rotate(180deg);
}

.background-item {
  position: relative;
}

/* MEJORADO: Background submenu visual */
.background-submenu {
  background: #f8fafc;
  padding: 16px;
  margin: 0;
  border-top: 1px solid #e2e8f0;
}

.color-grid-improved {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.color-row {
  display: flex;
  gap: 8px;
  justify-content: space-between;
}

.color-option-visual {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 8px 4px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;
  touch-action: manipulation;
  min-height: 60px;
}

.color-option-visual:hover,
.color-option-visual:active {
  background: rgba(59, 130, 246, 0.1);
  transform: translateY(-2px);
}

.color-option-visual.active {
  border-color: #3b82f6;
  background: rgba(59, 130, 246, 0.1);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
}

.color-preview {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(0, 0, 0, 0.1);
}

.transparent-pattern {
  background: 
    linear-gradient(45deg, #e5e7eb 25%, transparent 25%), 
    linear-gradient(-45deg, #e5e7eb 25%, transparent 25%), 
    linear-gradient(45deg, transparent 75%, #e5e7eb 75%), 
    linear-gradient(-45deg, transparent 75%, #e5e7eb 75%);
  background-size: 8px 8px;
  background-position: 0 0, 0 4px, 4px -4px, -4px 0px;
}

.color-label {
  font-size: 11px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
}

.upload-section {
  padding: 1rem;
}

.upload-area {
  border: 2px dashed #cbd5e0;
  border-radius: 0.5rem;
  padding: 2rem 1rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  touch-action: manipulation;
}

.upload-area:hover,
.upload-area:active {
  border-color: #3182ce;
  background: rgba(49, 130, 206, 0.02);
}

.upload-icon {
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #9ca3af;
}

.upload-text {
  margin-bottom: 1rem;
  color: #4a5568;
  font-size: 0.875rem;
}

.upload-btn {
  background: #3182ce;
  color: white;
  border: none;
  padding: 0.75rem 1rem;
  border-radius: 0.375rem;
  cursor: pointer;
  margin-bottom: 1rem;
  font-size: 0.875rem;
  transition: all 0.2s;
  touch-action: manipulation;
  min-height: 44px;
}

.upload-btn:hover,
.upload-btn:active {
  background: #2c5aa0;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(49, 130, 206, 0.3);
}

.upload-hint {
  font-size: 0.75rem;
  color: #718096;
  line-height: 1.4;
}

/* MEJORADO: Leyenda DPI más visual */
.resolution-legend {
  padding: 16px;
  border-top: 1px solid #e2e8f0;
  background: #f8fafc;
}

.legend-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 12px;
}

.legend-title i {
  color: #3b82f6;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
  font-size: 12px;
  padding: 6px 8px;
  border-radius: 6px;
  transition: all 0.2s;
}

.legend-item:hover {
  background: rgba(255, 255, 255, 0.8);
}

.legend-color {
  width: 14px;
  height: 14px;
  border-radius: 3px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  flex-shrink: 0;
}

.legend-color.optimal { background: #22c55e; }
.legend-color.good { background: #eab308; }
.legend-color.bad { background: #f97316; }
.legend-color.terrible { background: #ef4444; }
.legend-color.minimum { background: #7c2d12; }

.legend-icon {
  margin-left: auto;
  opacity: 0.6;
}

.legend-icon i {
  font-size: 10px;
}

/* Canvas Area */
.canvas-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #f7fafc;
  overflow: hidden;
  position: relative;
}

/* Canvas Container con reglas */
.canvas-container {
  flex: 1;
  position: relative;
  overflow: hidden;
  background: #e5e7eb;
}

.ruler-horizontal {
  position: absolute;
  top: 0;
  height: 30px;
  left: 30px;
  right: 0;
  background: #ffffff;
  border-bottom: 1px solid #d1d5db;
  z-index: 30;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.ruler-vertical {
  position: absolute;
  left: 0;
  width: 30px;
  top: 30px;
  bottom: 0;
  background: #ffffff;
  border-right: 1px solid #d1d5db;
  z-index: 30;
  overflow: hidden;
  box-shadow: 1px 0 3px rgba(0, 0, 0, 0.05);
}

.ruler-canvas {
  position: absolute;
  top: 0;
  left: 0;
}

.canvas-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 30px;
  height: 30px;
  background: #ffffff;
  border-right: 1px solid #d1d5db;
  border-bottom: 1px solid #d1d5db;
  z-index: 40;
  box-shadow: 1px 1px 3px rgba(0, 0, 0, 0.05);
}

.canvas-scroll-area {
  position: absolute;
  top: 30px;
  left: 30px;
  right: 0;
  bottom: 0;
  overflow: auto;
  background: #f3f4f6;
  scrollbar-width: thin;
  scrollbar-color: #cbd5e0 #f1f5f9;
  touch-action: manipulation;
}

.canvas-scroll-area::-webkit-scrollbar {
  width: 14px;
  height: 14px;
}

.canvas-scroll-area::-webkit-scrollbar-track {
  background: #f8fafc;
  border-radius: 7px;
}

.canvas-scroll-area::-webkit-scrollbar-thumb {
  background: #cbd5e0;
  border-radius: 7px;
  border: 2px solid #f8fafc;
}

.canvas-scroll-area::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
}

.canvas-content {
  position: relative;
  display: inline-block;
  margin: 50px;
}

.main-canvas {
  display: block;
  background: white;
  border: 1px solid #d1d5db;
  cursor: crosshair;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  touch-action: none; /* Importante para el manejo táctil */
}

.grid-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.selection-message {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 1rem 2rem;
  border-radius: 0.5rem;
  font-size: 1rem;
  pointer-events: none;
  z-index: 10;
  text-align: center;
}

.zoom-controls {
  position: absolute;
  bottom: 20px;
  right: 20px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 20;
}

.zoom-btn {
  background: none;
  border: 1px solid #e2e8f0;
  width: 36px;
  height: 36px;
  border-radius: 0.25rem;
  cursor: pointer;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  touch-action: manipulation;
}

.zoom-btn:hover,
.zoom-btn:active {
  background: #f7fafc;
  border-color: #cbd5e0;
}

.zoom-level {
  min-width: 40px;
  text-align: center;
  font-weight: 600;
}

.zoom-fit-btn {
  background: none;
  border: 1px solid #e2e8f0;
  padding: 0.5rem 0.75rem;
  border-radius: 0.25rem;
  cursor: pointer;
  font-size: 0.75rem;
  white-space: nowrap;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 4px;
  touch-action: manipulation;
  min-height: 36px;
}

.zoom-fit-btn:hover,
.zoom-fit-btn:active {
  background: #f7fafc;
  border-color: #cbd5e0;
}

/* Sidebar Right - RESPONSIVO MEJORADO */
.sidebar-content {
  flex: 1;
  overflow-y: auto;
  min-height: 0;
}
.section-header-toggle:hover {
  background: #f1f5f9;
  border-color: #cbd5e0;
}
.mobile-close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  background: rgba(107, 114, 128, 0.1);
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: none;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s;
  touch-action: manipulation;
}

.mobile-close-btn:hover,
.mobile-close-btn:active {
  background: rgba(107, 114, 128, 0.2);
  color: #374151;
}

.header-info h3 {
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 4px 0;
}

.sheet-count {
  font-size: 13px;
  color: #6b7280;
  font-weight: 500;
}


.sheet-preview {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
}

.preview-canvas {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
  border: 2px dashed #d1d5db;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.preview-icon {
  color: #9ca3af;
  font-size: 24px;
}

.sheet-info {
  flex: 1;
  min-width: 0;
}

.sheet-title {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.sheet-name {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sheet-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sheet-subtitle {
  font-size: 13px;
  color: #6b7280;
}

.image-count {
  font-size: 12px;
  color: #9ca3af;
  font-weight: 500;
}

.canvas-controls {
  background: #f8fafc;
  border-radius: 12px;
  padding: 20px;
}

.control-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.control-label {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  display: flex;
  align-items: center;
  gap: 8px;
}

.size-selector-wrapper {
  position: relative;
}

.canvas-size-select {
  width: 100%;
  padding: 12px 16px;
  padding-right: 40px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  background: white;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  appearance: none;
  transition: all 0.2s;
  touch-action: manipulation;
  min-height: 48px;
}

.canvas-size-select:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.canvas-size-select:hover {
  border-color: #9ca3af;
}

.select-arrow {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #6b7280;
  font-size: 14px;
  pointer-events: none;
}


.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #374151;
  margin: 0 0 20px 0;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  text-align: left;
  transition: all 0.2s;
  border: none;
  touch-action: manipulation;
  min-height: 56px;
}

.action-btn.primary {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.action-btn.primary:hover,
.action-btn.primary:active {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
}

.action-btn.secondary {
  background: #f8fafc;
  color: #374151;
  border: 2px solid #e5e7eb;
}

.action-btn.secondary:hover,
.action-btn.secondary:active {
  background: #f1f5f9;
  border-color: #d1d5db;
  transform: translateY(-1px);
}

.action-btn i {
  font-size: 16px;
}
.sidebar-right {
  width: 350px;
  background: white;
  border-left: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.sidebar-content {
  flex: 1;
  overflow-y: auto;
  min-height: 0;
}

/* --- Encabezado del Sidebar --- */
.sidebar-header {
  padding: 20px 24px;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-bottom: 1px solid #e2e8f0;
  text-align: center;
  position: relative;
  flex-shrink: 0;
}

.mobile-close-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(107, 114, 128, 0.1);
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: none;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s;
}

.mobile-close-btn:hover {
  background: rgba(107, 114, 128, 0.2);
}

.header-info h3 {
  font-size: 16px;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 4px 0;
}

.sheet-count {
  font-size: 12px;
  color: #6b7280;
  font-weight: 500;
}

/* --- Tarjeta de Hoja Actual --- */
.current-sheet {
  padding: 16px 20px;
  border-bottom: 1px solid #e2e8f0;
}

.sheet-preview {
  display: flex;
  gap: 12px;
  margin-bottom: 14px;
}

.preview-canvas {
  width: 44px;
  height: 44px;
  background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
  border: 2px dashed #d1d5db;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.preview-icon {
  color: #9ca3af;
  font-size: 18px;
}

.sheet-info {
  flex: 1;
  min-width: 0;
}

.sheet-title {
  display: flex;
  align-items: center;
  margin-bottom: 6px;
}

.sheet-name {
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
}

.sheet-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sheet-subtitle {
  font-size: 12px;
  color: #6b7280;
}

.image-count {
  font-size: 11px;
  color: #9ca3af;
  font-weight: 500;
}

.canvas-controls {
  background: #f8fafc;
  border-radius: 8px;
  padding: 14px;
}

.control-group {
  margin: 0;
}

.control-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 8px;
}

.size-selector-wrapper {
  position: relative;
}

.canvas-size-select {
  width: 100%;
  padding: 8px 12px;
  padding-right: 32px;
  border: 2px solid #e5e7eb;
  border-radius: 6px;
  background: white;
  color: #374151;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  appearance: none;
  transition: all 0.2s;
  min-height: 36px;
}

.canvas-size-select:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.select-arrow {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: #6b7280;
  pointer-events: none;
  font-size: 11px;
}

/* --- Guía de Calidad --- */
.quality-section {
  padding: 0 20px;
  border-bottom: 1px solid #e2e8f0;
}

.section-header-toggle {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  background: none;
  border: none;
  padding: 14px 0;
  cursor: pointer;
}

.toggle-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
}

.toggle-title > i {
  color: #6b7280;
}

.toggle-arrow {
  transition: transform 0.3s ease;
  color: #9ca3af;
  font-size: 11px;
}


.quality-grid {
  padding-bottom: 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.quality-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  padding: 6px 10px;
  border-radius: 6px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.quality-indicator {
  width: 10px;
  height: 10px;
  border-radius: 2px;
  flex-shrink: 0;
}

.quality-indicator.optimal { background: #10b981; }
.quality-indicator.good { background: #f59e0b; }
.quality-indicator.bad { background: #f97316; }
.quality-indicator.terrible { background: #ef4444; }
.quality-indicator.minimum { background: #6b7280; }

.quality-info {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.quality-label {
  font-weight: 500;
  color: #374151;
}

.quality-value {
  color: #6b7280;
  font-weight: 600;
  font-size: 11px;
}

.quality-status {
  color: #9ca3af;
  font-size: 10px;
}

/* --- Sección de Acciones --- */
.action-section {
  padding: 16px 20px;
  flex-shrink: 0;
}

.section-title {
  font-size: 12px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 10px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 13px;
  transition: all 0.2s;
  border: none;
  min-height: 40px;
}

.action-btn.primary {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: white;
}

.action-btn.primary:hover {
  background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
}

.action-btn.secondary {
  background: #f1f5f9;
  color: #475569;
  border: 1px solid #e2e8f0;
}

.action-btn.secondary:hover {
  background: #e2e8f0;
}

/* --- Pie de Página --- */
.footer-section {
  padding: 16px 20px;
  border-top: 1px solid #e2e8f0;
  background: #f8fafc;
  flex-shrink: 0;
}

.footer-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 11px;
}

.powered-text {
  color: #9ca3af;
}

.brand-name {
  color: #3b82f6;
  font-weight: 700;
}

/* --- Scrollbar --- */
.sidebar-content::-webkit-scrollbar {
  width: 4px;
}
.sidebar-content::-webkit-scrollbar-track {
  background: transparent;
}
.sidebar-content::-webkit-scrollbar-thumb {
  background: #cbd5e0;
  border-radius: 2px;
}

.footer-content {
  text-align: center;
}

.powered-text {
  font-size: 12px;
  color: #9ca3af;
  margin-right: 4px;
}

.brand-name {
  font-size: 12px;
  font-weight: 600;
  color: #3b82f6;
}

/* Modal de información de DPI - Mantiene estilo original pero dinámico */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  backdrop-filter: blur(4px);
}

.dpi-warning-modal {
  background: white;
  border-radius: 16px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow: hidden;
  animation: modalSlideIn 0.3s ease-out;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(-20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal-header {
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  position: relative;
  border-bottom: 1px solid #f3f4f6;
}

/* Headers dinámicos según calidad */
.modal-header.header-optimal {
  background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
}

.modal-header.header-optimal h3 {
  color: #15803d;
}

.modal-header.header-good {
  background: linear-gradient(135deg, #fef3cd 0%, #fde68a 100%);
}

.modal-header.header-good h3 {
  color: #a16207;
}

.modal-header.header-bad {
  background: linear-gradient(135deg, #fed7aa 0%, #fdba74 100%);
}

.modal-header.header-bad h3 {
  color: #9a3412;
}

.modal-header.header-terrible {
  background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
}

.modal-header.header-terrible h3 {
  color: #991b1b;
}

.modal-header.header-minimum {
  background: linear-gradient(135deg, #7f1d1d 0%, #450a0a 100%);
}

.modal-header.header-minimum h3 {
  color: white;
}

.warning-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  flex-shrink: 0;
}

/* Iconos dinámicos según calidad */
.warning-icon.icon-optimal {
  background: #22c55e;
}

.warning-icon.icon-good {
  background: #eab308;
}

.warning-icon.icon-bad {
  background: #f97316;
}

.warning-icon.icon-terrible {
  background: #ef4444;
}

.warning-icon.icon-minimum {
  background: #7c2d12;
}
  
.modal-header h3 {
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  flex: 1;
}

/* Títulos dinámicos según calidad */
.modal-header.header-excellent h3 {
  color: #065f46;
}

.modal-header.header-satisfactory h3 {
  color: #92400e;
}

.modal-header.header-warning h3 {
  color: #9a3412;
}

.modal-header.header-danger h3 {
  color: #991b1b;
}

.quality-item.active {
  background: rgba(59, 130, 246, 0.1);
  border: 2px solid #3b82f6;
  font-weight: 600;
  transform: scale(1.02);
}

.modal-close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #92400e;
  cursor: pointer;
  transition: all 0.2s;
  touch-action: manipulation;
}

.modal-close-btn:hover,
.modal-close-btn:active {
  background: rgba(146, 64, 14, 0.1);
}

.modal-content {
  padding: 24px;
}

.warning-text {
  color: #374151;
  line-height: 1.6;
  margin-bottom: 20px;
  font-size: 15px;
}

.dpi-info {
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.current-dpi {
  font-size: 16px;
  color: #374151;
}

.dpi-status {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.dpi-status.status-excellent {
  background: #d1fae5;
  color: #065f46;
}

.dpi-status.status-satisfactory {
  background: #fef3cd;
  color: #92400e;
}

.dpi-status.status-bad {
  background: #fed7aa;
  color: #9a3412;
}

.dpi-status.status-poor {
  background: #fee2e2;
  color: #991b1b;
}
.dpi-status.status-minimum {
  background: #7f1d1d;
  color: white;
}

.resolution-recommendations {
  margin-top: 20px;
}

.resolution-recommendations h4 {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 12px;
}

.quality-item {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
  font-size: 14px;
  padding: 8px 12px;
  border-radius: 8px;
  border: 2px solid transparent;
  transition: all 0.2s;
}
.quality-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
}

/* ACTUALIZADO: Nuevas clases que coinciden con tu HTML */
.quality-item.optimal .quality-dot {
  background: #22c55e;
}

.quality-item.good .quality-dot {
  background: #eab308;
}

.quality-item.bad .quality-dot {
  background: #f97316;
}

.quality-item.terrible .quality-dot {
  background: #ef4444;
}

.quality-item.minimum .quality-dot {
  background: #7c2d12;
}

.quality-item span {
  color: #6b7280;
}

.modal-footer {
  background: #f9fafb;
  padding: 20px 24px;
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  border-top: 1px solid #e5e7eb;
}

.btn-cancel {
  padding: 12px 20px;
  background: white;
  color: #6b7280;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  touch-action: manipulation;
  min-height: 44px;
}

.btn-cancel:hover,
.btn-cancel:active {
  background: #f3f4f6;
  border-color: #9ca3af;
}

.btn-continue {
  padding: 12px 20px;
  background: #f59e0b;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  touch-action: manipulation;
  min-height: 44px;
}

.btn-continue:hover,
.btn-continue:active {
  background: #d97706;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
}

/* NUEVOS ESTILOS PARA AI FEATURES */

/* Progress Modal */
.progress-modal {
  background: white;
  border-radius: 20px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
  max-width: 450px;
  width: 90%;
  overflow: hidden;
  animation: modalSlideIn 0.3s ease-out;
}

.progress-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  color: white;
}

.progress-icon {
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.progress-header h3 {
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  flex: 1;
}

.progress-content {
  padding: 32px 24px;
}

.progress-text {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 24px;
  font-size: 15px;
  text-align: center;
}

.progress-bar-container {
  margin-bottom: 32px;
}

.progress-bar {
  width: 100%;
  height: 12px;
  background: #f3f4f6;
  border-radius: 6px;
  overflow: hidden;
  margin-bottom: 8px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  border-radius: 6px;
  transition: width 0.5s ease;
  position: relative;
}

.progress-fill::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.4) 50%, transparent 100%);
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.progress-percentage {
  display: block;
  text-align: center;
  font-weight: 600;
  color: #374151;
  font-size: 14px;
}

.progress-steps {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.step {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  background: #f9fafb;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.step.active {
  background: linear-gradient(135deg, #dbeafe 0%, #e0e7ff 100%);
  border-color: #3b82f6;
  color: #1e40af;
  font-weight: 600;
}

.step.active i {
  color: #3b82f6;
  animation: bounce 0.6s ease-in-out;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-5px); }
  60% { transform: translateY(-3px); }
}

.step i {
  font-size: 12px;
  color: #9ca3af;
  transition: color 0.3s ease;
}

.step span {
  font-size: 14px;
  color: #6b7280;
  transition: all 0.3s ease;
}

.step.active span {
  color: #1e40af;
}

/* AI Tools en Context Menu */
.menu-item.ai-item {
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
  border-left: 3px solid #0ea5e9;
  color: #0c4a6e;
  font-weight: 500;
}

.menu-item.ai-item:hover:not(.disabled) {
  background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%);
  color: #0369a1;
}

.menu-item.ai-item.disabled {
  opacity: 0.6;
  cursor: not-allowed;
  background: #f9fafb;
  border-left-color: #d1d5db;
  color: #6b7280;
}

.menu-item.ai-item i {
  color: #0ea5e9;
}

.menu-item.ai-item.disabled i {
  color: #9ca3af;
}

/* Herramientas AI en sidebar mejoradas */
.tool-item:has(.fa-cut),
.tool-item:has(.fa-align-center),
.tool-item:has(.fa-bezier-curve) {
  background: linear-gradient(135deg, #fef7ff 0%, #f3e8ff 100%);
  border-left: 3px solid #a855f7;
  color: #581c87;
}

.tool-item:has(.fa-cut):hover:not(.disabled),
.tool-item:has(.fa-align-center):hover:not(.disabled),
.tool-item:has(.fa-bezier-curve):hover:not(.disabled) {
  background: linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%);
  color: #4c1d95;
  transform: translateX(3px);
  box-shadow: 0 4px 12px rgba(168, 85, 247, 0.15);
}

.tool-item:has(.fa-cut) .tool-icon,
.tool-item:has(.fa-align-center) .tool-icon,
.tool-item:has(.fa-bezier-curve) .tool-icon {
  color: #a855f7;
}

/* Loading states para AI tools */
.tool-item .fa-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Notifications mejoradas */
@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(100px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideOutRight {
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(100px);
  }
}

/* Context Menu */
.context-menu {
  position: fixed;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  min-width: 180px;
  padding: 6px 0;
  font-size: 14px;
  animation: contextMenuAppear 0.15s ease-out;
}

@keyframes contextMenuAppear {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(-5px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  cursor: pointer;
  color: #374151;
  transition: background-color 0.15s ease;
  touch-action: manipulation;
  min-height: 36px;
  position: relative;

}

.menu-item:hover,
.menu-item:active {
  background-color: #f3f4f6;
  color: #1f2937;
}

.submenu-item {
  position: relative;
}
.submenu-arrow {
  margin-left: auto;
  font-size: 10px;
  opacity: 0.6;
  transition: transform 0.2s;
}

.submenu-item:hover .submenu-arrow {
  transform: translateX(2px);
}

.submenu {
  position: absolute;
  left: 100%;
  top: 0;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  min-width: 160px;
  padding: 4px 0;
  z-index: 1001;
  
  /* Inicialmente oculto */
  opacity: 0;
  visibility: hidden;
  transform: translateX(-8px);
  transition: all 0.2s ease;
}

.submenu-item:hover .submenu {
  opacity: 1;
  visibility: visible;
  transform: translateX(0);
}

.submenu .menu-item {
  padding: 6px 12px;
  min-height: 32px;
  font-size: 13px;
}
.menu-item i {
  width: 16px;
  text-align: center;
  color: #6b7280;
}

.menu-separator {
  height: 1px;
  background: #e5e7eb;
  margin: 3px 6px;
}

.menu-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 999;
  background: transparent;
}

/* Autofill Panel */
.autofill-panel {
  position: fixed;
  top: 60px;
  right: 0;
  width: 350px;
  height: calc(100vh - 60px);
  background: white;
  border-left: 1px solid #e5e7eb;
  z-index: 1001;
  display: flex;
  flex-direction: column;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.15);
  animation: autofillPanelSlide 0.3s ease-out;
}

@keyframes autofillPanelSlide {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}

.autofill-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #e5e7eb;
  background: #f8fafc;
}

.autofill-header h4 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  display: flex;
  align-items: center;
  gap: 8px;
}

.close-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  color: #6b7280;
  transition: all 0.2s;
  touch-action: manipulation;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover,
.close-btn:active {
  background: #e5e7eb;
  color: #374151;
}

.autofill-content {
  flex: 1;
  padding: 24px 20px;
  overflow-y: auto;
}

.autofill-group {
  margin-bottom: 24px;
}

.autofill-group label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
}

.input-with-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #f9fafb;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 4px;
}

.qty-btn {
  background: white;
  border: 1px solid #d1d5db;
  width: 36px;
  height: 36px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  color: #374151;
  transition: all 0.2s;
  touch-action: manipulation;
}

.qty-btn:hover,
.qty-btn:active {
  background: #f3f4f6;
  border-color: #9ca3af;
}

.qty-input {
  flex: 1;
  background: white;
  border: 1px solid #d1d5db;
  padding: 8px 12px;
  border-radius: 4px;
  text-align: center;
  font-weight: 600;
  min-width: 60px;
  min-height: 36px;
}

.input-with-unit {
  display: flex;
  align-items: center;
  background: #f9fafb;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  overflow: hidden;
}

.gap-input {
  flex: 1;
  background: white;
  border: none;
  padding: 12px 16px;
  font-size: 14px;
  outline: none;
  min-height: 48px;
}

.unit {
  padding: 12px 16px;
  background: #e5e7eb;
  color: #6b7280;
  font-size: 12px;
  font-weight: 500;
}

.direction-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.radio-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  touch-action: manipulation;
  min-height: 56px;
}

.radio-option:hover,
.radio-option:active {
  border-color: #d1d5db;
  background: #f9fafb;
}

.radio-option:has(input:checked) {
  border-color: #3b82f6;
  background: #eff6ff;
}

.radio-option span {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #374151;
  font-size: 14px;
}

.autofill-footer {
  padding: 20px;
  border-top: 1px solid #e5e7eb;
  background: #f8fafc;
  display: flex;
  gap: 12px;
}

.btn-apply {
  flex: 2;
  padding: 12px 24px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  touch-action: manipulation;
  min-height: 48px;
}

.btn-apply:hover,
.btn-apply:active {
  background: #2563eb;
}

/* Export Modal */
.export-modal {
  background: white;
  border-radius: 16px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
  max-width: 480px;
  width: 90%;
  overflow: hidden;
  animation: modalSlideIn 0.3s ease-out;
}

.export-header {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  position: relative;
  color: white;
}

.export-icon {
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.export-header h3 {
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  flex: 1;
}

.export-content {
  padding: 32px 24px;
}

.export-description {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 32px;
  font-size: 15px;
  text-align: center;
}

.export-options {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.export-option {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px;
  border: 2px solid #e5e7eb;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: white;
  touch-action: manipulation;
  min-height: 80px;
}

.export-option:hover,
.export-option:active {
  border-color: #3b82f6;
  background: #f8faff;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.15);
}

.option-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.option-icon.png {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
}

.option-icon.pdf {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: white;
}

.option-info {
  flex: 1;
  min-width: 0;
}

.option-info h4 {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 6px 0;
}

.option-info p {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
  line-height: 1.5;
}

.option-badge {
  display: inline-block;
  padding: 4px 8px;
  background: #dbeafe;
  color: #1d4ed8;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-radius: 4px;
  margin-top: 8px;
}

.option-badge.pro {
  background: #fef3cd;
  color: #92400e;
}

.option-arrow {
  color: #9ca3af;
  font-size: 18px;
  transition: all 0.2s;
}

.export-option:hover .option-arrow,
.export-option:active .option-arrow {
  color: #3b82f6;
  transform: translateX(4px);
}

/* RESPONSIVE STYLES MEJORADOS */
@media (max-width: 768px) {
  .mobile-sidebar-toggle {
    display: flex;
  }
  
  .sidebar-left,
  .sidebar-right {
    position: fixed;
    top: 60px;
    bottom: 0;
    z-index: 150;
    transform: translateX(-100%);
    width: 320px;
    max-width: 90vw;
  }
  
  .sidebar-right {
    transform: translateX(100%);
    right: 0;
  }
  
  .sidebar-left.mobile-open,
  .sidebar-right.mobile-open {
    transform: translateX(0);
  }
  
  .mobile-close-btn {
    display: flex;
  }
  
  .back-text {
    display: none;
  }
  
  .brand-title {
    font-size: 18px;
  }
  
  .brand-subtitle {
    font-size: 10px;
  }
  
  .fit-text {
    display: none;
  }
  
  .zoom-fit-btn {
    padding: 0.5rem;
  }
  
  .header-content {
    padding: 0 0.5rem;
  }
  
  .export-modal,
  .dpi-warning-modal,
  .progress-modal,
  .autofill-panel {
    width: 95%;
    max-width: none;
  }
  
  .progress-modal {
    width: 95%;
  }
  
  .autofill-panel {
    width: 100%;
    top: 0;
    height: 100vh;
  }
  
  .canvas-scroll-area::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  
  .zoom-controls {
    bottom: 15px;
    right: 15px;
    padding: 0.4rem;
    gap: 0.4rem;
  }
  
  .zoom-btn {
    width: 36px;
    height: 36px;
  }
  
  .brand-logo {
    width: 36px;
    height: 36px;
    font-size: 16px;
  }
  
  .header-spacer {
    width: 60px;
  }
  
  .tool-item {
    padding: 16px;
    min-height: 52px;
  }
  
  .tool-icon {
    font-size: 18px;
  }
  
  /* Mobile Canvas Rules */
  .canvas-container::before {
    width: 25px;
    height: 25px;
  }
  
  .ruler-horizontal {
    height: 25px;
    left: 25px;
  }
  
  .ruler-vertical {
    width: 25px;
    top: 25px;
  }
  
  .canvas-scroll-area {
    top: 25px;
    left: 25px;
  }
  
  /* Responsive AI Tools */
  .progress-steps {
    gap: 12px;
  }
  
  .step {
    padding: 10px 12px;
  }
  
  .progress-content {
    padding: 24px 16px;
  }
  
  .progress-header {
    padding: 20px 16px;
  }
  
  .progress-icon {
    width: 40px;
    height: 40px;
    font-size: 20px;
  }
}

@media (max-width: 480px) {
  .editor-header {
    padding: 0.5rem 0.75rem;
    height: 50px;
  }
  
  .editor-main {
    height: calc(100vh - 50px);
  }
  
  .brand-title {
    font-size: 16px;
  }
  
  .brand-subtitle {
    font-size: 9px;
  }
  
  .zoom-controls {
    bottom: 10px;
    right: 10px;
    padding: 0.25rem;
    gap: 0.25rem;
  }
  
  .zoom-btn {
    width: 32px;
    height: 32px;
  }
  
  .zoom-level {
    min-width: 35px;
    font-size: 12px;
  }
  
  .sidebar-left,
  .sidebar-right {
    width: 100%;
    top: 50px;
  }
  
  .mobile-sidebar-toggle {
    width: 44px;
    height: 44px;
    font-size: 16px;
  }
  
  .canvas-container::before {
    width: 20px;
    height: 20px;
  }
  
  .ruler-horizontal {
    height: 20px;
    left: 20px;
  }
  
  .ruler-vertical {
    width: 20px;
    top: 20px;
  }
  
  .canvas-scroll-area {
    top: 20px;
    left: 20px;
  }
  
  .brand-logo {
    width: 32px;
    height: 32px;
    font-size: 14px;
  }
  
  .header-spacer {
    width: 50px;
  }
  
  .autofill-panel {
    top: 50px;
  }
  
  /* Mobile AI Features */
  .progress-modal {
    width: 95%;
    margin: 0 2.5%;
  }
  
  .progress-content {
    padding: 20px 12px;
  }
  
  .progress-header {
    padding: 16px 12px;
  }
  
  .progress-icon {
    width: 36px;
    height: 36px;
    font-size: 18px;
  }
  
  .progress-header h3 {
    font-size: 18px;
  }
  
  .step {
    padding: 8px 10px;
    font-size: 13px;
  }
  
  .progress-bar {
    height: 10px;
  }
  
  .menu-item.ai-item {
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
  border-left: 3px solid #0ea5e9;
  color: #0c4a6e;
  font-weight: 500;
  margin: 1px 3px;
  border-radius: 4px;
  padding-left: 11px;
  }
}

/* Tablets y pantallas medianas */
@media (min-width: 769px) and (max-width: 1024px) {
  .sidebar-left {
    width: 260px;
  }
  
  .sidebar-right {
    width: 320px;
  }
  
  .brand-title {
    font-size: 22px;
  }
}

/* Pantallas muy grandes */
@media (min-width: 1400px) {
  .sidebar-left {
    width: 300px;
  }
  
  .sidebar-right {
    width: 380px;
  }
  
  .editor-header {
    height: 70px;
    padding: 1rem 2rem;
  }
  
  .editor-main {
    height: calc(100vh - 70px);
  }
  
  .brand-title {
    font-size: 24px;
  }
  
  .sidebar-left,
  .sidebar-right {
    top: 70px;
  }
  
  .autofill-panel {
    top: 70px;
    height: calc(100vh - 70px);
  }
  
  /* Large Screen AI Features */
  .progress-modal {
    max-width: 500px;
  }
  
  .progress-content {
    padding: 40px 32px;
  }
  
  .progress-header {
    padding: 28px 32px;
  }
  
  .progress-icon {
    width: 56px;
    height: 56px;
    font-size: 28px;
  }
  
  .progress-header h3 {
    font-size: 22px;
  }
  
  .step {
    padding: 16px 20px;
  }
  
  .progress-bar {
    height: 14px;
  }
}

/* Scrollbars personalizados */
.sidebar-left::-webkit-scrollbar,
.sidebar-right::-webkit-scrollbar {
  width: 8px;
}

.sidebar-left::-webkit-scrollbar-track,
.sidebar-right::-webkit-scrollbar-track {
  background: #f8fafc;
}

.sidebar-left::-webkit-scrollbar-thumb,
.sidebar-right::-webkit-scrollbar-thumb {
  background: #cbd5e0;
  border-radius: 4px;
}

.sidebar-left::-webkit-scrollbar-thumb:hover,
.sidebar-right::-webkit-scrollbar-thumb:hover {
  background: #a0aec0;
}

/* Focus para accesibilidad - Actualizado con AI elements */
.tool-item:focus,
.upload-area:focus,
.action-btn:focus,
.zoom-btn:focus,
.zoom-fit-btn:focus,
.mobile-sidebar-toggle:focus,
.canvas-size-select:focus,
.qty-btn:focus,
.btn-cancel:focus,
.btn-continue:focus,
.btn-apply:focus,
.close-btn:focus,
.mobile-close-btn:focus,
.menu-item:focus,
.menu-item.ai-item:focus {
  outline: 2px solid #3182ce;
  outline-offset: 2px;
}

/* Estados de carga mejorados */
.loading {
  opacity: 0.6;
  pointer-events: none;
  position: relative;
}

.loading::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 20px;
  height: 20px;
  margin: -10px 0 0 -10px;
  border: 2px solid #e2e8f0;
  border-top: 2px solid #3182ce;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/* Performance optimizations - Actualizado */
.canvas-content,
.main-canvas,
.ruler-horizontal,
.ruler-vertical,
.canvas-scroll-area,
.progress-modal,
.progress-fill {
  transform: translateZ(0);
  backface-visibility: hidden;
  perspective: 1000px;
}

/* Disable text selection on UI elements - Actualizado */
.ruler-horizontal,
.ruler-vertical,
.zoom-controls,
.mobile-sidebar-toggle,
.progress-modal,
.progress-steps {
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}

/* Optimize hover states - Actualizado */
.tool-item,
.upload-area,
.action-btn,
.zoom-btn,
.zoom-fit-btn,
.mobile-sidebar-toggle,
.color-option-visual,
.export-option,
.menu-item,
.menu-item.ai-item,
.radio-option,
.qty-btn,
.step {
  will-change: transform, background-color;
}

/* Orientation específica para móviles */
@media (max-width: 768px) and (orientation: landscape) {
  .mobile-sidebar-toggle {
    top: 5px;
  }
  
  .zoom-controls {
    bottom: 10px;
    right: 10px;
    scale: 0.9;
  }
  
  .progress-modal {
    max-height: 80vh;
    overflow-y: auto;
  }
}

/* High contrast mode support - Actualizado */
@media (prefers-contrast: high) {
  .tool-item,
  .action-btn,
  .upload-area,
  .canvas-size-select,
  .zoom-controls,
  .context-menu,
  .export-modal,
  .dpi-warning-modal,
  .progress-modal,
  .step {
    border-width: 2px;
  }
}

/* Reduced motion support - Actualizado */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  
  .mobile-sidebar-toggle,
  .sidebar-left,
  .sidebar-right,
  .mobile-overlay,
  .context-menu,
  .export-modal,
  .dpi-warning-modal,
  .progress-modal,
  .autofill-panel,
  .progress-fill,
  .progress-icon {
    animation: none;
    transition: none;
  }
}

/* Touch device optimizations - Actualizado */
@media (hover: none) and (pointer: coarse) {
  .tool-item,
  .menu-item,
  .menu-item.ai-item,
  .export-option,
  .radio-option,
  .step {
    padding: 16px;
    min-height: 56px;
  }
  
  .zoom-btn,
  .qty-btn,
  .mobile-sidebar-toggle,
  .mobile-close-btn,
  .close-btn {
    min-width: 44px;
    min-height: 44px;
  }
  
  .canvas-size-select,
  .gap-input,
  .qty-input {
    min-height: 48px;
  }
  
  .action-btn {
    min-height: 56px;
  }
  
  .btn-cancel,
  .btn-continue,
  .btn-apply {
    min-height: 48px;
  }
}

/* Focus visible improvements - Actualizado */
.tool-item:focus-visible,
.upload-area:focus-visible,
.action-btn:focus-visible,
.zoom-btn:focus-visible,
.zoom-fit-btn:focus-visible,
.mobile-sidebar-toggle:focus-visible,
.canvas-size-select:focus-visible,
.qty-btn:focus-visible,
.btn-cancel:focus-visible,
.btn-continue:focus-visible,
.btn-apply:focus-visible,
.close-btn:focus-visible,
.mobile-close-btn:focus-visible,
.menu-item:focus-visible,
.menu-item.ai-item:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
}

/* Safe area insets for notched devices - Actualizado */
@supports (padding: env(safe-area-inset-left)) {
  .editor-header {
    padding-left: max(1rem, env(safe-area-inset-left));
    padding-right: max(1rem, env(safe-area-inset-right));
  }
  
  @media (max-width: 768px) {
    .sidebar-left.mobile-open {
      padding-left: env(safe-area-inset-left);
    }
    
    .sidebar-right.mobile-open {
      padding-right: env(safe-area-inset-right);
    }
    
    .mobile-sidebar-toggle.left {
      left: max(15px, env(safe-area-inset-left));
    }
    
    .mobile-sidebar-toggle.right {
      right: max(15px, env(safe-area-inset-right));
    }
    
    .progress-modal {
      margin-left: env(safe-area-inset-left);
      margin-right: env(safe-area-inset-right);
    }
  }
}

/* Ensure proper stacking contexts - Actualizado */
.editor-header {
  isolation: isolate;
}

.sidebar-left,
.sidebar-right {
  isolation: isolate;
}

.canvas-area {
  isolation: isolate;
}

.progress-modal {
  isolation: isolate;
}

/* Final cleanup and optimizations - Actualizado */
.editor-container * {
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
}

button,
input,
select,
textarea {
  font-family: inherit;
  font-size: inherit;
  line-height: inherit;
}

/* Ensure proper rendering */
.editor-container {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

/* Mejoras específicas para el canvas en móvil - Actualizado */
@media (max-width: 768px) {
  .main-canvas {
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
  }
  
  .canvas-scroll-area {
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
  }
  
  .progress-modal {
    touch-action: manipulation;
  }
}

/* Optimización de rendimiento en dispositivos móviles - Actualizado */
@media (max-width: 768px) {
  .canvas-content {
    will-change: transform;
  }
  
  .main-canvas {
    will-change: transform;
  }
  
  .sidebar-left,
  .sidebar-right {
    will-change: transform;
  }
  
  .progress-modal {
    will-change: transform, opacity;
  }
}

/* Estilos para vectores */
.vector-indicator {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
/* ========================================== */
/* NUEVOS ESTILOS PARA PANELES DE FUNCIONALIDADES */
/* ========================================== */

/* Panel base para todas las funcionalidades */
.feature-panel {
  position: fixed;
  top: 60px;
  right: 0;
  width: 400px;
  height: calc(100vh - 60px);
  background: white;
  border-left: 1px solid #e5e7eb;
  z-index: 1001;
  display: flex;
  flex-direction: column;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.15);
  animation: panelSlideIn 0.3s ease-out;
}

@keyframes panelSlideIn {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #e5e7eb;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
}

.panel-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.panel-icon {
  width: 24px;
  height: 24px;
  color: #3b82f6;
}

.panel-title h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
}

.panel-close-btn {
  background: none;
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s;
}

.panel-close-btn:hover {
  background: rgba(107, 114, 128, 0.1);
  color: #374151;
}

.panel-content {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
}

.panel-description {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 24px;
  font-size: 14px;
}

.control-group {
  margin-bottom: 24px;
}

.control-group.half-width {
  width: 48%;
  display: inline-block;
  margin-right: 4%;
}

.control-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 12px;
}

.slider-container {
  position: relative;
}

.control-slider {
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: #e5e7eb;
  outline: none;
  -webkit-appearance: none;
  appearance: none;
  cursor: pointer;
}

.control-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #3b82f6;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.control-slider::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #3b82f6;
  cursor: pointer;
  border: none;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.slider-values {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  font-size: 12px;
  color: #9ca3af;
}

.control-hint {
  font-size: 12px;
  color: #9ca3af;
  margin-top: 4px;
  font-style: italic;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  padding: 12px 0;
  transition: all 0.2s;
}

.checkbox-label:hover {
  background: rgba(59, 130, 246, 0.05);
  border-radius: 8px;
  padding-left: 8px;
  padding-right: 8px;
}

.control-checkbox {
  display: none;
}

.checkbox-custom {
  width: 20px;
  height: 20px;
  border: 2px solid #d1d5db;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  flex-shrink: 0;
}

.control-checkbox:checked + .checkbox-custom {
  background: #3b82f6;
  border-color: #3b82f6;
}

.control-checkbox:checked + .checkbox-custom::after {
  content: '✓';
  color: white;
  font-size: 12px;
  font-weight: bold;
}

.checkbox-text {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #374151;
}

.panel-footer {
  padding: 20px 24px;
  border-top: 1px solid #e5e7eb;
  background: #f9fafb;
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}

.btn-cancel {
  padding: 12px 20px;
  background: white;
  color: #6b7280;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-cancel:hover {
  background: #f3f4f6;
  border-color: #9ca3af;
}

.btn-apply {
  padding: 12px 20px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-apply:hover {
  background: #2563eb;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.btn-apply:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

/* ========================================== */
/* ESTILOS ESPECÍFICOS PARA HALFTONE PANEL */
/* ========================================== */

.halftone-panel .panel-header {
  background: linear-gradient(135deg, #fef7ff 0%, #f3e8ff 100%);
}

.halftone-panel .panel-icon {
  color: #a855f7;
}

.pattern-selector {
  display: flex;
  gap: 12px;
  justify-content: space-between;
}

.pattern-option {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 12px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  text-align: center;
}

.pattern-option.active {
  border-color: #a855f7;
  background: rgba(168, 85, 247, 0.05);
}

.pattern-option input {
  display: none;
}

.pattern-preview {
  width: 40px;
  height: 40px;
  margin-bottom: 8px;
  border-radius: 4px;
  background: #f3f4f6;
  position: relative;
}

.dots-preview::after {
  content: '';
  position: absolute;
  inset: 8px;
  background-image: radial-gradient(circle at 6px 6px, #374151 2px, transparent 2px);
  background-size: 8px 8px;
}

.lines-preview::after {
  content: '';
  position: absolute;
  inset: 8px;
  background: repeating-linear-gradient(0deg, #374151 0px, #374151 2px, transparent 2px, transparent 6px);
}

.circles-preview::after {
  content: '';
  position: absolute;
  inset: 8px;
  background-image: radial-gradient(circle at 6px 6px, transparent 2px, #374151 2px, #374151 3px, transparent 3px);
  background-size: 8px 8px;
}

.pattern-option span {
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
}

.pattern-option.active span {
  color: #a855f7;
}

/* ========================================== */
/* ESTILOS ESPECÍFICOS PARA BG REMOVER PANEL */
/* ========================================== */

.bg-remover-panel .panel-header {
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
}

.bg-remover-panel .panel-icon {
  color: #0ea5e9;
}

.bg-remover-panel .btn-apply {
  background: #0ea5e9;
}

.bg-remover-panel .btn-apply:hover {
  background: #0284c7;
}

/* ========================================== */
/* ESTILOS ESPECÍFICOS PARA GRID DUPLICATE PANEL */
/* ========================================== */

.grid-duplicate-panel .panel-header {
  background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
}

.grid-duplicate-panel .panel-icon {
  color: #10b981;
}

.grid-duplicate-panel .btn-apply {
  background: #10b981;
}

.grid-duplicate-panel .btn-apply:hover {
  background: #059669;
}

.grid-layout {
  display: flex;
  gap: 4%;
  margin-bottom: 24px;
}

.number-input-wrapper {
  display: flex;
  align-items: center;
  background: #f9fafb;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  overflow: hidden;
}

.number-btn {
  background: white;
  border: none;
  width: 36px;
  height: 40px;
  cursor: pointer;
  font-weight: 600;
  color: #374151;
  transition: all 0.2s;
}

.number-btn:hover {
  background: #f3f4f6;
}

.number-input {
  flex: 1;
  background: transparent;
  border: none;
  padding: 8px 12px;
  text-align: center;
  font-weight: 600;
  min-width: 60px;
  height: 40px;
  outline: none;
}

.control-options {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 24px;
}

.grid-preview {
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  margin-top: 24px;
}

.preview-title {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 12px;
}

.preview-grid {
  display: grid;
  max-width: 200px;
  margin-bottom: 8px;
}

.preview-item {
  aspect-ratio: 1;
  background: #e5e7eb;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 600;
  color: #6b7280;
}

.preview-item.active {
  background: #3b82f6;
  color: white;
}

.preview-more {
  font-size: 12px;
  color: #9ca3af;
  text-align: center;
}

/* ========================================== */
/* ESTILOS ESPECÍFICOS PARA UPSCALE PANEL */
/* ========================================== */

.upscale-panel .panel-header {
  background: linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%);
}

.upscale-panel .panel-icon {
  color: #f97316;
}

.upscale-panel .btn-apply {
  background: #f97316;
}

.upscale-panel .btn-apply:hover {
  background: #ea580c;
}

.scale-selector {
  display: flex;
  gap: 12px;
  justify-content: space-between;
}

.scale-option {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 12px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  text-align: center;
}

.scale-option.active {
  border-color: #f97316;
  background: rgba(249, 115, 22, 0.05);
}

.scale-option input {
  display: none;
}

.scale-preview {
  font-size: 18px;
  font-weight: 700;
  color: #374151;
  margin-bottom: 4px;
}

.scale-option.active .scale-preview {
  color: #f97316;
}

.scale-option span:last-child {
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
}

.scale-option.active span:last-child {
  color: #f97316;
}

.method-selector {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.method-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.method-option.active {
  border-color: #f97316;
  background: rgba(249, 115, 22, 0.05);
}

.method-option input {
  display: none;
}

.method-info {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.method-name {
  font-weight: 600;
  color: #374151;
  margin-bottom: 2px;
}

.method-desc {
  font-size: 12px;
  color: #6b7280;
}

.method-option.active .method-name {
  color: #f97316;
}

.method-badge {
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.method-badge.ai {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.enhancement-options {
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  margin-top: 16px;
}

.options-title {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.upscale-info {
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  border-radius: 12px;
  padding: 16px;
  margin-top: 24px;
}

.info-title {
  font-size: 14px;
  font-weight: 600;
  color: #0c4a6e;
  margin-bottom: 12px;
}

.info-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info-label {
  font-size: 12px;
  color: #475569;
}

.info-value {
  font-size: 12px;
  font-weight: 600;
  color: #1e293b;
}

.info-value.new-size {
  color: #0ea5e9;
}

.info-value.new-dpi {
  color: #10b981;
}
.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  font-size: 13px;
  font-weight: 600;
  color: #374151;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 0;
}

.section-header i {
  color: #3b82f6;
  font-size: 14px;
}

/* Upload Section Compacta */
.upload-section {
  padding: 0 !important;
  border-bottom: 1px solid #e5e7eb;
}

.upload-area {
  margin: 16px;
  padding: 20px 16px;
  border: 2px dashed #cbd5e0;
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.upload-area:hover {
  border-color: #3182ce;
  background: rgba(49, 130, 206, 0.02);
}

.upload-icon {
  font-size: 24px;
  margin-bottom: 8px;
  color: #9ca3af;
}

.upload-text {
  margin-bottom: 8px;
  color: #6b7280;
  font-size: 13px;
}

.upload-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 8px;
  font-size: 12px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 auto 8px;
}

.upload-btn:hover {
  background: #2563eb;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.upload-hint {
  font-size: 11px;
  color: #9ca3af;
  line-height: 1.3;
}


.quality-grid {
  padding: 16px 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.quality-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: 6px;
  transition: all 0.2s;
  background: #f9fafb;
}

.quality-item:hover {
  background: rgba(255, 255, 255, 0.8);
}

.quality-indicator {
  width: 12px;
  height: 12px;
  border-radius: 3px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.quality-indicator.optimal { background: #22c55e; }   /* Verde */
.quality-indicator.good { background: #eab308; }      /* Amarillo */
.quality-indicator.bad { background: #f97316; }       /* Naranja */
.quality-indicator.terrible { background: #ef4444; }  /* Rojo */
.quality-indicator.minimum { background: #7c2d12; }   /* Rojo oscuro */



.quality-label {
  font-size: 12px;
  font-weight: 600;
  color: #374151;
  line-height: 1;
}

.quality-value {
  font-size: 10px;
  color: #6b7280;
  margin-top: 1px;
}

.quality-status {
  font-size: 10px;
  color: #9ca3af;
  flex-shrink: 0;
}

/* Tools Section Compacta */
.tools-section {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.tools-grid {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 13px;
  flex: 1;
}

.tool-row {
  display: flex;
  gap: 6px;
  align-items: stretch;
}

.tool-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px 8px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 11px;
  min-height: 60px;
  text-align: center;
  justify-content: center;
  position: relative;
  touch-action: manipulation;
}

.tool-btn:hover:not(.disabled) {
  background: #f8fafc;
  border-color: #cbd5e0;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.tool-btn.active {
  background: #dbeafe;
  border-color: #3b82f6;
  color: #1d4ed8;
}

.tool-btn.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.tool-btn.disabled:hover {
  background: white;
  border-color: #e5e7eb;
  transform: none;
  box-shadow: none;
}

.tool-btn i {
  font-size: 16px;
  color: #6b7280;
  transition: color 0.2s;
}

.tool-btn:hover:not(.disabled) i,
.tool-btn.active i {
  color: #3b82f6;
}

.tool-btn span {
  font-weight: 500;
  color: #374151;
  line-height: 1.2;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100%;
}

/* AI Tools específicos */
.ai-row .tool-btn {
  background: linear-gradient(135deg, #fef7ff 0%, #f3e8ff 100%);
  border-color: #e9d5ff;
}

.ai-row .tool-btn:hover:not(.disabled) {
  background: linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%);
  border-color: #a855f7;
}

.ai-row .tool-btn i {
  color: #a855f7;
}

.ai-btn.disabled {
  background: #f9fafb !important;
  border-color: #e5e7eb !important;
}

.ai-btn.disabled i {
  color: #9ca3af !important;
}

/* View Tools */
.view-btn {
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
  border-color: #bae6fd;
}

.view-btn:hover:not(.disabled) {
  background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%);
  border-color: #0ea5e9;
}

.view-btn i {
  color: #0ea5e9;
}

/* Object Tools */
.obj-btn {
  background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
  border-color: #a7f3d0;
}

.obj-btn:hover:not(.disabled) {
  background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
  border-color: #10b981;
}

.obj-btn i {
  color: #10b981;
}

.obj-btn.danger {
  background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
  border-color: #fecaca;
}

.obj-btn.danger:hover:not(.disabled) {
  background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
  border-color: #ef4444;
}

.obj-btn.danger i {
  color: #ef4444;
}

/* Background Menu Compacto */
.background-menu {
  margin-top: 8px;
  padding: 12px 16px;
  background: #f8fafc;
  border-top: 1px solid #e5e7eb;
  animation: slideDown 0.2s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.bg-options {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.bg-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 4px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;
  touch-action: manipulation;
}

.bg-option:hover {
  background: rgba(59, 130, 246, 0.05);
}

.bg-option.active {
  border-color: #3b82f6;
  background: rgba(59, 130, 246, 0.1);
}

.bg-preview {
  width: 24px;
  height: 24px;
  border-radius: 4px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.bg-preview.white { background: #ffffff; }
.bg-preview.gray { background: #6b7280; }
.bg-preview.red { background: #dc2626; }
.bg-preview.green { background: #16a34a; }
.bg-preview.blue { background: #2563eb; }

.bg-preview.transparent-pattern {
  background: 
    linear-gradient(45deg, #e5e7eb 25%, transparent 25%), 
    linear-gradient(-45deg, #e5e7eb 25%, transparent 25%), 
    linear-gradient(45deg, transparent 75%, #e5e7eb 75%), 
    linear-gradient(-45deg, transparent 75%, #e5e7eb 75%);
  background-size: 6px 6px;
  background-position: 0 0, 0 3px, 3px -3px, -3px 0px;
}

.bg-option span {
  font-size: 10px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
}

.bg-option.active span {
  color: #3b82f6;
}

/* Expand icon para botones con submenús */
.expand-icon {
  position: absolute;
  top: 4px;
  right: 4px;
  font-size: 8px;
  opacity: 0.6;
  transition: transform 0.2s;
}

.expand-icon.rotated {
  transform: rotate(180deg);
}

/* ========================================== */
/* RESPONSIVE PARA PANELES */
/* ========================================== */

@media (max-width: 768px) {
  .context-menu {
    min-width: 160px;
    max-width: 180px;
  }
  
  .menu-item {
    padding: 10px 14px;
    min-height: 44px;
  }
  
  .submenu {
    min-width: 140px;
  }
  .feature-panel {
    width: 100%;
    top: 0;
    height: 100vh;
  }
  
  .panel-content {
    padding: 20px 16px;
  }
  
  .panel-footer {
    padding: 16px;
  }
  
  .pattern-selector,
  .scale-selector {
    flex-direction: column;
    gap: 8px;
  }
  
  .pattern-option,
  .scale-option {
    flex-direction: row;
    justify-content: flex-start;
    gap: 12px;
    text-align: left;
  }
  
  .grid-layout {
    flex-direction: column;
    gap: 16px;
  }
  
  .control-group.half-width {
    width: 100%;
    display: block;
    margin-right: 0;
  }
}
@media (max-width: 768px) {
  .tools-grid {
    padding: 12px;
  }
  
  .tool-row {
    gap: 4px;
  }
  
  .tool-btn {
    min-height: 56px;
    padding: 10px 6px;
    font-size: 10px;
  }
  
  .tool-btn i {
    font-size: 14px;
  }
  
  .quality-grid {
    padding: 12px;
  }
  
  .quality-item {
    padding: 6px 10px;
  }
  
  .upload-area {
    margin: 12px;
    padding: 16px 12px;
  }
  
  .bg-options {
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
  }
  
  .bg-option {
    padding: 6px 4px;
  }
}

@media (max-width: 480px) {
  .tool-btn {
    min-height: 52px;
    padding: 8px 4px;
    font-size: 9px;
  }
  
  .tool-btn i {
    font-size: 12px;
  }
  
  .tool-btn span {
    font-size: 9px;
  }
  
  .bg-preview {
    width: 20px;
    height: 20px;
  }
  
  .bg-option span {
    font-size: 9px;
  }
}

/* Animaciones mejoradas */
@keyframes toolHover {
  from { transform: translateY(0); }
  to { transform: translateY(-2px); }
}

.tool-btn:hover:not(.disabled) {
  animation: toolHover 0.2s ease-out forwards;
}

/* Estados de loading para herramientas AI */
.tool-btn .fa-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Mejoras de accesibilidad */
.tool-btn:focus,
.bg-option:focus,
.upload-area:focus {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

/* Performance optimizations */
.tool-btn,
.bg-option,
.upload-area,
.quality-item {
  will-change: transform, background-color;
}
@media (max-width: 480px) {
  .panel-header {
    padding: 16px;
  }
  
  .panel-title h3 {
    font-size: 16px;
  }
  
  .control-label {
    font-size: 13px;
  }
  
  .btn-apply,
  .btn-cancel {
    padding: 12px 16px;
    font-size: 14px;
  }
  
}
</style>