<template>
  <section id="ubicacion" class="ubi-section" ref="sectionRef">
    <!-- Fondo atmosférico con parallax -->
    <div class="ubi-bg">
      <div class="ubi-bg-glow" ref="glowRef" :style="{ transform: `translateY(${parallaxOffset * 0.15}px)` }" />
      <div class="ubi-bg-vignette" />
      <div class="ubi-bg-grain" ref="grainRef" :style="{ transform: `translateY(${parallaxOffset * 0.08}px)` }" />
    </div>

    <!-- Texto decorativo de fondo con parallax invertido -->
    <div 
      class="ubi-deco-text" 
      :class="{ visible: isVisible }"
      :style="{ transform: `translateX(${60 - parallaxOffset * 0.1}px)` }"
    >
      VILLARRICA
    </div>

    <div class="ubi-container">
      <!-- ══════ COLUMNA IZQUIERDA: Info Editorial ══════ -->
      <div 
        class="ubi-left" 
        :class="{ visible: isVisible }"
        :style="{ transform: `translateY(${30 + parallaxOffset * 0.2}px)` }"
      >
        <div class="ubi-eyebrow">
          <span class="ubi-eyebrow-line" />
          <span>— Encuéntranos —</span>
        </div>

        <h2 class="ubi-title">
          En el corazón de <br>
          <span class="ubi-title-emphasis">Villarrica</span>
        </h2>

        <div class="ubi-rule" />

        <div class="ubi-data-block">
          <div class="ubi-data-item">
            <span class="ubi-label">Dirección</span>
            <span class="ubi-value">Camilo Henríquez 379<br>Villarrica, Araucanía</span>
          </div>
          <div class="ubi-data-item">
            <span class="ubi-label">Teléfono</span>
            <span class="ubi-value">+56 45 241 1470</span>
          </div>
        </div>

        <a
          class="ubi-cta"
          href="https://maps.app.goo.gl/gCwB45oaMDnjCKtZ9"
          target="_blank"
          rel="noopener"
        >
          <span class="ubi-cta-text">Abrir en Google Maps</span>
          <svg class="ubi-cta-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>

      <!-- ══════ COLUMNA DERECHA: Mapa con efecto TV ══════ -->
      <div 
        class="ubi-right" 
        :class="{ visible: isVisible }"
        :style="{ transform: `translateY(${40 - parallaxOffset * 0.25}px)` }"
      >
        <div class="ubi-map-frame">
          <!-- Esquinas animadas -->
          <span class="ubi-corner ubi-corner--tl" />
          <span class="ubi-corner ubi-corner--tr" />
          <span class="ubi-corner ubi-corner--bl" />
          <span class="ubi-corner ubi-corner--br" />

          <!-- Contenedor del mapa con efecto "encendido" -->
          <div class="ubi-map-screen" :class="{ 'is-on': isVisible }">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3001!2d-72.2286458!3d-39.2808025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x96146224a0fc7301%3A0xbae4126661dfacf8!2sCafe-Bar+2001!5e0!3m2!1ses!2scl!4v1"
              allowfullscreen
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="Ubicación Café 2001"
            />
            <div class="ubi-map-overlay" />
          </div>

          <!-- Pin Minimalista con animación flotante -->
          <div class="ubi-pin">
            <div class="ubi-pin-dot" />
            <div class="ubi-pin-pulse" />
            <div class="ubi-pin-label">
              <span>Café 2001</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const sectionRef = ref(null)
const glowRef = ref(null)
const grainRef = ref(null)
const isVisible = ref(false)
const parallaxOffset = ref(0)

let observer = null
let animationFrame = null

// Parallax al hacer scroll
const handleScroll = () => {
  if (!sectionRef.value) return
  
  const rect = sectionRef.value.getBoundingClientRect()
  const scrollProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height)
  const clampedProgress = Math.max(0, Math.min(1, scrollProgress))
  
  // Suavizar el movimiento
  if (animationFrame) {
    cancelAnimationFrame(animationFrame)
  }
  
  animationFrame = requestAnimationFrame(() => {
    parallaxOffset.value = clampedProgress * 100
  })
}

onMounted(() => {
  // Observer para la animación de entrada
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        isVisible.value = true
      }
    },
    { threshold: 0.2 }
  )
  
  if (sectionRef.value) {
    observer.observe(sectionRef.value)
  }
  
  // Listener para el parallax
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll() // Calcular posición inicial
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
</script>

