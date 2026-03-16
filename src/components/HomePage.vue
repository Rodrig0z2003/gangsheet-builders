<template>
  <div class="home-container">
    <Head>
      <title>DTF Gang Sheet Builder | AI Design Tools & 300 DPI Printing</title>
      <meta name="description" content="Create unlimited DTF gang sheets with AI tools, halftone effects, color separation, and 300 DPI exports. Perfect for custom t-shirt printing and bulk orders.">
      <meta name="keywords" content="DTF gang sheet builder, custom DTF printing, DTF transfers online, AI background removal DTF, high resolution DTF prints, DTF printing software, bulk gang sheet design">
      
      <meta property="og:type" content="website">
      <meta property="og:url" content="https://gangsheetbuilder.com/">
      <meta property="og:title" content="DTF Gang Sheet Builder | AI Design Tools & 300 DPI Printing">
      <meta property="og:description" content="Create unlimited DTF gang sheets with AI tools, halftone effects, color separation, and 300 DPI exports. Perfect for custom t-shirt printing and bulk orders.">
      <meta property="og:image" content="https://gangsheetbuilder.com/og-image.jpg">

      <meta property="twitter:card" content="summary_large_image">
      <meta property="twitter:url" content="https://gangsheetbuilder.com/">
      <meta property="twitter:title" content="DTF Gang Sheet Builder | AI Design Tools & 300 DPI Printing">
      <meta property="twitter:description" content="Create unlimited DTF gang sheets with AI tools, halftone effects, color separation, and 300 DPI exports. Perfect for custom t-shirt printing and bulk orders.">
      <meta property="twitter:image" content="https://gangsheetbuilder.com/og-image.jpg">

      <link rel="canonical" href="https://gangsheetbuilder.com/" />

      <component :is="'script'" v-for="(s, i) in structuredData" :key="i" :type="s.type" v-html="s.innerHTML" />
    </Head>

    <nav class="navbar">
      <div class="nav-content">
        <div class="logo">
          <img src="/logo.jpeg" alt="Gang Sheet Builder Logo" class="logo-image" width="182" height="50">
        </div>
        <div class="nav-menu">
          <a href="#home" class="nav-link" @click.prevent="smoothScrollTo('home', 1200)">Home</a>
          <a href="#features" class="nav-link" @click.prevent="smoothScrollTo('features', 1200)">Features</a>
          <a href="#how-it-works" class="nav-link" @click.prevent="smoothScrollTo('how-it-works', 1200)">How It Works</a>
          <a href="#pricing" class="nav-link" @click.prevent="smoothScrollTo('pricing', 1200)">Pricing</a>
          <a href="#contact" class="nav-link" @click.prevent="smoothScrollTo('contact', 1200)">Contact</a>
        </div>
        <div class="nav-actions">
          <button class="login-btn" @click="showLogin = true">
            Sign In
          </button>
        </div>
      </div>
    </nav>

    <main>
      <section id="home" class="hero-section">
        <div class="hero-wrapper">
          <div class="hero-content">
            <div class="hero-badge">
              ✨ Professional tool for designers
            </div>
            
            <h1 class="hero-title">
              DTF Gang Sheet Builder – AI Tools for
              <span class="title-highlight">Custom Printing & High-Resolution Transfers</span>
            </h1>
            
            <p class="hero-subtitle">
              Create unlimited DTF gang sheets with AI tools, halftone effects, color separation, and 300 DPI exports. Perfect for custom t-shirt printing and bulk orders.
            </p>

            <div class="hero-actions">
              <button class="cta-primary" @click="goToDesign">
                <span>Start Free</span>
                <i class="fas fa-arrow-right"></i>
              </button>
              <button class="cta-secondary" @click="goToDesign">
                <i class="fas fa-play"></i>
                <span>View Demo</span>
              </button>
            </div>
          </div>

          <div class="hero-visual">
            <div class="design-mockup">
              <div class="mockup-header">
                <div class="mockup-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div class="mockup-title">Gang Sheet Builder</div>
                <div class="mockup-actions">
                  <div class="mockup-btn save">Save Design</div>
                </div>
              </div>
              <div class="mockup-content">
                <div class="editor-interface">
                  <div class="editor-sidebar">
                    <div class="sidebar-section">
                      <div class="sidebar-title">Tools</div>
                      <div class="tool-item active">
                        <i class="fas fa-mouse-pointer"></i>
                      </div>
                      <div class="tool-item">
                        <i class="fas fa-crop"></i>
                      </div>
                      <div class="tool-item">
                        <i class="fas fa-magic"></i>
                      </div>
                      <div class="tool-item">
                        <i class="fas fa-eraser"></i>
                      </div>
                    </div>
                    
                    <div class="sidebar-section">
                      <div class="sidebar-title">Effects</div>
                      <div class="tool-item">
                        <i class="fas fa-adjust"></i>
                      </div>
                      <div class="tool-item">
                        <i class="fas fa-eye-dropper"></i>
                      </div>
                      <div class="tool-item">
                        <i class="fas fa-palette"></i>
                      </div>
                    </div>
                    
                    <div class="sidebar-section">
                      <div class="sidebar-title">Images</div>
                      <div class="image-item"></div>
                      <div class="image-item"></div>
                      <div class="image-item"></div>
                    </div>
                    
                    <div class="sidebar-section">
                      <div class="sidebar-title">AI Tools</div>
                      <div class="tool-item ai-tool">
                        <i class="fas fa-brain"></i>
                      </div>
                      <div class="tool-item ai-tool">
                        <i class="fas fa-cut"></i>
                      </div>
                    </div>
                  </div>
                  
                  <div class="editor-canvas">
                    <div class="canvas-header">
                      <div class="canvas-info">22" × 24"</div>
                      <div class="zoom-controls">
                        <span>45%</span>
                        <i class="fas fa-search-plus"></i>
                      </div>
                    </div>
                    <div class="canvas-area">
                      <div class="canvas-grid">
                        <div class="canvas-workspace">
                          <div class="canvas-ruler-top">
                            <div class="ruler-mark" v-for="i in 11" :key="i">{{ i * 2 }}</div>
                          </div>
                          <div class="canvas-ruler-left">
                            <div class="ruler-mark" v-for="i in 12" :key="i">{{ i * 2 }}</div>
                          </div>
                          <div class="canvas-main">
                            <div class="canvas-grid-lines"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div class="editor-panel">
                    <div class="panel-section">
                      <div class="panel-title">Canvas Size</div>
                      <div class="size-display">22" × 24"</div>
                    </div>
                    <div class="panel-section">
                      <div class="panel-title">Actions</div>
                      <div class="action-btn primary">Export</div>
                      <div class="action-btn secondary">Preview</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" class="canvas-section">
        <div class="canvas-container">
          <div class="canvas-header">
            <h2 class="canvas-title">Choose Canvas Size for DTF Gang Sheet Creation</h2>
            <p class="canvas-subtitle">Width is fixed at 22 inches. Select your desired height for optimal DTF printing.</p>
          </div>

          <div class="canvas-content">
            <div class="preview-card">
              <h3 class="preview-title">Canvas Preview</h3>
              <div class="preview-container">
                <div class="canvas-preview" :style="getPreviewStyle()">
                  <div class="canvas-dimensions">22" × {{ selectedHeight }}"</div>
                </div>
              </div>
              <div class="canvas-info">
                <div class="canvas-specs">
                  <div class="spec-item">
                    <div class="spec-label">Dimensions</div>
                    <div class="spec-value">22" × {{ selectedHeight }}"</div>
                  </div>
                  <div class="spec-item">
                    <div class="spec-label">Total Area</div>
                    <div class="spec-value">{{ getTotalArea() }} sq in</div>
                  </div>
                  <div class="spec-item">
                    <div class="spec-label">Aspect Ratio</div>
                    <div class="spec-value">{{ getAspectRatio() }}</div>
                  </div>
                </div>
                <div class="canvas-badges">
                  <div class="canvas-badge">
                    <i class="fas fa-check-circle"></i>
                    <span>Print Ready</span>
                  </div>
                  <div class="canvas-badge">
                    <i class="fas fa-eye"></i>
                    <span>300 DPI</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="controls-card">
              <div class="controls-header">
                <h3 class="controls-title">Canvas Configuration</h3>
                <p class="controls-subtitle">Customize your canvas dimensions</p>
              </div>

              <div class="input-section">
                <div class="input-group">
                  <label class="input-label">
                    <span class="label-text">WIDTH</span>
                    <span class="label-badge fixed">FIXED</span>
                  </label>
                  <div class="input-wrapper">
                    <input 
                      type="number" 
                      :value="22" 
                      disabled 
                      class="input-field disabled"
                    >
                    <span class="input-unit">inches</span>
                    <div class="input-icon">
                      <i class="fas fa-lock"></i>
                    </div>
                  </div>
                </div>

                <div class="input-group">
                  <label class="input-label">
                    <span class="label-text">HEIGHT</span>
                    <span class="label-value">{{ selectedHeight }}"</span>
                  </label>
                  <div class="input-wrapper">
                    <input 
                      type="number" 
                      v-model="selectedHeight" 
                      :min="24" 
                      :max="300" 
                      class="input-field"
                      @input="validateHeight"
                    >
                    <span class="input-unit">inches</span>
                    <div class="input-icon active">
                      <i class="fas fa-arrows-alt-v"></i>
                    </div>
                  </div>
                  
                  <div class="slider-section">
                    <div class="slider-container">
                      <input 
                        type="range" 
                        :value="getSliderValue()" 
                        :min="0" 
                        :max="10" 
                        :step="1"
                        class="height-slider"
                        @input="updateHeightFromSlider"
                      >
                      <div class="slider-track"></div>
                    </div>
                    <div class="slider-labels">
                      <span class="slider-label">24"</span>
                      <span class="slider-label current">{{ selectedHeight }}"</span>
                      <span class="slider-label">300"</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="quick-sizes-section">
                <div class="quick-sizes-header">
                  <h4 class="quick-sizes-title">
                    <i class="fas fa-bolt"></i>
                    Quick Sizes
                  </h4>
                </div>
                <div class="quick-sizes-grid">
                  <button 
                    v-for="size in quickSizes" 
                    :key="size"
                    @click="selectedHeight = size"
                    :class="['quick-size-btn', { active: selectedHeight == size }]"
                  >
                    <span class="size-number">{{ size }}"</span>
                    <span class="size-label">22×{{ size }}</span>
                  </button>
                </div>
              </div>

              <button class="start-design-btn" @click="showLogin = true">
                <div class="btn-content">
                  <i class="fas fa-paint-brush"></i>
                  <span class="btn-text">Start Design</span>
                  <i class="fas fa-arrow-right"></i>
                </div>
                <div class="btn-glow"></div>
              </button>
            </div>

            <div class="professional-features-unified">
              <div class="features-unified-header">
                <div class="unified-badge">
                  <span>🚀 Professional Tools</span>
                </div>
                <h3 class="unified-title">Everything You Need for DTF Printing</h3>
                <p class="unified-subtitle">Advanced features for professional DTF gang sheet creation</p>
              </div>

              <div class="featured-tools-grid">
                <div class="featured-tool">
                  <div class="tool-icon">
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                  </div>
                  <h4>Smart Sizing</h4>
                  <p>Auto-optimization up to 22" x 300"</p>
                </div>

                <div class="featured-tool">
                  <div class="tool-icon">
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                    </svg>
                  </div>
                  <h4>300 DPI Quality</h4>
                  <p>Professional resolution output</p>
                </div>

                <div class="featured-tool">
                  <div class="tool-icon">
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                    </svg>
                  </div>
                  <h4>AI Editing</h4>
                  <p>Smart background removal</p>
                </div>

                <div class="featured-tool">
                  <div class="tool-icon">
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                  </div>
                  <h4>Vectorization</h4>
                  <p>Convert to scalable vectors</p>
                </div>
              </div>

              <div class="additional-features">
                <div class="features-compact-list">
                  <div class="feature-item-mini">
                    <i class="fas fa-palette"></i>
                    <span>Halftone Effects</span>
                  </div>
                  <div class="feature-item-mini">
                    <i class="fas fa-grip-lines"></i>
                    <span>Smart Guides</span>
                  </div>
                  <div class="feature-item-mini">
                    <i class="fas fa-upload"></i>
                    <span>Multi-Format</span>
                  </div>
                  <div class="feature-item-mini">
                    <i class="fas fa-copy"></i>
                    <span>Bulk Processing</span>
                  </div>
                </div>
              </div>

              <div class="features-cta">
                <button class="features-cta-btn" @click="showLogin = true">
                  <span>Try All Features</span>
                  <i class="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" class="how-it-works-section">
        <div class="how-it-works-container">
          <div class="section-header">
            <h2 class="section-title">Create Your Gang Sheet in 3 Simple Steps</h2>
            <p class="section-subtitle">From design upload to print-ready file in minutes.</p>
          </div>
          <div class="steps-grid">
            <div class="step-card">
              <div class="step-icon-wrapper">
                <div class="step-number">1</div>
                <i class="fas fa-cloud-upload-alt step-icon"></i>
              </div>
              <h3 class="step-title">Upload & Arrange</h3>
              <p class="step-description">Upload your PNG, SVG, or JPG designs. Use our smart guides to arrange, resize, and rotate them on the canvas to maximize space.</p>
            </div>
            <div class="step-card">
              <div class="step-icon-wrapper">
                <div class="step-number">2</div>
                <i class="fas fa-magic step-icon"></i>
              </div>
              <h3 class="step-title">Use AI Tools</h3>
              <p class="step-description">Enhance your images with one-click AI background removal, apply professional halftone effects, or convert bitmaps to vectors for ultimate quality.</p>
            </div>
            <div class="step-card">
              <div class="step-icon-wrapper">
                <div class="step-number">3</div>
                <i class="fas fa-file-download step-icon"></i>
              </div>
              <h3 class="step-title">Export & Print</h3>
              <p class="step-description">Preview your final gang sheet and export it as a print-ready, 300 DPI file in PNG, PDF, or SVG format, ready for any DTF printer.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" class="pricing-section">
        <div class="pricing-container">
          <div class="pricing-header">
            <div class="pricing-badge">
              <span>💎 Simple Pricing</span>
            </div>
            <h2 class="pricing-title">Why Choose Our DTF Gang Sheet Builder?</h2>
            <p class="pricing-subtitle">Start creating professional DTF gang sheets today with our flexible pricing options</p>
          </div>

          <div class="pricing-grid">
            <div class="pricing-card pro popular">
              <div class="popular-badge">Most Popular</div>
              <div class="plan-header">
                <div class="plan-icon">
                  <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                  </svg>
                </div>
                <h3 class="plan-name">Professional</h3>
                <div class="plan-price">
                  <span class="price-amount">$19.99</span>
                  <span class="price-period">/month</span>
                </div>
                <p class="plan-description">For serious designers and small businesses</p>
              </div>
              
              <div class="plan-features">
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>Unlimited designs and projects</span>
                </div>
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>All canvas sizes (up to 22x300") with custom dimensions</span>
                </div>
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>AI-powered background removal and smart object detection</span>
                </div>
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>Advanced vectorization tools and SVG optimization</span>
                </div>
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>Professional halftone effects and color separation</span>
                </div>
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>High-resolution exports: PNG, PDF, SVG (300 DPI)</span>
                </div>
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>Batch processing and bulk design operations</span>
                </div>
              </div>

              <form action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_top" class="paypal-form" ref="professionalForm">
                <input type="hidden" name="cmd" value="_s-xclick" />
                <input type="hidden" name="hosted_button_id" value="2VL3ER5CD89MU" />
                <input type="hidden" name="on0" value="Plan A Professional"/>
                <input type="hidden" name="os0" value="12 moths service Plan A"/>
                <input type="hidden" name="currency_code" value="USD" />
                              
                <button type="button" @click="submitPayPalForm('professionalForm')" class="plan-button paypal-btn">
                  <i class="fab fa-paypal"></i>
                  Subscribe with PayPal
                </button>
              </form>
            </div>

            <div class="pricing-card enterprise">
              <div class="plan-header">
                <div class="plan-icon">
                  <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                  </svg>
                </div>
                <h3 class="plan-name">Enterprise</h3>
                <div class="plan-price">
                  <span class="price-amount">$299</span>
                  <span class="price-period">/year</span>
                </div>
                <p class="plan-description">White-Label Subdomain</p>
                <div class="branded-url">
                  <div class="url-label">Your branded URL:</div>
                  <div class="url-example">gangsheetbuilder.yourdomain</div>
                </div>
              </div>
              
              <div class="plan-features">
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>Unlimited designs and projects</span>
                </div>
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>All canvas sizes (up to 22x300") with custom dimensions</span>
                </div>
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>AI-powered background removal and smart object detection</span>
                </div>
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>Advanced vectorization tools and SVG optimization</span>
                </div>
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>Professional halftone effects and color separation</span>
                </div>
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>High-resolution exports: PNG, PDF, SVG (300 DPI)</span>
                </div>
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>Batch processing and bulk design operations</span>
                </div>
                
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>Custom branding</span>
                </div>
                <div class="feature-check">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span>3 staff seats</span>
                </div>
              </div>

              <form action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_top" class="paypal-form" ref="enterpriseForm">
                <input type="hidden" name="cmd" value="_s-xclick" />
                <input type="hidden" name="hosted_button_id" value="EP4VVYQFVTXUA" />
                <input type="hidden" name="on0" value="White-Label Subdomain "/>
                <input type="hidden" name="os0" value="White-Label Subdomain $ 299.00 per year" />
                <input type="hidden" name="currency_code" value="USD" />
                
                <button type="button" @click="submitPayPalForm('enterpriseForm')" class="plan-button paypal-btn">
                  <i class="fab fa-paypal"></i>
                  Subscribe with PayPal
                </button>
              </form>
            </div>
          </div>

          <div class="pricing-footer">
            <p class="footer-text">All plans include our core features and regular updates. No hidden fees.</p>
            <div class="payment-methods">
              <span class="payment-text">We accept:</span>
              <div class="payment-icons">
                <div class="payment-icon">💳</div>
                <div class="payment-icon">🏦</div>
                <div class="payment-icon">📱</div>
              </div>
            </div>
          </div>

          <div class="start-designing-section">
            <h2 class="start-designing-title">Start Designing Today</h2>
            <p class="start-designing-text">Get instant access to our DTF Gang Sheet Builder and start creating professional, print-ready gang sheets in minutes. Perfect for screen printing shops, DTF transfer suppliers, and apparel brands.</p>
          </div>
        </div>
      </section>

<section id="faq" class="faq-section">
        <div class="faq-container">
          <div class="section-header">
            <h2 class="section-title">Frequently Asked Questions</h2>
            <p class="section-subtitle">Have questions? We've got answers. If you need more help, feel free to contact us.</p>
          </div>
          <div class="faq-grid">
            <div 
              class="faq-item" 
              :class="{ 'active': activeFaq === 0 }" 
              @click="toggleFaq(0)"
            >
              <h3 class="faq-question">
                What is a DTF Gang Sheet?
                <i class="fas" :class="{ 'fa-chevron-up': activeFaq === 0, 'fa-chevron-down': activeFaq !== 0 }"></i>
              </h3>
              <div class="faq-answer-content" :style="{ maxHeight: activeFaq === 0 ? '200px' : '0' }">
                <p class="faq-answer-text">A DTF Gang Sheet is a large sheet that contains multiple designs arranged together to be printed at once using Direct-to-Film (DTF) technology. This method is highly efficient for bulk orders and custom apparel businesses as it saves material and printing time.</p>
              </div>
            </div>
            <div 
              class="faq-item" 
              :class="{ 'active': activeFaq === 1 }" 
              @click="toggleFaq(1)"
            >
              <h3 class="faq-question">
                What resolution should my images be?
                <i class="fas" :class="{ 'fa-chevron-up': activeFaq === 1, 'fa-chevron-down': activeFaq !== 1 }"></i>
              </h3>
              <div class="faq-answer-content" :style="{ maxHeight: activeFaq === 1 ? '200px' : '0' }">
                <p class="faq-answer-text">For the best print quality, we strongly recommend using images with a resolution of 300 DPI (Dots Per Inch). Our builder supports high-resolution exports to ensure your transfers are sharp and professional. Lower resolution images may appear pixelated or blurry when printed.</p>
              </div>
            </div>
            <div 
              class="faq-item" 
              :class="{ 'active': activeFaq === 2 }" 
              @click="toggleFaq(2)"
            >
              <h3 class="faq-question">
                Can I remove the background from my images?
                <i class="fas" :class="{ 'fa-chevron-up': activeFaq === 2, 'fa-chevron-down': activeFaq !== 2 }"></i>
              </h3>
              <div class="faq-answer-content" :style="{ maxHeight: activeFaq === 2 ? '200px' : '0' }">
                <p class="faq-answer-text">Yes! Our DTF Gang Sheet Builder includes an AI-powered background removal tool. With just one click, you can get a clean, transparent background ready for printing on any color garment. This feature works best with clear subjects and contrast.</p>
              </div>
            </div>
            <div 
              class="faq-item" 
              :class="{ 'active': activeFaq === 3 }" 
              @click="toggleFaq(3)"
            >
              <h3 class="faq-question">
                What file formats can I upload and export?
                <i class="fas" :class="{ 'fa-chevron-up': activeFaq === 3, 'fa-chevron-down': activeFaq !== 3 }"></i>
              </h3>
              <div class="faq-answer-content" :style="{ maxHeight: activeFaq === 3 ? '200px' : '0' }">
                <p class="faq-answer-text">You can upload common image formats like PNG, JPEG, and SVG. For exporting, our tool provides high-quality, print-ready files in PNG (with transparency), PDF, and SVG formats, all optimized for DTF printing at 300 DPI.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" class="contact-section">
        <div class="contact-container">
          <div class="contact-grid">
            <div class="contact-info">
              <div class="contact-header">
                <h2 class="contact-title">Contact Us</h2>
                <p class="contact-subtitle">Ready to start creating amazing gang sheets? We're here to help you every step of the way.</p>
              </div>

              <div class="contact-methods">
                <div class="contact-method">
                  <div class="method-icon">
                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                    </svg>
                  </div>
                  <div class="method-content">
                    <h4>Phone Support</h4>
                    <p>(866) 634-4767</p>
                    <span class="method-hours">Mon-Fri 9AM-6PM </span>
                  </div>
                </div>

                <div class="contact-method">
                  <div class="method-icon">
                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <div class="method-content">
                    <h4>Email Support</h4>
                    <p>info@bvgraphicsca.com</p>
                    <span class="method-hours">Response within 24 hours</span>
                  </div>
                </div>
                
                <div class="contact-method live-support" @click="toggleChat">
                  <div class="method-icon">
                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.677a.952.952 0 01-.363-1.118L2 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                    </svg>
                  </div>
                  <div class="method-content">
                    <h4>Live Support</h4>
                    <p>Chat with an expert</p>
                    <span class="method-hours">Mon-Fri 9AM-6PM </span>
                  </div>
                </div>

                <div class="contact-method">
                  <div class="method-icon">
                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                  </div>
                  <div class="method-content">
                    <h4>Address</h4>
                    <p>457 W. Allen Ave. # 101<br>San Dimas CA 91773</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="contact-form-container">
              <div class="contact-form-card">
                <h3>Send us a Message</h3>
                <p>Have a question? We'd love to hear from you.</p>
                
                <form class="contact-form" @submit.prevent="handleContactSubmit">
                  <div class="form-row">
                    <div class="form-group">
                      <label for="firstName">First Name</label>
                      <input type="text" id="firstName" name="firstName" v-model="contactForm.firstName" required>
                    </div>
                    <div class="form-group">
                      <label for="lastName">Last Name</label>
                      <input type="text" id="lastName" name="lastName" v-model="contactForm.lastName" required>
                    </div>
                  </div>
                  
                  <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" v-model="contactForm.email" required>
                  </div>
                  
                  <div class="form-group">
                    <label for="subject">Subject</label>
                    <select id="subject" name="subject" v-model="contactForm.subject" required>
                      <option value="">Select a topic</option>
                      <option value="sales">Sales Inquiry</option>
                      <option value="support">Technical Support</option>
                      <option value="billing">Billing Question</option>
                      <option value="partnership">Partnership</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div class="form-group">
                    <label for="message">Message</label>
                    <textarea id="message" name="message" rows="5" placeholder="Tell us how we can help you..." v-model="contactForm.message" required></textarea>
                  </div>
                  
                  <button type="submit" class="contact-submit-btn">
                    <span>Send Message</span>
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                    </svg>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
        <div class="footer-container">
            <div class="footer-content">
              <div class="footer-main">
                <div class="footer-logo">
                  <img src="/logo.jpeg" alt="Gang Sheet Builder Logo" class="logo-image">
                </div>
                <p class="footer-description">
                  Professional gang sheet design made simple. Built for creators, designers, and businesses worldwide.
                </p>
                <div class="social-links">
                  <a href="https://www.facebook.com/profile.php?id=100022316513020" target="_blank" rel="noopener noreferrer" class="social-link">
                    <i class="fab fa-facebook"></i>
                  </a>
                  <a href="#" class="social-link">
                    <i class="fab fa-twitter"></i>
                  </a>
                  <a href="#" class="social-link">
                    <i class="fab fa-linkedin"></i>
                  </a>
                  <a href="#" class="social-link">
                    <i class="fab fa-instagram"></i>
                  </a>
                </div>
              </div>
    
              <div class="footer-column">
                <h4 class="footer-column-title">Contact Us</h4>
                <div class="contact-info">
                  <div class="contact-item">
                    <i class="fas fa-phone"></i>
                    <span>(866) 634-4767</span>
                  </div>
                  <div class="contact-item">
                    <i class="fas fa-envelope"></i>
                    <span>info@bvgraphicsca.com</span>
                  </div>
                </div>
              </div>
    
              <div class="footer-column">
                <h4 class="footer-column-title">Address</h4>
                <div class="location-info">
                  <div class="location-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>457 W. Allen Ave. # 101 San Dimas CA 91773</span>
                  </div>
                </div>
              </div>
            </div>
    
            <div class="footer-bottom">
              <div class="footer-bottom-content">
                <div class="footer-bottom-left">
                  <div class="footer-static-logo">
                    <div class="static-logo-icon">
                      <i class="fas fa-magic"></i>
                    </div>
                    <span class="static-logo-text">DTF</span>
                  </div>
                  <span class="copyright">B V Graphics CA LLC. All rights reserved. Copyright ©2024</span>
                </div>
                <div class="footer-badge">
                  <span>Designed with <strong>Gang Sheet Builder</strong></span>
                </div>
              </div>
            </div>
          </div>
    </footer>

    <div class="chat-widget-container" @click="toggleChat">
        <div class="chat-icon">
          <i class="fas fa-comment-dots"></i>
        </div>
      </div>
      
      <div v-if="showChatModal" class="chat-modal-container">
        <div class="chat-header">
          <div class="agent-info">
            <div class="agent-avatar">
              <i class="fas fa-robot"></i>
            </div>
            <div class="agent-details">
              <h4 class="agent-name">Gang Sheet Assistant</h4>
              <span class="agent-status">Online</span>
            </div>
          </div>
          <div class="actions">
            <i class="fas fa-times" @click="toggleChat"></i>
          </div>
        </div>
        <div class="chat-body">
          <div class="message agent">
            Hello! I am your Gang Sheet Builder assistant. I am here to help you from Monday to Friday, 9 AM to 6 PM. How can I assist you today?        </div>
          </div>
        <div class="chat-footer">
          <input type="text" placeholder="Escribe un mensaje...">
          <div class="input-actions">
            <i class="fas fa-paperclip"></i>
            <button class="send-btn">
              <i class="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </div>
  
      <div v-if="showLogin" class="modal-overlay" @click="showLogin = false">
        <div class="modal-content" @click.stop>
          <div class="modal-header">
            <div class="modal-header-content">
              <div class="modal-logo">
                <div class="modal-logo-icon">
                  <i class="fas fa-magic"></i>
                </div>
                <h3>Gang Sheet Builder</h3>
              </div>
              <p class="modal-subtitle">Sign in to your account</p>
            </div>
            <button class="close-btn" @click="showLogin = false">
              <i class="fas fa-times"></i>
            </button>
          </div>
          
          <div class="modal-body">
            <form @submit.prevent="handleLogin" class="login-form">
              <div class="input-group">
                <label for="loginEmail">Email Address</label>
                <div class="input-with-icon">
                  <i class="fas fa-envelope input-icon"></i>
                  <input 
                    type="email" 
                    id="loginEmail"
                    v-model="loginForm.email"
                    placeholder="Enter your email"
                    required
                    class="input-with-icon-field"
                  >
                </div>
              </div>
              
              <div class="input-group">
                <label for="loginPassword">Password</label>
                <div class="input-with-icon">
                  <i class="fas fa-lock input-icon"></i>
                  <input 
                    type="password" 
                    id="loginPassword"
                    v-model="loginForm.password"
                    placeholder="Enter your password"
                    required
                    class="input-with-icon-field"
                  >
                </div>
              </div>
  
              <div v-if="loginError" class="error-message">
                <i class="fas fa-exclamation-circle"></i>
                {{ loginError }}
              </div>
  
              <div class="form-options">
                <label class="checkbox-container">
                  <input type="checkbox" v-model="rememberMe">
                  <span class="checkmark"></span>
                  Remember me
                </label>
                <a href="#" class="forgot-password">Forgot password?</a>
              </div>
              
              <button type="submit" class="login-submit">
                <span>Sign In</span>
                <i class="fas fa-arrow-right"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
  
      <div v-if="showEmailVerification" class="modal-overlay" @click="closeAllModals">
        <div class="modal-content verification-modal" @click.stop>
          <div class="modal-header">
            <div class="modal-header-content">
              <div class="modal-logo">
                <div class="modal-logo-icon">
                  <i class="fas fa-envelope-open"></i>
                </div>
                <h3>Verify Your Email</h3>
              </div>
              <p class="modal-subtitle">We've sent a verification code to {{ verificationForm.email }}</p>
            </div>
            <button class="close-btn" @click="closeAllModals">
              <i class="fas fa-times"></i>
            </button>
          </div>
          
          <div class="modal-body">
            <form @submit.prevent="handleEmailVerification" class="verification-form">
              <div class="input-group">
                <label for="verificationCode">Verification Code</label>
                <div class="verification-input-container">
                  <input 
                    type="text" 
                    id="verificationCode"
                    v-model="verificationForm.code"
                    placeholder="Enter 6-digit code"
                    maxlength="6"
                    required
                    class="verification-input"
                  >
                </div>
              </div>
  
              <div v-if="verificationError" class="error-message">
                <i class="fas fa-exclamation-circle"></i>
                {{ verificationError }}
              </div>
  
              <div v-if="verificationSent" class="success-message">
                <i class="fas fa-check-circle"></i>
                Verification code sent successfully!
              </div>
  
              <div class="verification-actions">
                <button type="submit" class="verification-submit">
                  <span>Verify Email</span>
                  <i class="fas fa-check"></i>
                </button>
                
                <button type="button" @click="resendVerificationCode" class="resend-btn">
                  <i class="fas fa-redo"></i>
                  <span>Resend Code</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
  </div>
</template>

<script>
export default {
  name: 'HomePage',
  data() {
    return {
      // Tus datos existentes
      showLogin: false,
      showEmailVerification: false,
      isLoggedIn: false,
      userEmail: '',
      showChatModal: false,
      selectedHeight: 24,
      quickSizes: [24, 36, 48, 60, 72, 84, 96, 108, 120, 240, 300],
      showAllFeatures: false,
      loginForm: { email: '', password: '' },
      contactForm: { firstName: '', lastName: '', email: '', subject: '', message: '' },
      verificationForm: { email: '', code: '' },
      loginError: '',
      verificationError: '',
      rememberMe: false,
      verificationSent: false,

      // ✅ CORRECCIÓN: Se añade 'activeFaq' para el acordeón
      activeFaq: null,
      
      // Datos Estructurados para SEO
      structuredData: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "DTF Gang Sheet Builder",
            "applicationCategory": "DesignApplication",
            "operatingSystem": "Web",
            "description": "An online tool to create custom DTF (Direct-to-Film) gang sheets with AI-powered features like background removal, vectorization, and high-resolution 300 DPI exports.",
            "offers": {
              "@type": "Offer",
              "price": "19.99",
              "priceCurrency": "USD",
              "category": "subscription"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "258"
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://gangsheetbuilder.com/"
            }
          })
        },
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Gang Sheet Builder",
            "url": "https://gangsheetbuilder.com/",
            "logo": "https://gangsheetbuilder.com/logo.jpeg",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+1-866-634-4767",
              "contactType": "customer service"
            },
            "sameAs": [
              "https://www.facebook.com/profile.php?id=100022316513020"
            ]
          })
        },
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [{
              "@type": "Question",
              "name": "What is a DTF Gang Sheet?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A DTF Gang Sheet is a large sheet that contains multiple designs arranged together to be printed at once using Direct-to-Film (DTF) technology. This method is highly efficient for bulk orders and custom apparel businesses as it saves material and printing time."
              }
            },{
              "@type": "Question",
              "name": "What resolution should my images be?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "For the best print quality, we strongly recommend using images with a resolution of 300 DPI (Dots Per Inch). Our builder supports high-resolution exports to ensure your transfers are sharp and professional."
              }
            },{
              "@type": "Question",
              "name": "Can I remove the background from my images?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! Our DTF Gang Sheet Builder includes an AI-powered background removal tool. With just one click, you can get a clean, transparent background ready for printing on any color garment."
              }
            }]
          })
        }
      ]
    };
  },
  methods: {
    // ✅ CORRECCIÓN: Nuevo método para el acordeón
    toggleFaq(index) {
      if (this.activeFaq === index) {
        this.activeFaq = null; // Cierra la pregunta si ya está abierta
      } else {
        this.activeFaq = index; // Abre la nueva pregunta
      }
    },

    // Tus métodos existentes
    submitPayPalForm(formRefName) {
      this.$refs[formRefName].submit();
    },
    handleLogin() {
      const validEmail = 'admin@gangsheet.com';
      const validPassword = 'admin123';
      if (this.loginForm.email === validEmail && this.loginForm.password === validPassword) {
        console.log('Login exitoso');
        this.showLogin = false;
        this.loginError = '';
        this.userEmail = this.loginForm.email;
        this.verificationForm.email = this.loginForm.email;
        this.showEmailVerification = true;
        this.verificationSent = true;
        this.loginForm = {
          email: '',
          password: ''
        };
      } else {
        this.loginError = 'Email o contraseña incorrectos';
      }
    },
    handleEmailVerification() {
      const validCode = '123456';
      if (this.verificationForm.code === validCode) {
        console.log('Email verificado exitosamente');
        this.showEmailVerification = false;
        this.verificationError = '';
        this.isLoggedIn = true;
        this.verificationForm = {
          email: this.userEmail,
          code: ''
        };
      } else {
        this.verificationError = 'Código de verificación incorrecto';
      }
    },
    resendVerificationCode() {
      this.verificationSent = true;
      this.verificationError = '';
      console.log('Código de verificación reenviado');
      setTimeout(() => {
        this.verificationSent = false;
      }, 3000);
    },
    closeAllModals() {
      this.showLogin = false;
      this.showEmailVerification = false;
      this.showChatModal = false;
      this.loginError = '';
      this.verificationError = '';
    },
    toggleChat() {
      this.showChatModal = !this.showChatModal;
    },
    validateHeight() {
      if (this.selectedHeight < 24) {
        this.selectedHeight = 24;
      } else if (this.selectedHeight > 300) {
        this.selectedHeight = 300;
      }
      if (!this.quickSizes.includes(this.selectedHeight)) {
        const closest = this.quickSizes.reduce((prev, curr) =>
          Math.abs(curr - this.selectedHeight) < Math.abs(prev - this.selectedHeight) ? curr : prev
        );
        this.selectedHeight = closest;
      }
    },
    getSliderValue() {
      return this.quickSizes.indexOf(this.selectedHeight);
    },
    updateHeightFromSlider(event) {
      const sliderIndex = parseInt(event.target.value);
      this.selectedHeight = this.quickSizes[sliderIndex];
    },
    handleContactSubmit() {
      console.log('Formulario de contacto enviado:', this.contactForm);
      alert('Mensaje enviado correctamente. Te contactaremos pronto.');
      this.contactForm = {
        firstName: '',
        lastName: '',
        email: '',
        subject: '',
        message: ''
      };
    },
    showContactForm() {
      this.smoothScrollTo('contact', 1200);
    },
    scrollToCanvasSection() {
      document.getElementById('features').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      this.smoothScrollTo('features', 1200);
    },
    smoothScrollTo(elementId, duration = 1000) {
      const targetElement = document.getElementById(elementId);
      if (!targetElement) return;
      const targetPosition = targetElement.offsetTop - 80;
      const startPosition = window.pageYOffset;
      const distance = targetPosition - startPosition;
      let startTime = null;
      function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const ease = progress < 0.5 ?
          4 * progress * progress * progress :
          1 - Math.pow(-2 * progress + 2, 3) / 2;
        window.scrollTo(0, startPosition + distance * ease);
        if (timeElapsed < duration) {
          requestAnimationFrame(animation);
        }
      }
      requestAnimationFrame(animation);
    },
    goToDesign() {
      this.$router.push('/design');
    },
    getTotalArea() {
      return (22 * this.selectedHeight).toLocaleString();
    },
    getAspectRatio() {
      const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
      const divisor = gcd(22, this.selectedHeight);
      const w = 22 / divisor;
      const h = this.selectedHeight / divisor;
      return `${w}:${h}`;
    },
    getPreviewStyle() {
      const realRatio = this.selectedHeight / 22;
      const baseWidth = 120;
      let finalHeight = baseWidth * realRatio;
      const maxHeight = 280;
      const minHeight = 140;
      const minWidth = 60;
      if (finalHeight > maxHeight) {
        finalHeight = maxHeight;
      } else if (finalHeight < minHeight) {
        finalHeight = minHeight;
      }
      let finalWidth = finalHeight / realRatio;
      finalWidth = Math.max(finalWidth, minWidth);
      if (this.selectedHeight >= 240) {
        finalWidth = Math.max(finalWidth, 80);
      }
      return {
        width: `${Math.round(finalWidth)}px`,
        height: `${Math.round(finalHeight)}px`
      };
    }
  }
}
</script>


