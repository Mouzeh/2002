<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const sectionRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)
const displayYear = ref(0)
const scrollProgress = ref(0)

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
    const smoothed = Math.min(1, scrollProgress.value * 1.2)
    scrollProgress.value = smoothed
  })
}

const animateCounter = () => {
  const start = 0
  const end = 47
  const duration = 1500
  let startTime: number | null = null
  
  const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4)
  
  const animate = (timestamp: number) => {
    if (!startTime) startTime = timestamp
    const elapsed = timestamp - startTime
    const progress = Math.min(elapsed / duration, 1)
    
    displayYear.value = Math.round(start + (end - start) * easeOutQuart(progress))
    
    if (progress < 1) {
      requestAnimationFrame(animate)
    } else {
      displayYear.value = end
    }
  }
  
  requestAnimationFrame(animate)
}

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !isVisible.value) {
        isVisible.value = true
        setTimeout(() => {
          animateCounter()
        }, 200)
      }
    },
    { threshold: 0.3 }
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
</script>

<template>
  <section ref="sectionRef" class="legacy-stats" :class="{ 'is-visible': isVisible }">
    <!-- Contenido principal ultra compacto -->
    <div class="legacy-container">
      <div 
        class="legacy-content"
        :style="{ 
          opacity: Math.min(1, scrollProgress * 1.8),
          transform: `translateY(${(1 - scrollProgress) * 10}px)` 
        }"
      >
        <!-- Número y texto en línea -->
        <div class="legacy-main">
          <div class="legacy-number">
            <span class="number-big">{{ displayYear }}</span>
            <span class="number-plus">+</span>
          </div>
          
          <div class="legacy-text">
            <span class="text-title">Años de Historia</span>
            <span class="text-sub">Desde 1978 en Villarrica</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Año decorativo de fondo -->
    <div 
      class="legacy-bg-year"
      :style="{ 
        opacity: scrollProgress * 0.06,
        transform: `translateX(${scrollProgress * 20}px)` 
      }"
    >
      1978
    </div>
  </section>
</template>

<style scoped>
/* ══════════════════════════════════════════
   VARIABLES
══════════════════════════════════════════ */
.legacy-stats {
  --gold: #F0C000;
  --gold-mid: rgba(240, 192, 0, 0.6);
  --gold-low: rgba(240, 192, 0, 0.15);
  --cream: #F5EAD0;
  --cream-mid: rgba(245, 234, 208, 0.7);
  --bg-dark: #0a0700;
  --font-display: Georgia, 'Times New Roman', serif;
  --font-body: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}

/* ══════════════════════════════════════════
   SECTION BASE
══════════════════════════════════════════ */
.legacy-stats {
  position: relative;
  padding: 1.8rem 2rem;
  background: var(--bg-dark);
  border-top: 1px solid rgba(240, 192, 0, 0.12);
  border-bottom: 1px solid rgba(240, 192, 0, 0.12);
  overflow: hidden;
}

/* ══════════════════════════════════════════
   CONTENEDOR
══════════════════════════════════════════ */
.legacy-container {
  position: relative;
  z-index: 10;
  max-width: 700px;
  margin: 0 auto;
}

.legacy-content {
  transition: opacity 0.5s var(--ease-out), transform 0.5s var(--ease-out);
}

/* ══════════════════════════════════════════
   CONTENIDO PRINCIPAL - EN LÍNEA
══════════════════════════════════════════ */
.legacy-main {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  flex-wrap: wrap;
  padding: 0.5rem 0;
}

.legacy-number {
  display: flex;
  align-items: baseline;
  gap: 0.15rem;
}

.number-big {
  font-family: var(--font-display);
  font-size: clamp(2.8rem, 7vw, 4rem);
  font-weight: 800;
  color: var(--gold);
  line-height: 1;
  letter-spacing: -0.02em;
}

.number-plus {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 3.5vw, 2.2rem);
  font-weight: 700;
  color: var(--gold-mid);
  line-height: 1;
}

.legacy-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.text-title {
  font-family: var(--font-display);
  font-size: clamp(1.4rem, 3.5vw, 2rem);
  font-weight: 400;
  color: var(--cream);
  line-height: 1.2;
  font-style: italic;
}

.text-sub {
  font-family: var(--font-body);
  font-size: clamp(0.6rem, 1.5vw, 0.75rem);
  color: var(--cream-mid);
  letter-spacing: 0.15em;
  text-transform: uppercase;
  margin-top: 0.15rem;
}

/* ══════════════════════════════════════════
   AÑO DECORATIVO DE FONDO
══════════════════════════════════════════ */
.legacy-bg-year {
  position: absolute;
  bottom: -0.5rem;
  right: 0.5rem;
  font-family: var(--font-display);
  font-size: clamp(3.5rem, 10vw, 6rem);
  font-weight: 900;
  font-style: italic;
  color: transparent;
  -webkit-text-stroke: 1.5px rgba(240, 192, 0, 0.04);
  line-height: 1;
  white-space: nowrap;
  user-select: none;
  pointer-events: none;
  z-index: 1;
  transition: opacity 0.6s ease, transform 0.8s var(--ease-out);
}

/* ══════════════════════════════════════════
   RESPONSIVE
══════════════════════════════════════════ */
@media (max-width: 640px) {
  .legacy-stats {
    padding: 1.5rem 1.5rem;
  }

  .legacy-main {
    gap: 1rem;
  }

  .number-big {
    font-size: 2.5rem;
  }

  .number-plus {
    font-size: 1.3rem;
  }

  .text-title {
    font-size: 1.2rem;
  }

  .text-sub {
    font-size: 0.55rem;
  }

  .legacy-bg-year {
    font-size: 3rem;
  }
}

@media (max-width: 480px) {
  .legacy-stats {
    padding: 1.2rem 1rem;
  }

  .legacy-main {
    flex-direction: column;
    gap: 0.4rem;
    text-align: center;
  }

  .legacy-text {
    align-items: center;
    text-align: center;
  }

  .legacy-bg-year {
    font-size: 2.5rem;
  }
}

@media (min-width: 1400px) {
  .legacy-stats {
    padding: 2rem 2rem;
  }

  .number-big {
    font-size: 4.5rem;
  }

  .text-title {
    font-size: 2.2rem;
  }

  .text-sub {
    font-size: 0.8rem;
  }
}
</style>