<style scoped>
/* ══════════════════════════════════════════
   VARIABLES (Alineadas con tu Hero)
══════════════════════════════════════════ */
.ubi-section {
  --gold:        #F0C000; /* --c-amarillo */
  --gold-mid:    rgba(240, 192, 0, 0.6);
  --gold-low:    rgba(240, 192, 0, 0.25);
  --gold-ghost:  rgba(240, 192, 0, 0.08);
  --cream:       #F5EAD0; /* --c-crema */
  --cream-mid:   rgba(245, 234, 208, 0.7);
  --cream-low:   rgba(245, 234, 208, 0.4);
  --bg-dark:     #0a0700;
  --bg-deep:     #1a1200; /* Color de botón primary */
  --font-display: Georgia, 'Times New Roman', serif;
  --font-body:    'Helvetica Neue', Helvetica, Arial, sans-serif;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}

/* ══════════════════════════════════════════
   SECTION BASE
══════════════════════════════════════════ */
.ubi-section {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background: var(--bg-dark);
  overflow: hidden;
  display: flex;
  align-items: center;
  padding: clamp(4rem, 10vh, 8rem) 0;
}

/* ══════════════════════════════════════════
   FONDO (Inspirado en Hero Overlay)
══════════════════════════════════════════ */
.ubi-bg {
  position: absolute;
  inset: -10%;
  pointer-events: none;
  z-index: 0;
}

.ubi-bg-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 70% 60% at 30% 40%, rgba(240, 192, 0, 0.08) 0%, transparent 60%),
              radial-gradient(ellipse 40% 50% at 80% 70%, rgba(80, 40, 0, 0.3) 0%, transparent 60%);
  transition: transform 0.1s linear;
  will-change: transform;
}

.ubi-bg-vignette {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(6,4,0,0.8) 0%, transparent 25%, transparent 75%, rgba(6,4,0,0.95) 100%),
              linear-gradient(to right, rgba(6,4,0,0.5) 0%, transparent 20%, transparent 80%, rgba(6,4,0,0.5) 100%);
}

.ubi-bg-grain {
  position: absolute;
  inset: 0;
  opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 200px 200px;
  transition: transform 0.1s linear;
  will-change: transform;
}

/* ══════════════════════════════════════════
   TEXTO DECO FONDO
══════════════════════════════════════════ */
.ubi-deco-text {
  position: absolute;
  right: -2%;
  bottom: 5%;
  font-family: var(--font-display);
  font-size: clamp(8rem, 22vw, 18rem);
  font-weight: 900;
  font-style: italic;
  letter-spacing: -0.02em;
  color: transparent;
  -webkit-text-stroke: 1.5px rgba(240, 192, 0, 0.06);
  line-height: 1;
  white-space: nowrap;
  user-select: none;
  pointer-events: none;
  z-index: 1;
  opacity: 0;
  transition: opacity 1.8s var(--ease-out) 0.4s;
  will-change: transform;
}
.ubi-deco-text.visible {
  opacity: 1;
}

/* ══════════════════════════════════════════
   CONTENEDOR PRINCIPAL
══════════════════════════════════════════ */
.ubi-container {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 clamp(1.5rem, 5vw, 4rem);
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: clamp(3rem, 6vw, 7rem);
  align-items: center;
}

/* ══════════════════════════════════════════
   COLUMNA IZQUIERDA (Editorial)
══════════════════════════════════════════ */
.ubi-left {
  opacity: 0;
  transition: opacity 0.8s var(--ease-out) 0.2s;
  will-change: transform;
}
.ubi-left.visible {
  opacity: 1;
}

.ubi-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  font-family: var(--font-body);
  font-size: 0.7rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--gold-mid);
  margin-bottom: 2rem;
  font-weight: 500;
}
.ubi-eyebrow-line {
  display: block;
  width: 40px;
  height: 1.5px;
  background: var(--gold);
  opacity: 0.6;
}

.ubi-title {
  font-family: var(--font-display);
  font-size: clamp(2.8rem, 5vw, 4rem);
  font-weight: 400;
  color: var(--cream);
  line-height: 1.1;
  letter-spacing: -0.01em;
  margin-bottom: 2rem;
}
.ubi-title-emphasis {
  font-style: italic;
  color: var(--gold);
  font-size: 1.2em;
  display: inline-block;
  margin-top: 0.2rem;
}