<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.navbar .logo-image {
  height: 50px; /* <-- Cambia este valor al tamaño que quieras */
  width: auto;
}
.logo-image {
  height: 40px; /* Ajusta la altura según necesites */
  width: auto;  /* Mantiene la proporción original de la imagen */
}

.footer .logo-image {
  height: 50px; /* O el mismo tamaño que el del menú */
  width: auto;
}
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow-x: hidden;
}

.home-container {
  box-sizing: border-box;
  margin: 0 -8px -10px -8px;
  padding: 0 0 10px 0;
  min-height: calc(100vh + 10px);
  width: calc(100% + 16px);
  background: #ffffff;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  overflow-x: hidden;
  position: relative;
}

/* Navigation */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  z-index: 100;
}

.nav-content {
  max-width: 1600px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

/* ============================================= */
/* == CSS ADICIONAL PARA SECCIONES DE SEO == */
/* ============================================= */

/* Estilos de encabezado de sección compartidos */
.section-header {
  text-align: center;
  margin-bottom: 3rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.section-title {
  font-size: 2.25rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.75rem;
  line-height: 1.2;
}

.section-subtitle {
  font-size: 1.1rem;
  color: #6b7280;
  line-height: 1.6;
}

/* Sección "How It Works" */
.how-it-works-section {
  padding: 5rem 2rem;
  background-color: #ffffff;
}

.how-it-works-container {
  max-width: 1400px;
  margin: 0 auto;
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  position: relative;
}

.step-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 1.5rem;
  padding: 2.5rem 2rem;
  text-align: center;
  transition: all 0.3s ease;
}

.step-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
  border-color: #bfdbfe;
}

