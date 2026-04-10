<script setup lang="ts">
const { heroParallax } = useScroll()

const displayYear = ref(2026)
const isSettled = ref(false)
const photoReady = ref(false)

onMounted(() => {
  // Efecto TV encendiendo
  setTimeout(() => { photoReady.value = true }, 100)

  // Contador
  setTimeout(() => {
    const start = 2026
    const end = 2001
    const duration = 1400
    let startTime: number | null = null
    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4)

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      displayYear.value = Math.round(start - (start - end) * easeOutQuart(progress))
      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        displayYear.value = end
        isSettled.value = true
      }
    }
    requestAnimationFrame(animate)
  }, 900)
})
</script>

<template>
  <section class="hero">
    <div class="hero-bg" :style="{ transform: `translateY(${heroParallax}px)` }">
      <img
        class="hero-photo"
        :class="{ 'is-on': photoReady }"
        src="/fotos/83723256_2502567816654467_654139221581234176_n.jpg"
        alt="Café 2001"
      />
      <div class="hero-overlay"/>
      <!-- Líneas de scanline para efecto retro -->
      <div class="scanlines"/>
    </div>

    <div class="hero-content">

      <!-- Badge ubicación -->
      <div
        v-motion
        :initial="{ opacity: 0, y: -10 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 500, delay: 400 } }"
        class="hero-badge"
      >
        <span class="badge-dot"/>
        Villarrica, Chile
        <span class="badge-divider">—</span>
        Desde 1978
      </div>

      <!-- Título -->
      <h1 class="hero-title">
        <span
          v-motion
          :initial="{ opacity: 0, y: 30 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 900, delay: 550 } }"
          class="hero-cafe"
        >Café</span>

        <span class="hero-year-wrap">
          <span class="hero-year" :class="{ 'is-settled': isSettled }">{{ displayYear }}</span>
          <span class="hero-year-glow" :class="{ 'is-settled': isSettled }"/>
        </span>
      </h1>

      <!-- Subtítulo con fondo para que resalte -->
      <p
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 800 } }"
        class="hero-sub"
      >
        Tradición familiar en el corazón de Villarrica.
      </p>

      <div
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 1000 } }"
        class="hero-ctas"
      >
        <a href="#menu" class="btn btn--primary">Ver Carta</a>
        <a href="#nosotros" class="btn btn--outline">Nuestra Historia</a>
      </div>
    </div>

    <div
      v-motion
      :initial="{ opacity: 0 }"
      :enter="{ opacity: 1, transition: { duration: 600, delay: 1400 } }"
      class="scroll-indicator"
    >
      <span class="scroll-label">Scroll</span>
      <div class="scroll-line"/>
    </div>
  </section>
</template>

<style scoped>
.hero {
  height: 100vh;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ── TV retro encendiendo ── */
.hero-bg { position: absolute; inset: -20%; }

.hero-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 25%;
  opacity: 0;
  transform: scaleY(0.004) scaleX(1);
  filter: brightness(3) saturate(0) contrast(2);
  transition: none;
}

.hero-photo.is-on {
  animation: tv-on 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes tv-on {
  0%   { opacity: 1; transform: scaleY(0.004) scaleX(1);   filter: brightness(4) saturate(0) contrast(3); }
  8%   { opacity: 1; transform: scaleY(0.04)  scaleX(1);   filter: brightness(3) saturate(0) contrast(2); }
  15%  { opacity: 1; transform: scaleY(1)     scaleX(1.06);filter: brightness(2) saturate(0.2) contrast(1.5); }
  30%  { opacity: 1; transform: scaleY(1)     scaleX(1);   filter: brightness(1.4) saturate(0.6) contrast(1.2); }
  60%  { opacity: 1; transform: scaleY(1)     scaleX(1);   filter: brightness(1.1) saturate(0.9) contrast(1.05); }
  100% { opacity: 1; transform: scaleY(1)     scaleX(1);   filter: brightness(1)   saturate(1)   contrast(1); }
}

/* Scanlines sutiles */
.scanlines {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    transparent 0px,
    transparent 3px,
    rgba(0,0,0,0.07) 3px,
    rgba(0,0,0,0.07) 4px
  );
  pointer-events: none;
  opacity: 0;
  animation: scanlines-fade 1.2s ease forwards;
}
@keyframes scanlines-fade {
  0%   { opacity: 0.8; }
  100% { opacity: 0; }
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to bottom, rgba(6,4,0,0.75) 0%, rgba(6,4,0,0.15) 30%, rgba(6,4,0,0.4) 65%, rgba(6,4,0,0.97) 100%),
    radial-gradient(ellipse 110% 80% at 50% 50%, transparent 35%, rgba(6,4,0,0.6) 100%);
}
.hero-overlay::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(50,25,0,0.22);
  mix-blend-mode: multiply;
}

