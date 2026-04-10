<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const sectionRef = ref<HTMLElement | null>(null)
const scrollProgress = ref(0)
const isVisible = ref(false)

let observer: IntersectionObserver | null = null
let animationFrame: number | null = null

const handleScroll = () => {
  if (!sectionRef.value) return
  
  const rect = sectionRef.value.getBoundingClientRect()
  const windowHeight = window.innerHeight
  const visiblePart = Math.max(0, Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0))
  const visibilityRatio = visiblePart / rect.height
  
  scrollProgress.value = Math.max(0, Math.min(1, visibilityRatio))
  
  if (animationFrame) {
    cancelAnimationFrame(animationFrame)
  }
  
  animationFrame = requestAnimationFrame(() => {
    const smoothed = Math.min(1, scrollProgress.value * 1.3)
    scrollProgress.value = smoothed
  })
}

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      isVisible.value = entry.isIntersecting
      if (entry.isIntersecting) {
        handleScroll()
      }
    },
    { threshold: [0, 0.15, 0.3, 0.5] }
  )
  
  if (sectionRef.value) {
    observer.observe(sectionRef.value)
  }
  
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  if (observer && sectionRef.value) {
    observer.unobserve(sectionRef.value)
  }
  window.removeEventListener('scroll', handleScroll)
  if (animationFrame) {
    cancelAnimationFrame(animationFrame)
  }
})

const horariosData = [
  {
    numero: '01',
    dia: 'Lunes a Viernes',
    horaPrincipal: '08:15 — 23:00',
    horaNota: 'Cocina y barra cierra 22:30'
  },
  {
    numero: '02',
    dia: 'Sábado',
    horaPrincipal: '09:00 — 23:30',
    horaNota: 'Cocina y barra cierra 23:00'
  },
  {
    numero: '03',
    dia: 'Domingo',
    horaPrincipal: '10:00 — 22:30',
    horaNota: 'Cocina y barra cierra 22:00'
  }
]
</script>

<template>
  <section ref="sectionRef" class="horarios-section" :class="{ 'is-visible': isVisible }">
    <!-- Fondo atmosférico -->
    <div class="horarios-bg">
      <div 
        class="horarios-bg-glow" 
        :style="{ 
          opacity: scrollProgress * 0.5,
          transform: `translateX(${(1 - scrollProgress) * 30}px)` 
        }"
      />
      <div class="horarios-bg-grain" />
    </div>

    <!-- Texto decorativo lateral -->
    <div 
      class="horarios-deco-text"
      :style="{ 
        opacity: scrollProgress * 0.12,
        transform: `translateX(${scrollProgress * 20}px)` 
      }"
    >
      OTOÑO
    </div>

    <div class="horarios-container">
      <!-- Header horizontal actualizado -->
      <div 
        class="horarios-header"
        :style="{ 
          opacity: Math.min(1, scrollProgress * 1.8),
          transform: `translateY(${(1 - scrollProgress) * 20}px)` 
        }"
      >
        <div class="header-left">
          <span class="header-eyebrow">Temporada 2026</span>
          <h2 class="header-title">
            <span class="title-main">Horarios</span>
            <span class="title-date">/ Otoño</span>
          </h2>
        </div>
        <div class="header-right">
          <div class="header-line"></div>
          <p class="header-subtitle">Válido desde el 08 de marzo</p>
        </div>
      </div>

      <!-- Grid de horarios horizontal -->
      <div class="horarios-grid">
        <div
          v-for="(h, i) in horariosData"
          :key="h.dia"
          class="horario-card"
          :class="{ 'card-visible': isVisible }"
          :style="{ 
            transitionDelay: `${i * 180}ms`
          }"
        >
          <!-- Hoja decorativa otoñal -->
          <div class="card-leaf" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 3C8 3 4 7 4 11C4 13 6 16 9 17C7 14 8 10 12 8C16 10 17 14 15 17C18 16 20 13 20 11C20 7 16 3 12 3Z" 
                    stroke="currentColor" 
                    stroke-width="0.8" 
                    fill="none"
                    opacity="0.4"/>
              <path d="M12 8L12 17" stroke="currentColor" stroke-width="0.6" opacity="0.3"/>
            </svg>
          </div>

          <!-- Número grande decorativo -->
          <div class="card-number">{{ h.numero }}</div>
          
          <div class="card-header">
            <span class="card-day">{{ h.dia }}</span>
            <div class="card-rule"></div>
          </div>
          
          <div class="card-body">
            <div class="card-time-main">{{ h.horaPrincipal }}</div>
            <div class="card-time-note">{{ h.horaNota }}</div>
          </div>
        </div>
      </div>

      <!-- Footer horizontal -->
      <div 
        class="horarios-footer"
        :style="{ 
          opacity: Math.min(1, scrollProgress * 1.5 - 0.3),
          transform: `translateX(${(1 - scrollProgress) * -30}px)` 
        }"
      >
        <div class="footer-content">
          <span class="footer-note">Sujeto a modificaciones por feriados</span>
          <div class="footer-separator">·</div>
          <span class="footer-note">Consulte en local para eventos especiales</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ══════════════════════════════════════════
   VARIABLES