.step-icon-wrapper {
  position: relative;
  margin: 0 auto 1.5rem;
  width: 80px;
  height: 80px;
}

.step-number {
  position: absolute;
  top: -10px;
  left: -10px;
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #f59e0b, #d97706);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  font-weight: 700;
  border: 3px solid white;
  z-index: 2;
}

.step-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  border-radius: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
}

.step-title {
  font-size: 1.375rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.75rem;
}

.step-description {
  color: #4b5563;
  line-height: 1.6;
}

/* Sección de Testimonios */
.testimonial-section {
  padding: 5rem 2rem;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
}

.testimonial-container {
  max-width: 1200px;
  margin: 0 auto;
}

.testimonial-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.testimonial-card {
  background: white;
  padding: 2.5rem;
  border-radius: 1.5rem;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
}

.testimonial-rating {
  font-size: 1.25rem;
  color: #f59e0b;
  margin-bottom: 1rem;
}

.testimonial-quote {
  font-size: 1.05rem;
  font-style: italic;
  color: #374151;
  line-height: 1.7;
  border-left: 3px solid #3b82f6;
  padding-left: 1.5rem;
  margin: 0 0 1.5rem 0;
  flex-grow: 1;
}

.testimonial-author {
  margin-top: auto;
  text-align: left;
}

