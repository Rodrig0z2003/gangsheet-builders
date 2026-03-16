<template>
  <div class="success-container">
    <!-- Contenido principal -->
    <div class="success-content">
      <!-- Icono de éxito minimalista -->
      <div class="success-icon">
        <div class="checkmark-circle">
          <svg class="checkmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="20,6 9,17 4,12"></polyline>
          </svg>
        </div>
      </div>
      
      <!-- Título principal -->
      <h1 class="success-title">Pago Completado</h1>
      
      <!-- Mensaje secundario -->
      <p class="success-message">
        Tu suscripción ha sido activada exitosamente. Ahora tienes acceso completo a todas las funcionalidades de la plataforma.
      </p>
      
      <!-- Información de confirmación -->
      <div class="confirmation-details">
        <div class="detail-row">
          <span class="label">Estado:</span>
          <span class="value success">Activo</span>
        </div>
        <div class="detail-row">
          <span class="label">Confirmación:</span>
          <span class="value">Enviada por email</span>
        </div>
      </div>
      
      <!-- Botón de acción principal -->
      <div class="action-section">
        <router-link to="/" class="btn-primary">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9,22 9,12 15,12 15,22"></polyline>
          </svg>
          Volver al Inicio
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SuccessPage',
  mounted() {
    this.animateEntry();
  },
  methods: {
    animateEntry() {
      const content = document.querySelector('.success-content');
      content.style.opacity = '0';
      content.style.transform = 'translateY(20px)';
      
      setTimeout(() => {
        content.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        content.style.opacity = '1';
        content.style.transform = 'translateY(0)';
      }, 100);
    }
  }
};
</script>

<style scoped>
.success-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  padding: 40px 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.success-content {
  background: #ffffff;
  border-radius: 16px;
  padding: 48px 40px;
  box-shadow: 
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  text-align: center;
  max-width: 480px;
  width: 100%;
  border: 1px solid #e5e7eb;
}

.success-icon {
  margin-bottom: 32px;
  display: flex;
  justify-content: center;
}

.checkmark-circle {
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, #10b981, #059669);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: scaleIn 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.checkmark {
  width: 24px;
  height: 24px;
  color: #ffffff;
  animation: drawCheckmark 0.5s ease-out 0.3s both;
}

@keyframes scaleIn {
  0% { 
    transform: scale(0.8); 
    opacity: 0; 
  }
  100% { 
    transform: scale(1); 
    opacity: 1; 
  }
}

@keyframes drawCheckmark {
  0% { 
    stroke-dasharray: 0 50;
    opacity: 0;
  }
  100% { 
    stroke-dasharray: 50 0;
    opacity: 1;
  }
}

.success-title {
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 16px;
  letter-spacing: -0.025em;
  line-height: 1.2;
}

.success-message {
  font-size: 1rem;
  color: #6b7280;
  margin-bottom: 32px;
  line-height: 1.6;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
}

.confirmation-details {
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
  text-align: left;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
}

.detail-row:not(:last-child) {
  border-bottom: 1px solid #e5e7eb;
}

.label {
  font-size: 0.9rem;
  color: #6b7280;
  font-weight: 500;
}

.value {
  font-size: 0.9rem;
  color: #374151;
  font-weight: 600;
}

.value.success {
  color: #10b981;
  display: flex;
  align-items: center;
  gap: 6px;
}

.value.success::before {
  content: '';
  width: 8px;
  height: 8px;
  background: #10b981;
  border-radius: 50%;
  display: inline-block;
}

.action-section {
  display: flex;
  justify-content: center;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 32px;
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: #ffffff;
  border-radius: 10px;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
  border: none;
  cursor: pointer;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
}

.btn-primary:active {
  transform: translateY(0);
}

.btn-icon {
  width: 18px;
  height: 18px;
}

/* Responsive design */
@media (max-width: 640px) {
  .success-container {
    padding: 20px 16px;
  }
  
  .success-content {
    padding: 36px 24px;
    margin: 0;
  }
  
  .success-title {
    font-size: 1.75rem;
  }
  
  .success-message {
    font-size: 0.95rem;
  }
  
  .confirmation-details {
    padding: 20px;
  }
  
  .btn-primary {
    width: 100%;
    justify-content: center;
    padding: 16px 32px;
  }
}

@media (max-width: 480px) {
  .success-title {
    font-size: 1.5rem;
  }
  
  .checkmark-circle {
    width: 56px;
    height: 56px;
  }
  
  .checkmark {
    width: 20px;
    height: 20px;
  }
  
  .detail-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  
  .detail-row:not(:last-child) {
    padding-bottom: 12px;
    margin-bottom: 12px;
  }
}
</style>