══════════════════════════════════════════ */
.horarios-section {
  --gold: #F0C000;
  --gold-mid: rgba(240, 192, 0, 0.6);
  --gold-low: rgba(240, 192, 0, 0.2);
  --gold-ghost: rgba(240, 192, 0, 0.05);
  --cream: #F5EAD0;
  --cream-mid: rgba(245, 234, 208, 0.7);
  --cream-low: rgba(245, 234, 208, 0.4);
  --bg-dark: #0a0700;
  --font-display: Georgia, 'Times New Roman', serif;
  --font-body: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* ══════════════════════════════════════════
   SECTION BASE
══════════════════════════════════════════ */
.horarios-section {
  position: relative;
  padding: 5rem 2rem;
  border-top: 1px solid rgba(240, 192, 0, 0.12);
  border-bottom: 1px solid rgba(240, 192, 0, 0.12);
  background: var(--bg-dark);
  overflow: hidden;
  min-height: 90vh;
  display: flex;
  align-items: center;
}

/* ══════════════════════════════════════════
   FONDO ATMOSFÉRICO
══════════════════════════════════════════ */
.horarios-bg {
  position: absolute;
  inset: -5%;
  pointer-events: none;
  z-index: 0;
}

.horarios-bg-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 80% 50% at 30% 50%, rgba(240, 192, 0, 0.1) 0%, transparent 60%),
              radial-gradient(ellipse 60% 40% at 70% 40%, rgba(80, 40, 0, 0.25) 0%, transparent 60%);
  transition: opacity 0.4s ease, transform 0.6s var(--ease-out);
}

.horarios-bg-grain {
  position: absolute;
  inset: 0;
  opacity: 0.035;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 200px 200px;
}

/* ══════════════════════════════════════════
   TEXTO DECORATIVO
══════════════════════════════════════════ */
.horarios-deco-text {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  font-family: var(--font-display);
  font-size: clamp(10rem, 25vw, 20rem);
  font-weight: 900;
  font-style: italic;
  color: transparent;
  -webkit-text-stroke: 2px rgba(240, 192, 0, 0.04);
  line-height: 1;
  white-space: nowrap;
  user-select: none;
  pointer-events: none;
  z-index: 1;
  transition: opacity 0.5s ease, transform 0.8s var(--ease-out);
}

/* ══════════════════════════════════════════
   CONTENEDOR PRINCIPAL
══════════════════════════════════════════ */
.horarios-container {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 1300px;
  margin: 0 auto;
}

/* ══════════════════════════════════════════
   HEADER HORIZONTAL
══════════════════════════════════════════ */
.horarios-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 4rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid rgba(240, 192, 0, 0.15);
  transition: opacity 0.6s var(--ease-out), transform 0.6s var(--ease-out);
}

.header-left {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.header-eyebrow {
  font-family: var(--font-body);
  font-size: 0.7rem;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: var(--gold-mid);
}

.header-title {
  display: flex;
  align-items: baseline;
  gap: 1rem;
  font-family: var(--font-display);
}

.title-main {
  font-size: clamp(3rem, 5vw, 4.5rem);
  font-weight: 400;
  color: var(--cream);
  letter-spacing: -0.01em;
}

.title-date {
  font-size: clamp(2rem, 3.5vw, 3rem);
  font-style: italic;
  color: var(--gold);
  font-weight: 300;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.header-line {
  width: 100px;
  height: 1px;
  background: linear-gradient(90deg, var(--gold-mid), transparent);
}

.header-subtitle {
  font-family: var(--font-body);
  font-size: 0.85rem;
  color: var(--cream-low);
  font-weight: 300;
  letter-spacing: 0.05em;
}

/* ══════════════════════════════════════════
   GRID DE HORARIOS HORIZONTAL
══════════════════════════════════════════ */
.horarios-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-bottom: 3rem;
}

.horario-card {
  position: relative;
  padding: 2rem 1.8rem;
  border: 0.5px solid var(--gold-low);
  background: linear-gradient(135deg, var(--gold-ghost) 0%, transparent 100%);
  transition: all 0.5s var(--ease-spring);
  will-change: transform, opacity;
  opacity: 0;
  transform: translateY(30px);
  overflow: hidden;
}

.horario-card.card-visible {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.6s var(--ease-out), transform 0.6s var(--ease-spring), 
              border-color 0.3s ease, background 0.3s ease, box-shadow 0.3s ease;
}

.horario-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold-mid), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.horario-card:hover {
  border-color: var(--gold-mid);
  background: linear-gradient(135deg, rgba(240, 192, 0, 0.08) 0%, transparent 100%);
  transform: translateY(-10px) scale(1.01);
  box-shadow: 0 20px 40px -20px rgba(240, 192, 0, 0.15);
}

.horario-card:hover::before {
  opacity: 1;
}