.author-name {
  font-weight: 600;
  color: #111827;
  margin: 0;
}

.author-title {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
}


/* Sección de FAQ (Preguntas Frecuentes) */
.faq-section {
  padding: 5rem 2rem;
  background-color: #ffffff;
}

.faq-container {
  max-width: 1400px;
  margin: 0 auto;
}

.faq-grid {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.faq-item {
  cursor: pointer;
  padding: 1.5rem 2rem;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  background-color: #ffffff;
  transition: all 0.3s ease;
  overflow: hidden; /* Importante para la animación de altura */
}

.faq-item.active {
  background-color: #f0f4f8; /* Un ligero cambio de fondo cuando está activo */
  border-color: #3b82f6;
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1.2rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 0; /* No margin-bottom aquí, se maneja con la altura del contenido */
  padding-right: 1rem; /* Espacio para el icono */
}
.faq-question i {
  font-size: 1rem;
  color: #6b7280;
  transition: transform 0.3s ease;
}

.faq-item.active .faq-question i {
  color: #3b82f6;
}

.faq-answer-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.5s ease-out; /* Transición suave para expandir/colapsar */
}

.faq-answer-text {
  padding-top: 1rem; /* Espacio entre pregunta y respuesta */
  margin: 0;
  font-size: 1rem;
  color: #4b5563;
  line-height: 1.7;
}

.faq-answer {
  color: #4b5563;
  line-height: 1.7;
  padding-top: 0.75rem;
  border-top: 1px solid #e2e8f0;
  margin: 0;
}

/* Mejoras responsive para las nuevas secciones */
@media (max-width: 1024px) {
  .steps-grid,
  .testimonial-grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 768px) {
  .faq-question {
    font-size: 1.1rem;
  }
  .faq-answer-text {
    font-size: 0.95rem;
  }
}
@media (max-width: 768px) {
  .section-title {
    font-size: 1.75rem;
  }
  .section-subtitle {
    font-size: 1rem;
  }
  .how-it-works-section,
  .testimonial-section,
  .faq-section {
    padding: 3rem 1rem;
  }
}
.logo-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
}

.logo-text {
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
}