/* ── Contenido ── */
.hero-content {
  position: relative;
  text-align: center;
  padding: 0 2rem;
  margin-top: 28vh;
}

/* Badge ubicación */
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.45rem 1.1rem;
  border: 1px solid rgba(240,192,0,0.35);
  background: rgba(240,192,0,0.08);
  backdrop-filter: blur(6px);
  font-family: var(--font-body);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--c-amarillo);
  margin-bottom: 1.5rem;
}
.badge-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--c-amarillo);
  animation: dot-pulse 2s ease-in-out infinite;
}
@keyframes dot-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.4; transform: scale(0.7); }
}
.badge-divider { opacity: 0.4; }

/* Título */
.hero-title {
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1;
  margin-bottom: 1rem;
}

.hero-cafe {
  font-family: 'Georgia', 'Times New Roman', serif;
  font-size: clamp(3rem, 8vw, 7rem);
  font-weight: 400;
  font-style: italic;
  color: #fff;
  letter-spacing: 0.12em;
  text-shadow:
    0 2px 4px rgba(0,0,0,0.9),
    0 8px 32px rgba(0,0,0,0.7);
}

.hero-year-wrap {
  position: relative;
  display: inline-block;
  min-width: 4ch;
  text-align: center;
}

.hero-year {
  display: inline-block;
  font-family: var(--font-display);
  font-size: clamp(5.5rem, 16vw, 13rem);
  font-weight: 800;
  font-style: italic;
  color: var(--c-amarillo);
  letter-spacing: -0.02em;
  line-height: 0.88;
  text-shadow:
    0 2px 8px rgba(0,0,0,0.95),
    0 8px 48px rgba(0,0,0,0.7);
  transition: text-shadow 0.5s ease, transform 0.4s ease;
}

.hero-year.is-settled {
  text-shadow:
    0 2px 8px rgba(0,0,0,0.95),
    0 8px 48px rgba(0,0,0,0.7),
    0 0 50px rgba(240,192,0,0.45),
    0 0 100px rgba(240,192,0,0.2);
  animation: settle-pulse 0.5s ease forwards;
}
@keyframes settle-pulse {
  0%   { transform: scale(1.0); }
  45%  { transform: scale(1.05); }
  100% { transform: scale(1.0); }
}

.hero-year-glow {
  position: absolute;
  inset: -30% -15%;
  border-radius: 50%;
  background: radial-gradient(ellipse at center, rgba(240,192,0,0.3) 0%, transparent 70%);
  opacity: 0;
  pointer-events: none;
  filter: blur(24px);
  transition: opacity 0.6s ease;
}
.hero-year-glow.is-settled {
  animation: glow-burst 1.8s ease forwards;
}
@keyframes glow-burst {
  0%   { opacity: 0;   transform: scale(0.7); }
  35%  { opacity: 1;   transform: scale(1.15); }
  100% { opacity: 0.3; transform: scale(1.0); }
}

/* Subtítulo */
.hero-sub {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 400;
  color: var(--c-crema);
  letter-spacing: 0.04em;
  margin-bottom: 2.5rem;
  padding: 0.5rem 1.5rem;
  background: rgba(6,4,0,0.55);
  backdrop-filter: blur(8px);
  border-left: 2px solid rgba(240,192,0,0.5);
}

/* Botones */
.hero-ctas { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }

.btn {
  padding: 0.9rem 2.4rem;
  text-decoration: none;
  font-family: var(--font-body);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  transition: all 0.25s ease;
}
.btn--primary {
  background: var(--c-amarillo);
  color: #1a1200;
}
.btn--primary:hover {
  background: var(--c-crema);
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(240,192,0,0.3);
}
.btn--outline {
  border: 1px solid rgba(245,234,208,0.4);
  color: #fff;
  background: rgba(0,0,0,0.3);
}
.btn--outline:hover {
  border-color: var(--c-amarillo);
  color: var(--c-amarillo);
  transform: translateY(-2px);
}

/* Scroll */
.scroll-indicator {
  position: absolute;
  bottom: 2.5rem; left: 50%;
  transform: translateX(-50%);
  display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
}
.scroll-label {
  font-family: var(--font-body);
  font-size: 0.6rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: rgba(240,192,0,0.6);
}
.scroll-line {
  width: 1px; height: 40px;
  background: linear-gradient(to bottom, rgba(240,192,0,0.6), transparent);
  animation: pulse-line 2s ease-in-out infinite;
}
@keyframes pulse-line {
  0%, 100% { opacity: 0.35; }
  50%       { opacity: 1; }
}
</style>