.ubi-rule {
  width: 60px;
  height: 2px;
  background: var(--gold);
  opacity: 0.4;
  margin-bottom: 2.5rem;
}

.ubi-data-block {
  display: flex;
  flex-direction: column;
  gap: 1.8rem;
  margin-bottom: 3.5rem;
}

.ubi-data-item {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.ubi-label {
  font-family: var(--font-body);
  font-size: 0.65rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--gold-mid);
}

.ubi-value {
  font-family: var(--font-display);
  font-size: 1.1rem;
  color: var(--cream-mid);
  line-height: 1.6;
  font-weight: 300;
}

/* ══ CTA (Estilo Botón Outline del Hero) ══ */
.ubi-cta {
  display: inline-flex;
  align-items: center;
  gap: 20px;
  padding: 1rem 2.2rem;
  border: 1.5px solid var(--gold-mid);
  color: var(--gold);
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  text-decoration: none;
  background: transparent;
  transition: all 0.3s ease;
  width: fit-content;
  position: relative;
  z-index: 1;
}
.ubi-cta:hover {
  border-color: var(--gold);
  color: var(--bg-dark);
  background: var(--gold);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(240, 192, 0, 0.2);
}
.ubi-cta-arrow {
  width: 16px;
  height: 16px;
  transition: transform 0.3s ease;
}
.ubi-cta:hover .ubi-cta-arrow {
  transform: translateX(5px);
}

/* ══════════════════════════════════════════
   COLUMNA DERECHA — MAPA (Efecto TV)
══════════════════════════════════════════ */
.ubi-right {
  opacity: 0;
  transition: opacity 0.8s var(--ease-out) 0.4s;
  will-change: transform;
}
.ubi-right.visible {
  opacity: 1;
}

.ubi-map-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1.1;
  max-height: 600px;
  border: 1px solid rgba(240, 192, 0, 0.2);
  background: var(--bg-deep);
  padding: 0.8rem;
}

/* Esquinas decorativas (Estilo editorial) */
.ubi-corner {
  position: absolute;
  width: 24px;
  height: 24px;
  z-index: 20;
  pointer-events: none;
  transition: opacity 0.5s;
}
.ubi-corner::before,
.ubi-corner::after {
  content: '';
  position: absolute;
  background: var(--gold);
}
.ubi-corner::before { height: 2px; width: 100%; top: 0; left: 0; }
.ubi-corner::after  { width: 2px;  height: 100%; top: 0; left: 0; }

.ubi-corner--tl { top: 0; left: 0; }
.ubi-corner--tr { top: 0; right: 0; transform: scaleX(-1); }
.ubi-corner--bl { bottom: 0; left: 0; transform: scaleY(-1); }
.ubi-corner--br { bottom: 0; right: 0; transform: scale(-1); }

/* Efecto "TV Encendiendo" para el mapa */
.ubi-map-screen {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  transform: scaleY(0.005) scaleX(1);
  filter: brightness(3) saturate(0) contrast(2);
  transition: none;
}

.ubi-right.visible .ubi-map-screen {
  animation: map-tv-on 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes map-tv-on {
  0%   { transform: scaleY(0.005) scaleX(1);   filter: brightness(4) saturate(0) contrast(3); }
  10%  { transform: scaleY(0.05)  scaleX(1);   filter: brightness(3) saturate(0) contrast(2); }
  20%  { transform: scaleY(1)     scaleX(1.02); filter: brightness(1.8) saturate(0.3) contrast(1.4); }
  40%  { transform: scaleY(1)     scaleX(1);    filter: brightness(1.2) saturate(0.7) contrast(1.1); }
  100% { transform: scaleY(1)     scaleX(1);    filter: brightness(1)   saturate(1)   contrast(1); }
}

.ubi-map-screen iframe {
  width: 100%;
  height: 100%;
  border: none;
  filter: invert(85%) hue-rotate(180deg) saturate(0.4) brightness(0.6);
  opacity: 0.95;
  display: block;
}

.ubi-map-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(to bottom, rgba(10,7,0,0.4) 0%, transparent 20%, transparent 80%, rgba(10,7,0,0.6) 100%);
  border: 1px solid rgba(240, 192, 0, 0.1);
}