/* Menú de navegación */
.nav-menu {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-link {
  color: #6b7280;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.95rem;
  transition: color 0.2s ease;
  position: relative;
}

.nav-link:hover {
  color: #3b82f6;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: #3b82f6;
  transition: width 0.2s ease;
}

.nav-link:hover::after {
  width: 100%;
}

.login-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.login-btn:hover {
  background: #1d4ed8;
  transform: translateY(-1px);
}

/* Hero Section */
.hero-section {
  padding: 8rem 0 4rem;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
  position: relative;
  overflow: hidden;
  width: 100%;
  max-width: 100%;
  margin: 0;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(59,130,246,0.1)" stroke-width="0.5"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
  opacity: 0.3;
}

.hero-wrapper {
  max-width: 1600px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  width: 100%;
  padding: 0 2rem;
  position: relative;
  z-index: 2;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.75rem 1.5rem;
  background: rgba(59, 130, 246, 0.15);
  border: 1px solid rgba(96, 165, 250, 0.3);
  border-radius: 50px;
  font-size: 0.875rem;
  color: #60a5fa;
  margin-bottom: 2rem;
  backdrop-filter: blur(20px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
}

.hero-title {
  font-size: 3.75rem;
  font-weight: 900;
  color: #f8fafc;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.title-highlight {
  background: linear-gradient(135deg, #3b82f6 0%, #60a5fa 50%, #93c5fd 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: none;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: #cbd5e1;
  line-height: 1.7;
  margin-bottom: 2.5rem;
  opacity: 0.9;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
}

.cta-primary {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
  border: none;
  padding: 1.25rem 2.5rem;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
  font-size: 1.1rem;
}

.cta-primary:hover {
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  transform: translateY(-3px);
  box-shadow: 0 12px 35px rgba(59, 130, 246, 0.4);
}

.cta-secondary {
  background: rgba(248, 250, 252, 0.1);
  color: #f8fafc;
  border: 2px solid rgba(248, 250, 252, 0.2);
  padding: 1.25rem 2.5rem;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: all 0.3s ease;
  backdrop-filter: blur(20px);
  font-size: 1.1rem;
}

.cta-secondary:hover {
  border-color: #60a5fa;
  background: rgba(96, 165, 250, 0.15);
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(96, 165, 250, 0.2);
}

/* Hero Visual */
.hero-visual {
  display: flex;
  justify-content: center;
  align-items: center;
}

.design-mockup {
  background: white;
  border-radius: 20px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  border: 1px solid #e2e8f0;
  overflow: hidden;
  width: 100%;
  max-width: 700px;
  transform: scale(1);
}

.mockup-header {
  background: #f9fafb;
  padding: 1.5rem;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.mockup-dots {
  display: flex;
  gap: 0.75rem;
}

.mockup-dots span {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #e5e7eb;
}

.mockup-dots span:nth-child(1) { background: #ef4444; }
.mockup-dots span:nth-child(2) { background: #f59e0b; }
.mockup-dots span:nth-child(3) { background: #10b981; }

.mockup-title {
  font-size: 1.125rem;
  color: #6b7280;
  font-weight: 600;
  flex: 1;
  text-align: center;
}

.mockup-actions {
  display: flex;
  gap: 0.75rem;
}

.mockup-btn {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mockup-btn.save {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.mockup-content {
  padding: 0;
  height: 420px;
  overflow: hidden;
}

/* Editor Interface con sidebar más ancho */
.editor-interface {
  display: grid;
  grid-template-columns: 90px 1fr 120px;
  height: 100%;
  background: #f8fafc;
}

/* Left Sidebar más ancho */
.editor-sidebar {
  background: #374151;
  padding: 1.5rem 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 90px;
}

.sidebar-section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.sidebar-title {
  font-size: 0.75rem;
  color: #9ca3af;
  text-transform: uppercase;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-align: center;
  margin-bottom: 0.25rem;
}

.tool-item {
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #d1d5db;
  font-size: 1.125rem;
  cursor: pointer;
  transition: all 0.2s ease;
  margin: 0 auto;
  position: relative;
}

.tool-item.active {
  background: #3b82f6;
  color: white;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
}

.tool-item:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: scale(1.05);
}

/* Herramientas AI con estilo especial */
.tool-item.ai-tool {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(124, 58, 237, 0.2));
  border: 1px solid rgba(139, 92, 246, 0.3);
}

.tool-item.ai-tool:hover {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(124, 58, 237, 0.3));
  border-color: rgba(139, 92, 246, 0.5);
}

.image-item {
  width: 48px;
  height: 36px;
  background: linear-gradient(135deg, #60a5fa, #3b82f6);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  margin: 0 auto 0.5rem;
  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.2);
  position: relative;
}

.image-item:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

/* Indicadores de tipo de imagen */
.image-item:nth-child(1)::after {
  content: 'PNG';
  position: absolute;
  bottom: 2px;
  right: 2px;
  font-size: 0.5rem;
  color: white;
  font-weight: 600;
}

.image-item:nth-child(2)::after {
  content: 'SVG';
  position: absolute;
  bottom: 2px;
  right: 2px;
  font-size: 0.5rem;
  color: white;
  font-weight: 600;
}

.image-item:nth-child(3)::after {
  content: 'JPG';
  position: absolute;
  bottom: 2px;
  right: 2px;
  font-size: 0.5rem;
  color: white;
  font-weight: 600;
}

/* Main Canvas */
.editor-canvas {
  background: white;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}

.canvas-header {
  padding: 0.5rem;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f9fafb;
  height: 35px;
  flex-shrink: 0;
}

.canvas-info {
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
}

.zoom-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: #6b7280;
}

.zoom-controls i {
  font-size: 0.875rem;
  color: #3b82f6;
  cursor: pointer;
  transition: all 0.2s ease;
}

.zoom-controls i:hover {
  transform: scale(1.1);
}

.canvas-area {
  flex: 1;
  padding: 0.75rem;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  background: #f8fafc;
  overflow: hidden;
  height: calc(100% - 35px);
}

.canvas-grid {
  width: 280px;
  height: 280px;
  background: white;
  border: 3px solid #3b82f6;
  border-radius: 12px;
  position: relative;
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
  overflow: hidden;
  margin-top: 0;
}

/* Canvas Workspace */
.canvas-workspace {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: 25px 1fr;
  grid-template-rows: 25px 1fr;
  background: #f8fafc;
}

/* Reglas superiores */
.canvas-ruler-top {
  grid-column: 2;
  grid-row: 1;
  background: #e5e7eb;
  border-bottom: 1px solid #d1d5db;
  display: flex;
  align-items: center;
  font-size: 0.65rem;
  color: #6b7280;
  padding: 0 6px;
  overflow: hidden;
}

.canvas-ruler-top .ruler-mark {
  flex: 1;
  text-align: center;
  border-right: 1px solid #d1d5db;
  font-weight: 500;
  padding: 2px;
}

/* Reglas izquierdas */
.canvas-ruler-left {
  grid-column: 1;
  grid-row: 2;
  background: #e5e7eb;
  border-right: 1px solid #d1d5db;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  font-size: 0.65rem;
  color: #6b7280;
  padding: 6px 0;
}

.canvas-ruler-left .ruler-mark {
  writing-mode: vertical-rl;
  text-orientation: mixed;
  font-weight: 500;
  padding: 2px;
}

/* Esquina superior izquierda */
.canvas-workspace::before {
  content: '';
  grid-column: 1;
  grid-row: 1;
  background: #d1d5db;
  border-bottom: 1px solid #9ca3af;
  border-right: 1px solid #9ca3af;
}

/* Grid de líneas más definido */
.canvas-grid-lines {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    linear-gradient(rgba(59, 130, 246, 0.15) 1px, transparent 1px),
    linear-gradient(90deg, rgba(59, 130, 246, 0.15) 1px, transparent 1px),
    linear-gradient(rgba(59, 130, 246, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px);
  background-size: 25px 25px, 25px 25px, 5px 5px, 5px 5px;
  pointer-events: none;
}

/* Bordes rojos del canvas más grandes */
.canvas-main::after {
  content: '';
  position: absolute;
  top: 15px;
  left: 15px;
  right: 15px;
  bottom: 15px;
  border: 2px solid #ef4444;
  border-radius: 6px;
  pointer-events: none;
}

/* Eliminar todos los estilos de elementos anteriores */
.design-element,
.element-content,
.element-1, .element-2, .element-3, .element-4, .element-5, 
.element-6, .element-7, .element-8, .element-9 {
  display: none;
}

/* Right Panel */
.editor-panel {
  background: #f9fafb;
  border-left: 1px solid #e5e7eb;
  padding: 1.25rem 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.panel-section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.panel-title {
  font-size: 0.75rem;
  color: #6b7280;
  text-transform: uppercase;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-align: center;
}

.size-display {
  font-size: 0.875rem;
  font-weight: 700;
  color: #374151;
  text-align: center;
  padding: 0.75rem;
  background: white;
  border-radius: 6px;
  border: 1px solid #d1d5db;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.action-btn {
  padding: 0.75rem 0.5rem;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-bottom: 0.5rem;
}

.action-btn.primary {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.action-btn.secondary {
  background: white;
  color: #374151;
  border: 1px solid #d1d5db;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* Canvas Section - OPTIMIZADA CON RESPONSIVE MEJORADO */
.canvas-section {
  padding: 3rem 1rem 2rem;
  background: #f8fafc;
}

.canvas-container {
  max-width: 1400px;
  margin: 0 auto;
}

.canvas-header {
  text-align: center;
  margin-bottom: 3rem;
}

/* TÍTULOS RESPONSIVOS ARREGLADOS */
.canvas-title {
  font-size: 1.875rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.5rem;
  line-height: 1.2;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.canvas-subtitle {
  font-size: 1rem;
  color: #6b7280;
  margin-bottom: 2rem;
  line-height: 1.5;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.canvas-content {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 2rem;
  align-items: start;
}

/* Preview Card - BALANCEADA */
.preview-card {
  background: white;
  border-radius: 1.2rem;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  border: 1px solid #e2e8f0;
  height: 100%;
  min-height: 420px;
  display: flex;
  flex-direction: column;
}

.preview-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 1.25rem;
  text-align: center;
}

.preview-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 240px;
  background: #f8fafc;
  border-radius: 0.875rem;
  border: 2px dashed #cbd5e1;
  margin-bottom: 1rem;
  flex: 1;
  padding: 1.5rem;
}

.canvas-preview {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  border-radius: 10px;
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4);
  transition: all 0.3s ease;
  min-width: 120px;
  min-height: 150px;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.canvas-preview::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23dots)"/></svg>');
  pointer-events: none;
}

.canvas-dimensions {
  font-size: 1.25rem;
  font-weight: 800;
  color: white;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 2;
}

.canvas-info {
  background: #f8fafc;
  border-radius: 0.875rem;
  padding: 1rem;
  border: 1px solid #e5e7eb;
}

.canvas-specs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 1rem;
}

.spec-item {
  text-align: center;
}

.spec-label {
  font-size: 0.75rem;
  color: #6b7280;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.25rem;
}

.spec-value {
  font-size: 0.875rem;
  color: #111827;
  font-weight: 700;
}

.canvas-badges {
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding-top: 0.75rem;
  border-top: 1px solid #e5e7eb;
}

.canvas-badge {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem 0.75rem;
  background: white;
  border-radius: 50px;
  border: 1px solid #d1d5db;
  font-size: 0.75rem;
  color: #374151;
  font-weight: 600;
}

.canvas-badge i {
  color: #10b981;
  font-size: 0.625rem;
}

/* Controls Card - BALANCEADA */
.controls-card {
  background: white;
  border-radius: 1.5rem;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  border: 1px solid #e2e8f0;
  height: 100%;
  min-height: 420px;
  display: flex;
  flex-direction: column;
}

/* Controls Header - BALANCEADO */
.controls-header {
  text-align: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #f1f5f9;
  position: relative;
}

.controls-header::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 2px;
  background: linear-gradient(90deg, #3b82f6, #6366f1);
  border-radius: 1px;
}

.controls-title {
  font-size: 1.375rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.5rem;
}

.controls-subtitle {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
}

/* Input Section - BALANCEADA */
.input-section {
  margin-bottom: 1.5rem;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.input-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.label-text {
  font-size: 0.875rem;
  font-weight: 700;
  color: #374151;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.label-badge {
  font-size: 0.65rem;
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.label-badge.fixed {
  background: #fef3c7;
  color: #92400e;
  border: 1px solid #fbbf24;
}

.label-value {
  font-size: 0.875rem;
  font-weight: 700;
  color: #3b82f6;
  background: #eff6ff;
  padding: 0.25rem 0.75rem;
  border-radius: 6px;
  border: 1px solid #bfdbfe;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-field {
  width: 100%;
  padding: 1rem 3.5rem 1rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  background: white;
  transition: all 0.3s ease;
}

.input-field:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
}

.input-field.disabled {
  background: #f9fafb;
  color: #9ca3af;
  cursor: not-allowed;
  border-color: #e5e7eb;
}

.input-unit {
  position: absolute;
  right: 4rem;
  color: #6b7280;
  font-size: 0.875rem;
  font-weight: 600;
  background: #f8fafc;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  border: 1px solid #e5e7eb;
}

.input-icon {
  position: absolute;
  right: 1rem;
  width: 32px;
  height: 32px;
  background: #f3f4f6;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9ca3af;
  font-size: 0.875rem;
}

.input-icon.active {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: white;
  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.3);
}

/* Slider Section - COMPACTA */
.slider-section {
  margin-top: 1rem;
}

.slider-container {
  position: relative;
  margin-bottom: 0.75rem;
}

.height-slider {
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: #e5e7eb;
  outline: none;
  -webkit-appearance: none;
  appearance: none;
  position: relative;
}

.height-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  cursor: pointer;
  box-shadow: 0 3px 8px rgba(59, 130, 246, 0.4);
  border: 2px solid white;
}

.height-slider::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  cursor: pointer;
  border: 2px solid white;
  box-shadow: 0 3px 8px rgba(59, 130, 246, 0.4);
}

.slider-labels {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.5rem;
}

.slider-label {
  font-size: 0.7rem;
  color: #6b7280;
  font-weight: 500;
  background: #f8fafc;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  border: 1px solid #e5e7eb;
}

.slider-label.current {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: white;
  font-weight: 700;
  border-color: #2563eb;
  box-shadow: 0 2px 6px rgba(59, 130, 246, 0.3);
}

/* Quick Sizes Section - COMPACTA */
.quick-sizes-section {
  margin-bottom: 1rem;
}

.quick-sizes-header {
  margin-bottom: 0.75rem;
}

.quick-sizes-title {
  font-size: 0.875rem;
  font-weight: 700;
  color: #374151;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
}

.quick-sizes-title i {
  color: #f59e0b;
  font-size: 0.75rem;
}

.quick-sizes-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
}

.quick-size-btn {
  padding: 0.5rem 0.25rem;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  background: white;
  color: #6b7280;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.125rem;
  position: relative;
  overflow: hidden;
}

.quick-size-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1), transparent);
  transition: left 0.5s ease;
}