/* Hoja decorativa otoñal */
.card-leaf {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 24px;
  height: 24px;
  color: var(--gold-mid);
  opacity: 0;
  transform: rotate(-15deg);
  transition: all 0.5s var(--ease-spring);
  pointer-events: none;
  z-index: 2;
}

.horario-card:hover .card-leaf {
  opacity: 0.6;
  transform: rotate(15deg) scale(1.1);
}

/* Número grande decorativo */
.card-number {
  position: absolute;
  bottom: 0.5rem;
  right: 1rem;
  font-family: var(--font-display);
  font-size: 4rem;
  font-weight: 900;
  font-style: italic;
  color: var(--gold-ghost);
  line-height: 1;
  opacity: 0.15;
  transition: all 0.4s var(--ease-out);
  pointer-events: none;
  z-index: 1;
}

.horario-card:hover .card-number {
  opacity: 0.35;
  color: var(--gold);
  transform: scale(1.05);
  text-shadow: 0 0 20px rgba(240, 192, 0, 0.3);
}

.card-header {
  margin-bottom: 1.8rem;
  position: relative;
  z-index: 3;
}

.card-day {
  font-family: var(--font-body);
  font-size: 1rem;
  color: var(--gold);
  font-weight: 500;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.card-rule {
  width: 36px;
  height: 1.5px;
  background: var(--gold-low);
  margin-top: 0.75rem;
  transition: all 0.4s var(--ease-spring);
}

.horario-card:hover .card-rule {
  width: 64px;
  background: var(--gold-mid);
}

.card-body {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  position: relative;
  z-index: 3;
}

.card-time-main {
  font-family: var(--font-display);
  font-size: 1.4rem;
  color: var(--cream);
  font-weight: 600;
  letter-spacing: 0.05em;
}

.card-time-note {
  font-family: var(--font-body);
  font-size: 0.75rem;
  color: var(--cream-low);
  font-weight: 300;
  letter-spacing: 0.03em;
}

/* ══════════════════════════════════════════
   FOOTER HORIZONTAL
══════════════════════════════════════════ */
.horarios-footer {
  padding-top: 2rem;
  border-top: 0.5px solid var(--gold-low);
  transition: opacity 0.6s var(--ease-out), transform 0.8s var(--ease-out);
}

.footer-content {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
}

.footer-note {
  font-family: var(--font-body);
  font-size: 0.7rem;
  color: var(--cream-low);
  font-weight: 300;
  letter-spacing: 0.05em;
}

.footer-separator {
  color: var(--gold-low);
  font-size: 0.7rem;
}

/* ══════════════════════════════════════════
   RESPONSIVE
══════════════════════════════════════════ */
@media (max-width: 1024px) {
  .horarios-grid {
    gap: 1.5rem;
  }
  
  .horario-card {
    padding: 1.5rem 1.2rem;
  }
  
  .card-time-main {
    font-size: 1.2rem;
  }
  
  .card-number {
    font-size: 3.5rem;
  }
}

@media (max-width: 768px) {
  .horarios-section {
    padding: 4rem 1.5rem;
    min-height: auto;
  }
  
  .horarios-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
    margin-bottom: 3rem;
  }
  
  .header-title {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
  
  .title-main {
    font-size: 2.5rem;
  }
  
  .title-date {
    font-size: 1.8rem;
  }
  
  .header-right {
    width: 100%;
  }
  
  .header-line {
    flex: 1;
  }
  
  .horarios-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .horario-card {
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: start;
    gap: 1rem;
    padding: 1.5rem;
  }
  
  .card-header {
    margin-bottom: 0;
  }
  
  .card-rule {
    margin-top: 0.5rem;
  }
  
  .card-body {
    text-align: right;
  }
  
  .card-number {
    font-size: 3rem;
    bottom: 0.25rem;
  }
  
  .card-leaf {
    top: 0.75rem;
    right: 0.75rem;
  }
  
  .horarios-deco-text {
    font-size: clamp(5rem, 15vw, 10rem);
    right: -5%;
  }
  
  .footer-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
  
  .footer-separator {
    display: none;
  }
}

@media (max-width: 480px) {
  .horarios-section {
    padding: 3rem 1rem;
  }
  
  .title-main {
    font-size: 2rem;
  }
  
  .title-date {
    font-size: 1.5rem;
  }
  
  .horario-card {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
  
  .card-body {
    text-align: left;
  }
  
  .card-time-main {
    font-size: 1.1rem;
  }
  
  .card-number {
    font-size: 2.5rem;
  }
  
  .card-leaf {
    width: 20px;
    height: 20px;
  }
  
  .horarios-deco-text {
    font-size: 3.5rem;
  }
}

@media (min-width: 1400px) {
  .horarios-container {
    max-width: 1400px;
  }
  
  .title-main {
    font-size: 5rem;
  }
  
  .title-date {
    font-size: 3.5rem;
  }
  
  .card-time-main {
    font-size: 1.6rem;
  }
  
  .card-time-note {
    font-size: 0.8rem;
  }
  
  .card-number {
    font-size: 5rem;
  }
  
  .card-leaf {
    width: 28px;
    height: 28px;
  }
}
</style>