/* Pin Minimalista con label */
.ubi-pin {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -100%);
  z-index: 15;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.ubi-pin-dot {
  width: 14px;
  height: 14px;
  background: var(--gold);
  border-radius: 50%;
  box-shadow: 0 0 24px rgba(240, 192, 0, 0.7);
  border: 2.5px solid #1a1200;
  position: relative;
  z-index: 2;
  animation: pin-float 3s ease-in-out infinite;
}

.ubi-pin-pulse {
  position: absolute;
  top: 7px;
  left: 7px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1.5px solid var(--gold-mid);
  animation: pin-pulse 2.5s ease-out infinite;
  z-index: 1;
  transform: translate(-50%, -50%);
}

.ubi-pin-label {
  background: rgba(10, 7, 0, 0.85);
  backdrop-filter: blur(4px);
  padding: 6px 14px;
  border: 1px solid rgba(240, 192, 0, 0.25);
  font-family: var(--font-body);
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--gold);
  white-space: nowrap;
  animation: label-float 3s ease-in-out infinite;
}

@keyframes pin-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

@keyframes label-float {
  0%, 100% { transform: translateY(0); opacity: 0.9; }
  50% { transform: translateY(-6px); opacity: 1; }
}

@keyframes pin-pulse {
  0% { opacity: 0.8; transform: translate(-50%, -50%) scale(0.6); }
  100% { opacity: 0; transform: translate(-50%, -50%) scale(1.6); }
}

/* ══════════════════════════════════════════
   RESPONSIVE
══════════════════════════════════════════ */
@media (max-width: 968px) {
  .ubi-container {
    gap: 2.5rem;
  }
  
  .ubi-title {
    font-size: clamp(2.4rem, 4vw, 3.2rem);
  }
}

@media (max-width: 768px) {
  .ubi-section {
    min-height: auto;
    padding: 6rem 0;
  }
  
  .ubi-container {
    grid-template-columns: 1fr;
    gap: 3.5rem;
  }
  
  .ubi-left {
    text-align: center;
    align-items: center;
  }
  
  .ubi-eyebrow {
    justify-content: center;
  }
  
  .ubi-rule {
    margin-left: auto;
    margin-right: auto;
  }
  
  .ubi-cta {
    margin-left: auto;
    margin-right: auto;
  }
  
  .ubi-deco-text {
    font-size: clamp(5rem, 15vw, 8rem);
    bottom: 10%;
    right: 50%;
    transform: translateX(50%);
    text-align: center;
  }
  
  .ubi-deco-text.visible {
    transform: translateX(50%);
  }
  
  .ubi-map-frame {
    aspect-ratio: 4 / 3;
    max-height: 400px;
  }
  
  .ubi-data-block {
    margin-bottom: 2.5rem;
  }
  
  .ubi-value {
    font-size: 1rem;
  }
}

@media (max-width: 480px) {
  .ubi-section {
    padding: 4rem 0;
  }
  
  .ubi-container {
    padding: 0 1.2rem;
  }
  
  .ubi-title {
    font-size: 2rem;
  }
  
  .ubi-eyebrow {
    font-size: 0.6rem;
    letter-spacing: 0.2em;
  }
  
  .ubi-eyebrow-line {
    width: 25px;
  }
  
  .ubi-cta {
    padding: 0.8rem 1.5rem;
    font-size: 0.7rem;
    gap: 15px;
  }
  
  .ubi-map-frame {
    aspect-ratio: 1 / 1;
    padding: 0.5rem;
  }
  
  .ubi-corner {
    width: 16px;
    height: 16px;
  }
  
  .ubi-pin-label {
    font-size: 0.6rem;
    padding: 4px 10px;
  }
  
  .ubi-deco-text {
    font-size: 3.5rem;
    bottom: 5%;
    -webkit-text-stroke: 1px rgba(240, 192, 0, 0.08);
  }
}

/* Ajustes para pantallas muy pequeñas */
@media (max-width: 360px) {
  .ubi-title {
    font-size: 1.8rem;
  }
  
  .ubi-cta {
    padding: 0.7rem 1.2rem;
    font-size: 0.65rem;
  }
  
  .ubi-pin-label {
    font-size: 0.55rem;
    padding: 3px 8px;
  }
}

/* Ajustes para pantallas grandes */
@media (min-width: 1400px) {
  .ubi-container {
    max-width: 1300px;
  }
  
  .ubi-title {
    font-size: 4.5rem;
  }
  
  .ubi-map-frame {
    max-height: 650px;
  }
}
</style>