.quick-size-btn:hover::before {
  left: 100%;
}

.quick-size-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
  transform: translateY(-1px);
  box-shadow: 0 3px 8px rgba(59, 130, 246, 0.15);
}

.quick-size-btn.active {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  border-color: #1d4ed8;
  color: white;
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
}

.size-number {
  font-size: 0.9rem;
  font-weight: 800;
  line-height: 1;
}

.size-label {
  font-size: 0.65rem;
  opacity: 0.8;
  font-weight: 500;
}

/* Start Design Button - COMPACTO */
.start-design-btn {
  width: 100%;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  border: none;
  padding: 0;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;
  margin-top: 0.75rem;
  box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
}

.btn-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 0.875rem 1.5rem;
  position: relative;
  z-index: 2;
}

.btn-text {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.025em;
}

.btn-glow {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transition: left 0.6s ease;
}

.start-design-btn:hover .btn-glow {
  left: 100%;
}

.start-design-btn:hover {
  background: linear-gradient(135deg, #1d4ed8, #1e40af);
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.5);
  transform: translateY(-2px);
}

.start-design-btn:active {
  transform: translateY(0px);
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
}

/* Professional Features - BALANCEADA */
.professional-features-unified {
  background: white;
  border-radius: 1.5rem;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  border: 1px solid #e2e8f0;
  height: 100%;
  min-height: 420px;
  display: flex;
  flex-direction: column;
}

.features-unified-header {
  text-align: center;
  margin-bottom: 2rem;
}

.unified-badge {
  display: inline-block;
  padding: 0.5rem 1.25rem;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  color: white;
  border-radius: 50px;
  font-size: 0.8rem;
  font-weight: 600;
  margin-bottom: 1rem;
  box-shadow: 0 2px 8px rgba(99, 102, 241, 0.3);
}

.unified-title {
  font-size: 1.375rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.75rem;
  line-height: 1.3;
}

.unified-subtitle {
  font-size: 0.9rem;
  color: #6b7280;
  line-height: 1.5;
  max-width: 400px;
  margin: 0 auto;
}

/* Featured Tools Grid - BALANCEADA */
.featured-tools-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.featured-tool {
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.25rem;
  text-align: center;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.featured-tool::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #3b82f6, #6366f1);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease;
}

.featured-tool:hover::before {
  transform: scaleX(1);
}

.featured-tool:hover {
  background: white;
  border-color: #3b82f6;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
  transform: translateY(-2px);
}

.tool-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin: 0 auto 0.75rem;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.25);
  transition: all 0.3s ease;
}

.featured-tool:hover .tool-icon {
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(59, 130, 246, 0.35);
}

.featured-tool h4 {
  font-size: 0.95rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.375rem;
  line-height: 1.3;
}

.featured-tool p {
  font-size: 0.8rem;
  color: #6b7280;
  line-height: 1.4;
  margin: 0;
}

/* Additional Features - BALANCEADA */
.additional-features {
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  flex: 1;
}

.features-compact-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
}

.feature-item-mini {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.5rem;
  background: white;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  transition: all 0.2s ease;
}

.feature-item-mini:hover {
  border-color: #3b82f6;
  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.1);
}

.feature-item-mini i {
  color: #3b82f6;
  font-size: 0.875rem;
  width: 14px;
  text-align: center;
  flex-shrink: 0;
}

.feature-item-mini span {
  font-size: 0.8rem;
  color: #374151;
  font-weight: 500;
}

/* CTA Section - BALANCEADA */
.features-cta {
  margin-top: auto;
}

.features-cta-btn {
  width: 100%;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: white;
  border: none;
  padding: 0.875rem 1.5rem;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.features-cta-btn:hover {
  background: linear-gradient(135deg, #1d4ed8, #1e40af);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
}

/* Features Section */
.features-section {
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  position: relative;
  overflow: hidden;
}

.features-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid2" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(99,102,241,0.05)" stroke-width="1"/></pattern></defs><rect width="100" height="100" fill="url(%23grid2)"/></svg>');
}

.features-container {
  max-width: 1600px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 2;
}

.features-header {
  margin-bottom: 4rem;
}

.features-badge {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  color: white;
  border-radius: 50px;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
}

.features-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.features-description {
  font-size: 1.125rem;
  color: #6b7280;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 2rem;
  max-width: 1800px;
  margin: 0 auto 4rem;
}

.feature-item {
  background: white;
  padding: 2.5rem 1.5rem;
  border-radius: 20px;
  text-align: center;
  border: 1px solid #e5e7eb;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.feature-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.8), transparent);
  transform: translateX(-100%);
  transition: transform 0.6s ease;
}

.feature-item:hover::before {
  transform: translateX(100%);
}

.feature-item:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.15);
  border-color: rgba(59, 130, 246, 0.2);
}

.feature-icon {
  width: 70px;
  height: 70px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 2rem;
  color: white;
  font-size: 1.75rem;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.feature-item:hover .feature-icon {
  transform: scale(1.1);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.25);
}

.feature-icon.blue {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.feature-icon.green {
  background: linear-gradient(135deg, #10b981, #059669);
}

.feature-icon.purple {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.feature-icon.orange {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.feature-icon.red {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.feature-icon.teal {
  background: linear-gradient(135deg, #14b8a6, #0d9488);
}

.feature-item h3 {
  font-size: 1.375rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 1rem;
  line-height: 1.3;
}

.feature-item p {
  color: #6b7280;
  line-height: 1.6;
  font-size: 1rem;
}

/* SEO Content Section */
.seo-content-section {
  margin-top: 4rem;
  padding: 3rem 2rem;
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  border: 1px solid #e2e8f0;
}

.seo-title {
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 2rem;
  text-align: center;
}

.seo-features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.seo-feature {
  text-align: center;
  padding: 1.5rem;
  background: #f8fafc;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  transition: all 0.3s ease;
}

.seo-feature:hover {
  background: white;
  border-color: #3b82f6;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
  transform: translateY(-2px);
}

.seo-feature h4 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 1rem;
}

.seo-feature p {
  color: #6b7280;
  line-height: 1.6;
  font-size: 0.9375rem;
}

/* Pricing Section */
.pricing-section {
  padding: 8rem 2rem;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
}

.pricing-container {
  max-width: 1600px;
  margin: 0 auto;
}

.pricing-header {
  text-align: center;
  margin-bottom: 4rem;
}

.pricing-badge {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  color: white;
  border-radius: 50px;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
}

.pricing-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.pricing-subtitle {
  font-size: 1.125rem;
  color: #6b7280;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 3rem;
  margin-bottom: 3rem;
  justify-content: center;
  max-width: 1100px;
  margin-left: auto;
  margin-right: auto;
}

.pricing-card {
  background: white;
  border-radius: 1.5rem;
  padding: 2.5rem 2rem;
  border: 2px solid #e5e7eb;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  width: 100%;
  display: flex;
  flex-direction: column;
  min-height: 620px;
}

.pricing-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1);
}

.pricing-card.popular {
  border-color: #3b82f6;
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.15);
}

.popular-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-size: 0.75rem;
  font-weight: 600;
}

.plan-header {
  text-align: center;
  margin-bottom: 2rem;
}

.plan-icon {
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin: 0 auto 1.5rem;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.pricing-card.enterprise .plan-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.plan-name {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 1rem;
}

.plan-price {
  margin-bottom: 1rem;
}

.price-amount {
  font-size: 3rem;
  font-weight: 800;
  color: #111827;
  line-height: 1;
}

.price-period {
  font-size: 1rem;
  color: #6b7280;
  font-weight: 500;
}

.plan-description {
  color: #6b7280;
  line-height: 1.5;
}

.branded-url {
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 0.75rem 1rem;
  margin: 1rem 0 0.5rem 0;
  text-align: center;
}

.url-label {
  font-size: 0.8rem;
  color: #6b7280;
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.url-example {
  font-size: 0.85rem;
  color: #3b82f6;
  font-weight: 700;
  font-family: 'Monaco', 'Consolas', monospace;
  background: white;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  border: 1px solid #bfdbfe;
  display: inline-block;
  word-break: break-all;
}

.plan-features {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
  min-height: 320px;
  flex: 1;
}

.feature-check {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.25rem 0;
}

.feature-check svg {
  color: #3b82f6;
  flex-shrink: 0;
  margin-top: 0.125rem;
}

.feature-check span {
  color: #374151;
  font-size: 0.9rem;
  line-height: 1.5;
  font-weight: 500;
}

.plan-button {
  width: 100%;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: auto;
}

.pro-btn {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.pro-btn:hover {
  background: linear-gradient(135deg, #1d4ed8, #1e40af);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.4);
}

.enterprise-btn {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  color: white;
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
}

.enterprise-btn:hover {
  background: linear-gradient(135deg, #7c3aed, #6d28d9);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(139, 92, 246, 0.4);
}

.pricing-footer {
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid #e5e7eb;
  margin-bottom: 3rem;
}

.footer-text {
  color: #6b7280;
  margin-bottom: 1.5rem;
  font-size: 0.9375rem;
}

.payment-methods {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.payment-text {
  color: #9ca3af;
  font-size: 0.875rem;
}

.payment-icons {
  display: flex;
  gap: 0.5rem;
}

.payment-icon {
  font-size: 1.5rem;
}

.paypal-btn {
  width: 100%;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8, #2563eb);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

/* Start Designing Section */
.start-designing-section {
  margin-top: 4rem;
  padding: 3rem 2rem;
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  border: 1px solid #e2e8f0;
  text-align: center;
}

.start-designing-title {
  font-size: 2.25rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 1.5rem;
  line-height: 1.2;
}

.start-designing-text {
  font-size: 1.125rem;
  color: #6b7280;
  line-height: 1.6;
  max-width: 800px;
  margin: 0 auto;
}

/* Contact Section */
.contact-section {
  padding: 8rem 2rem;
  background: white;
}

.contact-container {
  max-width: 1800px;
  margin: 0 auto;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 6rem;
  align-items: start;
}

.contact-header {
  margin-bottom: 3rem;
}

.contact-badge {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #f59e0b, #d97706);
  color: white;
  border-radius: 50px;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
}

.contact-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.contact-subtitle {
  font-size: 1.125rem;
  color: #6b7280;
  line-height: 1.6;
}

.contact-methods {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  margin-bottom: 3rem;
}

.contact-method {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 2rem;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  transition: all 0.3s ease;
  height: fit-content;
}

.contact-method:hover {
  background: white;
  border-color: #3b82f6;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.1);
}

.contact-method.live-support:hover {
  background: white;
  border-color: #14b8a6;
  box-shadow: 0 4px 12px rgba(20, 184, 166, 0.1);
}

.method-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.contact-method.live-support .method-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.method-content h4 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.5rem;
}

.method-content p {
  color: #374151;
  margin-bottom: 0.25rem;
  font-size: 0.9375rem;
}

.method-hours {
  color: #6b7280;
  font-size: 0.875rem;
  font-style: italic;
}

.contact-form-container {
  position: sticky;
  top: 2rem;
}

.contact-form-card {
  background: white;
  border-radius: 1.5rem;
  padding: 3rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  border: 1px solid #e2e8f0;
}

.contact-form-card h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.5rem;
}

.contact-form-card p {
  color: #6b7280;
  margin-bottom: 2rem;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 0.75rem;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 0.9375rem;
  transition: border-color 0.2s ease;
  background: white;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-group textarea {
  resize: vertical;
  min-height: 120px;
}

.contact-submit-btn {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.contact-submit-btn:hover {
  background: linear-gradient(135deg, #1d4ed8, #1e40af);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.4);
}

/* Footer */
.footer {
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  color: white;
  width: 100%;
  max-width: 100%;
  margin: 0 0 -10px 0;
  padding: 0 0 10px 0;
  position: relative;
}

.footer-container {
  max-width: 1800px;
  margin: 0 auto;
  padding: 4rem 2rem 0rem;
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1.5fr;
  gap: 4rem;
  margin-bottom: 3rem;
}

.footer-main {
  padding-right: 2rem;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.footer-logo .logo-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.footer-logo .logo-text {
  color: white;
  font-size: 1.25rem;
  font-weight: 700;
}

.footer-description {
  color: #94a3b8;
  line-height: 1.6;
  margin-bottom: 2rem;
  font-size: 1rem;
  text-align: left;
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  width: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  text-decoration: none;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.social-link:hover {
  background: #3b82f6;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
}

.footer-column {
  display: flex;
  flex-direction: column;
}

.footer-column-title {
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: white;
  font-size: 1.125rem;
  position: relative;
  padding-bottom: 0.5rem;
}

.footer-column-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 30px;
  height: 2px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  border-radius: 1px;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #94a3b8;
  transition: color 0.2s ease;
}

.contact-item:hover {
  color: #3b82f6;
}

.contact-item i {
  color: #3b82f6;
  font-size: 1rem;
  width: 16px;
  text-align: center;
}

.location-info {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.location-item {
  display: flex;
  gap: 0.75rem;
  color: #94a3b8;
  align-items: flex-start;
}

.location-item i {
  color: #3b82f6;
  font-size: 1rem;
  width: 16px;
  text-align: center;
  flex-shrink: 0;
  margin-top: 0.125rem;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 2rem 0 2rem 0;
  margin: 0 0 -5px 0;
}

.footer-bottom-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer-bottom-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.footer-static-logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: white;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.static-logo-icon {
  width: 28px;
  height: 28px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 0.875rem;
}

.static-logo-text {
  font-size: 1rem;
  font-weight: 700;
  color: #1e293b;
  letter-spacing: 0.5px;
}

.copyright {
  color: #94a3b8;
  font-size: 0.875rem;
}

.footer-badge {
  background: rgba(59, 130, 246, 0.15);
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  border: 1px solid rgba(59, 130, 246, 0.3);
  color: #60a5fa;
  font-size: 0.875rem;
  backdrop-filter: blur(10px);
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(8px);
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-content {
  background: white;
  border-radius: 20px;
  width: 100%;
  max-width: 480px;
  margin: 1rem;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  animation: slideUp 0.3s ease;
  overflow: hidden;
}

/* Verification Modal */
.verification-modal {
  max-width: 420px;
}

/* Plan Selection Modal */
.plan-selection-modal {
  max-width: 800px;
}

/* Cart Modal */
.cart-modal {
  max-width: 600px;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.cart-modal .modal-body {
  flex: 1;
  overflow-y: auto;
  max-height: 60vh;
}

@keyframes slideUp {
  from { 
    opacity: 0;
    transform: translateY(20px);
  }
  to { 
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-header {
  position: relative;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: white;
  padding: 2rem 2rem 2.5rem;
}

.modal-header-content {
  text-align: center;
}

.modal-logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.modal-logo-icon {
  width: 60px;
  height: 60px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.75rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.modal-header h3 {
  font-size: 1.75rem;
  font-weight: 700;
  margin: 0;
  color: white;
}

.modal-subtitle {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
}

.close-btn {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  font-size: 1.25rem;
  cursor: pointer;
  padding: 0.75rem;
  border-radius: 12px;
  transition: all 0.2s ease;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: scale(1.05);
}

.modal-body {
  padding: 2.5rem 2rem 2rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.input-group label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.25rem;
}

.input-with-icon {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 1rem;
  color: #9ca3af;
  font-size: 1rem;
  z-index: 1;
}

.input-with-icon-field {
  width: 100%;
  padding: 0.875rem 1rem 0.875rem 3rem;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.2s ease;
  background: #f9fafb;
}

.input-with-icon-field:focus {
  outline: none;
  border-color: #3b82f6;
  background: white;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.input-with-icon-field:focus + .input-icon {
  color: #3b82f6;
}

.error-message {
  background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
  border: 1px solid #fecaca;
  color: #dc2626;
  padding: 1rem;
  border-radius: 12px;
  font-size: 0.875rem;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 500;
}

.success-message {
  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
  border: 1px solid #bbf7d0;
  color: #16a34a;
  padding: 1rem;
  border-radius: 12px;
  font-size: 0.875rem;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 500;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0.5rem 0;
}

.checkbox-container {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 0.875rem;
  color: #6b7280;
  position: relative;
}

.checkbox-container input[type="checkbox"] {
  appearance: none;
  width: 18px;
  height: 18px;
  border: 2px solid #d1d5db;
  border-radius: 4px;
  background: white;
  cursor: pointer;
  transition: all 0.2s ease;
}

.checkbox-container input[type="checkbox"]:checked {
  background: #3b82f6;
  border-color: #3b82f6;
}

.checkbox-container input[type="checkbox"]:checked::before {
  content: '✓';
  position: absolute;
  left: 3px;
  top: -1px;
  color: white;
  font-size: 12px;
  font-weight: bold;
}

.forgot-password {
  color: #3b82f6;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  transition: color 0.2s ease;
}

.forgot-password:hover {
  color: #1d4ed8;
}

.login-submit {
  width: 100%;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.login-submit:hover {
  background: linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.4);
}

/* Email Verification Styles */
.verification-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.verification-input-container {
  position: relative;
  display: flex;
  justify-content: center;
}

.verification-input {
  width: 100%;
  max-width: 200px;
  padding: 1.25rem;
  border: 3px solid #e5e7eb;
  border-radius: 12px;
  font-size: 1.5rem;
  font-weight: 700;
  text-align: center;
  letter-spacing: 0.5rem;
  transition: all 0.2s ease;
  background: #f9fafb;
}

.verification-input:focus {
  outline: none;
  border-color: #3b82f6;
  background: white;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
}

.verification-actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.verification-submit {
  width: 100%;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
}

.verification-submit:hover {
  background: linear-gradient(135deg, #059669 0%, #047857 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(16, 185, 129, 0.4);
}

.resend-btn {
  background: transparent;
  color: #6b7280;
  border: 2px solid #e5e7eb;
  padding: 0.75rem 1.5rem;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.resend-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
  background: rgba(59, 130, 246, 0.05);
}

/* Plan Selection Styles */
.plans-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
}

.plan-card {
  background: white;
  border: 2px solid #e5e7eb;
  border-radius: 16px;
  padding: 2rem 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.plan-card:hover {
  border-color: #3b82f6;
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(59, 130, 246, 0.15);
}

.plan-card.professional {
  border-color: #3b82f6;
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.1);
}

.plan-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  padding: 0.375rem 0.75rem;
  border-radius: 50px;
  font-size: 0.75rem;
  font-weight: 600;
}

.plan-icon-container {
  margin-bottom: 1.5rem;
}

.plan-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
  margin: 0 auto;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.plan-card.enterprise .plan-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
}

.plan-title {
  font-size: 1.375rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 1rem;
}

.plan-price-container {
  margin-bottom: 0.75rem;
}

.plan-price {
  font-size: 2.25rem;
  font-weight: 800;
  color: #111827;
  line-height: 1;
}

.plan-period {
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 500;
}

.plan-desc {
  color: #6b7280;
  margin-bottom: 1rem;
  font-size: 0.9375rem;
}

.branded-url-preview {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  margin-bottom: 1rem;
}

.url-text {
  font-family: 'Monaco', 'Consolas', monospace;
  font-size: 0.8rem;
  color: #3b82f6;
  font-weight: 600;
}

.plan-features-summary {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.feature-highlight {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: #374151;
}

.feature-highlight i {
  color: #10b981;
  font-size: 0.75rem;
  width: 12px;
}

.select-plan-btn {
  width: 100%;
  padding: 0.875rem 1.5rem;
  border-radius: 10px;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.professional-btn {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.professional-btn:hover {
  background: linear-gradient(135deg, #1d4ed8, #1e40af);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.4);
}

.enterprise-btn {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  color: white;
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
}

.enterprise-btn:hover {
  background: linear-gradient(135deg, #7c3aed, #6d28d9);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(139, 92, 246, 0.4);
}

/* Shopping Cart Styles */
.cart-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  transition: all 0.2s ease;
}

.cart-item:hover {
  border-color: #3b82f6;
  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.1);
}

.item-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1;
}

.item-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.25rem;
  flex-shrink: 0;
}

.item-details {
  flex: 1;
}

.item-name {
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.25rem;
}

.item-description {
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 0.25rem;
}

.item-subtitle {
  font-size: 0.8rem;
  color: #3b82f6;
  font-family: 'Monaco', 'Consolas', monospace;
  font-weight: 600;
}

.item-pricing {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.price-amount {
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
}

.price-period {
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 500;
}

.remove-item-btn {
  background: #fef2f2;
  color: #dc2626;
  border: 1px solid #fecaca;
  padding: 0.5rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.875rem;
}

.remove-item-btn:hover {
  background: #fee2e2;
  border-color: #fca5a5;
}

.empty-cart {
  text-align: center;
  padding: 3rem 1rem;
}

.empty-cart-icon {
  width: 80px;
  height: 80px;
  background: #f3f4f6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9ca3af;
  font-size: 2rem;
  margin: 0 auto 1.5rem;
}

.empty-cart h4 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.5rem;
}

.empty-cart p {
  color: #6b7280;
  margin-bottom: 1.5rem;
}

.browse-plans-btn {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  border: none;
  padding: 0.875rem 1.5rem;
  border-radius: 10px;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.browse-plans-btn:hover {
  background: linear-gradient(135deg, #1d4ed8, #1e40af);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.4);
}

.cart-summary {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.5rem;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
}

.summary-row:not(:last-child) {
  border-bottom: 1px solid #f3f4f6;
}

.summary-row.total {
  font-weight: 700;
  font-size: 1.125rem;
  color: #111827;
  border-top: 2px solid #e5e7eb;
  padding-top: 1rem;
  margin-top: 0.5rem;
}

.summary-label {
  color: #6b7280;
}

.summary-value {
  color: #111827;
  font-weight: 600;
}

.cart-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

.continue-shopping-btn {
  flex: 1;
  background: transparent;
  color: #6b7280;
  border: 2px solid #e5e7eb;
  padding: 0.875rem 1.5rem;
  border-radius: 10px;
  font-size: 0.9375rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.continue-shopping-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
  background: rgba(59, 130, 246, 0.05);
}

.checkout-btn {
  flex: 2;
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  border: none;
  padding: 0.875rem 1.5rem;
  border-radius: 10px;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
}

.checkout-btn:hover {
  background: linear-gradient(135deg, #059669, #047857);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(16, 185, 129, 0.4);
}

/* RESPONSIVE MEJORADO */
@media (max-width: 1200px) {
  .canvas-content {
    grid-template-columns: 1fr 1fr 1fr;
    gap: 1.5rem;
  }

  .features-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .seo-features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* MOBILE RESPONSIVO CORREGIDO */
@media (max-width: 768px) {
  .nav-menu {
    display: none;
  }

  .hero-section {
    padding: 6rem 1rem 3rem;
  }

  .hero-wrapper {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
    padding: 0 1rem;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .hero-actions {
    flex-direction: column;
  }

  /* RESPONSIVE CANVAS SECTION - ARREGLADO */
  .canvas-section {
    padding: 2rem 1rem;
  }

  .canvas-header {
    margin-bottom: 2rem;
    padding: 0 1rem;
  }

  /* TÍTULOS MOBILE ARREGLADOS */
  .canvas-title {
    font-size: 1.25rem !important;
    line-height: 1.2 !important;
    margin-bottom: 0.75rem !important;
    padding: 0 0.5rem !important;
    word-wrap: break-word !important;
    hyphens: auto !important;
    text-align: center !important;
  }

  .canvas-subtitle {
    font-size: 0.85rem !important;
    line-height: 1.3 !important;
    margin-bottom: 1.25rem !important;
    padding: 0 0.5rem !important;
    text-align: center !important;
  }

  .canvas-content {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    max-height: none;
  }

  /* PREVIEW CARD MOBILE */
  .preview-card {
    padding: 1.25rem;
    min-height: auto;
  }

  .preview-container {
    height: 200px;
    padding: 1rem;
  }

  .canvas-specs {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }

  .canvas-badges {
    flex-direction: column;
    gap: 0.5rem;
  }

  /* CONTROLS CARD MOBILE */
  .controls-card {
    padding: 1.5rem;
    min-height: auto;
  }

  .controls-title {
    font-size: 1.125rem;
  }

  .quick-sizes-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.5rem;
  }

  .size-number {
    font-size: 0.8rem;
  }

  .size-label {
    font-size: 0.6rem;
  }

  /* PROFESSIONAL FEATURES MOBILE */
  .professional-features-unified {
    padding: 1.5rem;
    min-height: auto;
  }

  .featured-tools-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .features-compact-list {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }

  .additional-features {
    padding: 0.75rem;
  }

  /* FEATURES SECTION MOBILE */
  .features-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .seo-features-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  /* PRICING SECTION MOBILE */
  .pricing-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
    max-width: 400px;
  }

  .plan-features {
    min-height: auto;
  }

  .pricing-title {
    font-size: 2rem;
  }

  /* CONTACT SECTION MOBILE */
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .contact-methods {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .contact-title {
    font-size: 2rem;
  }

  .contact-form-container {
    position: static;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  /* FOOTER MOBILE */
  .footer-content {
    grid-template-columns: 1fr;
    text-align: left;
    gap: 2rem;
  }

  .footer-main {
    padding-right: 0;
  }

  .footer-bottom-content {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }

  .nav-content {
    padding: 1rem;
  }

  .social-links {
    justify-content: flex-start;
  }

  /* MODALES RESPONSIVE */
  .modal-content {
    margin: 0.5rem;
    max-width: calc(100vw - 1rem);
  }

  .plan-selection-modal {
    max-width: calc(100vw - 1rem);
  }

  .plans-container {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .cart-actions {
    flex-direction: column;
  }

  .continue-shopping-btn,
  .checkout-btn {
    flex: 1;
  }
}

/* MOBILE PEQUEÑO */
@media (max-width: 480px) {
  .canvas-container {
    padding: 0 0.5rem;
  }

  .canvas-title {
    font-size: 1.1rem !important;
    padding: 0 0.25rem !important;
    line-height: 1.1 !important;
    margin-bottom: 0.5rem !important;
  }

  .canvas-subtitle {
    font-size: 0.8rem !important;
    padding: 0 0.25rem !important;
    line-height: 1.25 !important;
    margin-bottom: 1rem !important;
  }

  .footer-container {
    padding: 3rem 1rem 2rem;
  }

  .footer-content {
    gap: 2rem;
  }

  .professional-features-unified {
    padding: 1.25rem;
  }

  .featured-tool {
    padding: 1rem;
  }

  .features-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .seo-content-section {
    padding: 2rem 1rem;
  }

  .start-designing-section {
    padding: 2rem 1rem;
  }

  .start-designing-title {
    font-size: 1.875rem;
  }

  .hero-title {
    font-size: 2rem;
  }

  .features-title {
    font-size: 2rem;
  }

  .pricing-title {
    font-size: 1.75rem;
  }

  .contact-title {
    font-size: 1.75rem;
  }
}

/* Animaciones */
@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.hero-visual .design-mockup {
  animation: float 6s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
  }
  50% {
    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.5);
  }
}

.cta-primary {
  animation: pulse 3s ease-in-out infinite;
}

/* Gradientes mejorados */
.hero-section {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 30%, #334155 60%, #475569 100%);
}

.hero-section::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(ellipse at center, rgba(59, 130, 246, 0.1) 0%, transparent 70%);
  pointer-events: none;
  z-index: 1;
}

.hero-wrapper {
  position: relative;
  z-index: 3;
}

/* Efectos de hover */
.preview-card:hover,
.controls-card:hover,
.professional-features-unified:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.pricing-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Mejoras en accesibilidad */
.nav-link:focus,
.cta-primary:focus,
.cta-secondary:focus,
.input-field:focus,
.plan-button:focus {
  outline: 3px solid rgba(59, 130, 246, 0.5);
  outline-offset: 2px;
}

/* Estados de validación */
.form-group input:valid,
.form-group select:valid,
.form-group textarea:valid {
  border-color: #10b981;
}



/* Scrollbar personalizada */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, #1d4ed8, #1e40af);
}

/* Selección de texto */
::selection {
  background: rgba(59, 130, 246, 0.3);
  color: #1e293b;
}

::-moz-selection {
  background: rgba(59, 130, 246, 0.3);
  color: #1e293b;
}

/* Live Chat Widget Styles */
.chat-widget-container {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 999;
  cursor: pointer;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease;
  animation: pulse-chat 2s infinite;
}

.chat-widget-container:hover {
  transform: translateY(-5px) scale(1.05);
}

.chat-icon {
  color: white;
  font-size: 1.5rem;
}

@keyframes pulse-chat {
  0% { transform: scale(1); }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); }
}

/* Live Chat Modal Styles */
.chat-modal-container {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 1000;
  width: 400px;
  max-width: 90%;
  height: 500px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  animation: slideInChat 0.3s ease-out;
}

@keyframes slideInChat {
  from {
    transform: translateY(20px) scale(0.95);
    opacity: 0;
  }
  to {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
}

.chat-header .agent-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.chat-header .agent-avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #14b8a6;
  font-size: 1.25rem;
}

.chat-header .agent-details {
  display: flex;
  flex-direction: column;
}

.chat-header .agent-name {
  font-weight: 600;
  font-size: 1.1rem;
}

.chat-header .agent-status {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.8);
}

.chat-header .actions i {
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  margin-left: 0.75rem;
}

.chat-body {
  flex: 1;
  padding: 1.5rem;
  background-color: #f8fafc;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.message {
  padding: 0.75rem 1rem;
  border-radius: 15px;
  max-width: 80%;
  word-wrap: break-word;
  line-height: 1.4;
  font-size: 0.95rem;
}

.message.agent {
  background-color: #e0f2f1;
  color: #0d9488;
  align-self: flex-start;
}

.message.user {
  background-color: #eff6ff;
  color: #1d4ed8;
  align-self: flex-end;
}

.chat-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.chat-footer input {
  flex: 1;
  padding: 0.75rem;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  font-size: 0.95rem;
}

.chat-footer .send-btn {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  border: none;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.chat-footer .input-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.chat-footer .input-actions .fas {
  font-size: 1.1rem;
  color: #6b7280;
  cursor: pointer;
  transition: color 0.2s ease;
}

.chat-footer .input-actions .fas:hover {
  color: #3b82f6;
}
</style>