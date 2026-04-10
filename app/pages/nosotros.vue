<template>
  <div class="nosotros-page">
    <TheNavbar />

    <!-- ══════════════════════════════════════
         HERO  (sin cambios)
    ══════════════════════════════════════ -->
    <section class="hero">
      <div
        class="hero__bg"
        :style="{ backgroundImage: 'url(/fotos/83723256_2502567816654467_654139221581234176_n.jpg)' }"
      />
      <div class="hero__overlay" />
      <div class="hero__content" :class="{ 'is-visible': mounted }">
        <span class="eyebrow">Villarrica · Chile · Desde 1978</span>
        <h1 class="hero__title">Nuestra<br /><em>Historia</em></h1>
        <div class="hero__rule" />
        <p class="hero__tagline">La familia que le dio sabor a la ciudad</p>
      </div>
      <div class="hero__scroll-hint" :class="{ 'is-visible': mounted }">
        <span class="hero__scroll-line" />
      </div>
    </section>

    <!-- ══════════════════════════════════════
         CITA FUNDACIONAL — animación palabra a palabra
    ══════════════════════════════════════ -->
    <section class="quote-section" ref="quoteSectionRef">
      <div class="container">
        <blockquote class="big-quote" :class="{ 'quote-triggered': quoteTriggered }">
          <p class="big-quote__text" aria-label="Somos una familia y personas al igual que ustedes, donde abunda la preocupación y el cariño por entregarles el mejor servicio en cada plato que servimos.">
            <span
              v-for="(word, i) in quoteWords"
              :key="i"
              class="quote-word"
              :class="{ 'word-on': wordVisible[i] }"
              :style="{ '--wi': i }"
              aria-hidden="true"
            >{{ word }}&thinsp;</span>
          </p>
          <div class="big-quote__rule" :class="{ 'rule-on': ruleVisible }" />
          <footer class="big-quote__author" :class="{ 'author-on': authorVisible }">
            — Nancy &amp; Rupe, fundadores del Café 2001
          </footer>
        </blockquote>
      </div>
    </section>

    <!-- ══════════════════════════════════════
         HISTORIA  (sin cambios)
    ══════════════════════════════════════ -->
    <section class="historia">
      <div class="container historia__grid">
        <div class="historia__foto-wrap js-reveal reveal--left">
          <div class="historia__foto-frame">
            <img
              src="/fotos/nosotros/imagen-nosotros2-2.jpg"
              alt="Nancy, Rupe y Sol — la familia fundadora del Café 2001"
              class="historia__foto"
            />
            <div class="historia__foto-caption">
              Nancy, Rupe y Sol — la familia detrás del 2001
            </div>
          </div>
          <div class="historia__año-badge">
            <span class="historia__año-num">1978</span>
            <span class="historia__año-label">Villarrica</span>
          </div>
        </div>

        <div class="historia__texto js-reveal reveal--right" style="--delay:120ms">
          <span class="eyebrow">El comienzo</span>
          <h2 class="section-title">Una historia romántica<br />y muy linda</h2>
          <p class="body-text">
            Todo comenzó el <strong>20 de enero de 1973</strong>, cuando Nancy y Rupe
            abrieron su primer negocio: el mítico <em>Quiosco Acuario</em>, cuya venta de
            completos y almuerzos fue tal éxito que impulsó un sueño más grande.
          </p>
          <p class="body-text">
            En <strong>1978</strong> nació el <strong>Café 2001</strong>, convirtiéndose
            de inmediato en la sensación culinaria de Villarrica. Un matrimonio, su hija Sol
            y un gran equipo humano: así se escribió una historia que hoy supera los
            <strong>47 años</strong> de tradición ininterrumpida.
          </p>
          <p class="body-text">
            Hoy el Café 2001 sigue siendo el punto de encuentro de la ciudad lacustre
            de la Araucanía — donde cada visitante encuentra calor, familiaridad y un sabor
            que no cambia porque no tiene por qué hacerlo.
          </p>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════
         ¿POR QUÉ 2001?  (sin cambios)
    ══════════════════════════════════════ -->
    <section class="porque">
      <div class="container">
        <div class="porque__header js-reveal reveal--up">
          <span class="eyebrow eyebrow--gold">La pregunta</span>
          <h2 class="section-title section-title--light">¿Por qué 2001?</h2>
        </div>
        <div class="porque__dialogos">
          <div class="porque__dialogo js-reveal reveal--left">
            <div class="porque__avatar porque__avatar--nancy">N</div>
            <div class="porque__bubble porque__bubble--nancy">
              <span class="porque__nombre">Nancy</span>
              <p>«¡¿Y por qué no?! Si llegamos al año 2000… ¡Falta tanto aún! Seremos viejitos para ese entonces…»</p>
            </div>
          </div>
          <div class="porque__dialogo porque__dialogo--flip js-reveal reveal--right" style="--delay:100ms">
            <div class="porque__bubble porque__bubble--rupe">
              <span class="porque__nombre">Rupe</span>
              <p>«Mmm, me gusta como suena 2001. Así seremos parte del nuevo siglo.»</p>
            </div>
            <div class="porque__avatar porque__avatar--rupe">R</div>
          </div>
        </div>
        <p class="porque__conclusion js-reveal reveal--up" style="--delay:80ms">
          ¡Decidido! <strong>Café 2001.</strong> Así nació esta marca de tradición
          familiar que hoy es sinónimo de Villarrica en todo Chile.
        </p>
      </div>
    </section>

    <!-- ══════════════════════════════════════
         TIMELINE — versión mejorada
    ══════════════════════════════════════ -->
    <section class="timeline-section">
      <div class="container">
        <div class="timeline-section__header js-reveal reveal--up">
          <span class="eyebrow">El camino recorrido</span>
          <h2 class="section-title">47 años de historia</h2>
        </div>

        <div class="timeline" ref="timelineRef">
          <!-- Línea de fondo -->
          <div class="timeline__track">
            <div class="timeline__track-fill" :style="{ height: trackFillHeight }" />
          </div>

          <div
            v-for="(hito, i) in hitos"
            :key="hito.año"
            class="timeline__item"
            :class="[
              i % 2 === 0 ? 'tl--left' : 'tl--right',
              { 'dot-active': activeDots[i], 'card-active': activeCards[i] }
            ]"
            :ref="el => { if (el) itemRefs[i] = el as HTMLElement }"
          >
            <!-- CARD IZQUIERDA (índices pares) -->
            <div v-if="i % 2 === 0" class="timeline__card">
              <div class="timeline__card-inner">
                <div class="timeline__card-glow" />
                <span class="timeline__año">{{ hito.año }}</span>
                <h3 class="timeline__titulo">{{ hito.titulo }}</h3>
                <p class="timeline__desc">{{ hito.desc }}</p>
                <div class="timeline__card-line" />
              </div>
            </div>
            <div v-else class="timeline__spacer" />

            <!-- DOT central -->
            <div class="timeline__dot-wrap">
              <div class="timeline__dot">
                <div class="timeline__dot-bg" />
                <div class="timeline__dot-inner" />
                <div class="timeline__dot-ring" />
                <div class="timeline__dot-ring2" />
              </div>
            </div>

            <!-- CARD DERECHA (índices impares) -->
            <div v-if="i % 2 !== 0" class="timeline__card">
              <div class="timeline__card-inner">
                <div class="timeline__card-glow" />
                <span class="timeline__año">{{ hito.año }}</span>
                <h3 class="timeline__titulo">{{ hito.titulo }}</h3>
                <p class="timeline__desc">{{ hito.desc }}</p>
                <div class="timeline__card-line" />
              </div>
            </div>
            <div v-else class="timeline__spacer" />
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════
         PILARES  (sin cambios)
    ══════════════════════════════════════ -->
    <section class="pilares">
      <div class="container">
        <div class="pilares__header js-reveal reveal--up">
          <span class="eyebrow">Lo que nos define</span>
          <h2 class="section-title">El alma del 2001</h2>
        </div>
        <div class="pilares__grid">
          <div
            v-for="(p, i) in pilares"
            :key="p.titulo"
            class="pilar js-reveal reveal--up"
            :style="{ '--delay': `${i * 100}ms` }"
          >
            <div class="pilar__ornament">{{ p.ornament }}</div>
            <h3 class="pilar__titulo">{{ p.titulo }}</h3>
            <p class="pilar__desc">{{ p.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════════════
         CTA FINAL  (sin cambios)
    ══════════════════════════════════════ -->
    <section class="cta">
      <div class="container cta__inner js-reveal reveal--up">
        <span class="eyebrow eyebrow--gold">Te esperamos</span>
        <h2 class="cta__title">El clásico de Villarrica</h2>
        <p class="cta__address">Camilo Henríquez 379 · Lun–Vie 08:15 – 22:30 h</p>
        <NuxtLink to="/" class="cta__btn">Volver al inicio</NuxtLink>
      </div>
    </section>

    <TheFooter />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, reactive } from 'vue'

/* ────────────────────────────────────────
   ESTADO GENERAL
──────────────────────────────────────── */
const mounted    = ref(false)
const timelineRef = ref<HTMLElement | null>(null)
const quoteSectionRef = ref<HTMLElement | null>(null)
const itemRefs   = reactive<HTMLElement[]>([])

const trackFillHeight = ref('0px')
const activeDots  = reactive<boolean[]>(Array(6).fill(false))
const activeCards = reactive<boolean[]>(Array(6).fill(false))

/* ────────────────────────────────────────
   CITA — ANIMACIÓN PALABRA POR PALABRA
──────────────────────────────────────── */
const quoteText = 'Somos una familia y personas al igual que ustedes, donde abunda la preocupación y el cariño por entregarles el mejor servicio en cada plato que servimos.'
const quoteWords  = quoteText.split(' ')
const wordVisible  = reactive<boolean[]>(Array(quoteWords.length).fill(false))
const ruleVisible  = ref(false)
const authorVisible = ref(false)
const quoteTriggered = ref(false)

function triggerQuote() {
  if (quoteTriggered.value) return
  quoteTriggered.value = true

  // Cada palabra aparece escalonada (55 ms entre palabras)
  quoteWords.forEach((_, i) => {
    setTimeout(() => { wordVisible[i] = true }, i * 55)
  })

  const totalDelay = quoteWords.length * 55 + 100
  setTimeout(() => { ruleVisible.value  = true }, totalDelay)
  setTimeout(() => { authorVisible.value = true }, totalDelay + 250)
}

/* ────────────────────────────────────────
   SCROLL HANDLER
──────────────────────────────────────── */
let scrollHandler: (() => void) | null = null

onMounted(() => {
  requestAnimationFrame(() => {
    setTimeout(() => { mounted.value = true }, 80)
  })

  /* — Observer general js-reveal — */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const el = entry.target as HTMLElement
        const delay = parseInt(el.style.getPropertyValue('--delay') || '0')
        setTimeout(() => el.classList.add('is-visible'), delay)
        io.unobserve(el)
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  )
  document.querySelectorAll('.js-reveal').forEach((el) => io.observe(el))

  /* — Observer cita (activa al 30 % visible) — */
  const quoteObs = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        triggerQuote()
        quoteObs.disconnect()
      }
    },
    { threshold: 0.3 }
  )
  if (quoteSectionRef.value) quoteObs.observe(quoteSectionRef.value)

  /* — Scroll: línea timeline + dots/cards (bidireccional) — */
  scrollHandler = () => {
    if (!timelineRef.value) return

    const tlRect = timelineRef.value.getBoundingClientRect()
    const winH   = window.innerHeight

    // Porcentaje de la línea dorada
    const scrolled = Math.max(0, winH * 0.58 - tlRect.top)
    const pct      = Math.min(1, scrolled / timelineRef.value.offsetHeight)
    trackFillHeight.value = `${pct * 100}%`

    // Cada item: activar/desactivar según posición (bidireccional)
    itemRefs.forEach((el, i) => {
      if (!el) return
      const rect = el.getBoundingClientRect()
      const inView = rect.top < winH * 0.74 && rect.bottom > 0
      activeDots[i]  = inView
      activeCards[i] = inView
    })
  }

  window.addEventListener('scroll', scrollHandler, { passive: true })
  scrollHandler()
})

onUnmounted(() => {
  if (scrollHandler) window.removeEventListener('scroll', scrollHandler)
})

/* ────────────────────────────────────────
   DATOS
──────────────────────────────────────── */
const hitos = [
  {
    año: '1973',
    titulo: 'Quiosco Acuario',
    desc: 'El 20 de enero, Nancy y Rupe abren su primer negocio. Completos y almuerzos caseros que conquistaron el paladar de Villarrica desde el primer día.',
  },
  {
    año: '1978',
    titulo: 'Nace el Café 2001',
    desc: 'El éxito del quiosco impulsa el gran sueño. Abren el Café 2001 en pleno centro de Villarrica y se convierten en la sensación culinaria de la ciudad.',
  },
  {
    año: '1990s',
    titulo: 'Crecimiento familiar',
    desc: 'Su hija Sol se integra al equipo, aportando energía renovada. La tradición familiar se afirma como el sello que distingue al 2001 de todo lo demás.',
  },
  {
    año: '2000',
    titulo: 'El nuevo siglo',
    desc: 'Llega el año que inspiró el nombre. El Café 2001 cumplió su promesa y celebró el milenio junto a generaciones de clientes fieles.',
  },
  {
    año: '2020s',
    titulo: 'Delivery & modernización',
    desc: 'Sin perder su esencia, el 2001 incorpora delivery a domicilio para seguir llegando a las familias de Villarrica con el cariño de siempre.',
  },
  {
    año: 'Hoy',
    titulo: '47 años y contando',
    desc: 'El Café 2001 sigue siendo el punto de encuentro obligado de Villarrica, fiel a su lema: tradición familiar desde 1978.',
  },
]

const pilares = [
  {
    ornament: '♥',
    titulo: 'Familia',
    desc: 'Un negocio que nació en familia y que trata a cada cliente como parte de ella. El cariño en cada plato viene de adentro.',
  },
  {
    ornament: '✦',
    titulo: 'Tradición',
    desc: 'Recetas y sabores que no cambian porque no tienen por qué hacerlo. La constancia es nuestra firma desde 1978.',
  },
  {
    ornament: '◈',
    titulo: 'Calidad',
    desc: 'Desde el primer completo hasta el último café del día, cada pedido sale con el mismo estándar que nos hizo clásicos.',
  },
  {
    ornament: '◇',
    titulo: 'Comunidad',
    desc: 'Somos parte de Villarrica, de su historia y de su gente. Aquí cada visitante encuentra un lugar cálido y familiar.',
  },
]
</script>

<style scoped>
/* ══ BASE ═══════════════════════════════════════════ */
.nosotros-page {
  background: var(--c-noche);
  color: var(--c-crema);
  overflow-x: hidden;
}
.container {
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 2rem;
}
.eyebrow {
  display: block;
  font-family: var(--font-body);
  font-size: 0.7rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--c-ambar);
  margin-bottom: 1rem;
}
.eyebrow--gold { color: var(--c-amarillo); }

.section-title {
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 4vw, 2.9rem);
  font-weight: 700;
  color: var(--c-crema);
  line-height: 1.18;
  margin-bottom: 1.75rem;
}
.section-title--light { color: var(--c-amarillo); }

.body-text {
  font-family: var(--font-body);
  font-size: 1.05rem;
  line-height: 1.9;
  color: rgba(255, 245, 220, 0.78);
  margin-bottom: 1.25rem;
}
.body-text strong { color: var(--c-amarillo); font-weight: 600; }
.body-text em     { color: var(--c-ambar); font-style: italic; }

/* ══ REVEAL ══════════════════════════════════════════ */
.reveal--up,
.reveal--left,
.reveal--right {
  opacity: 0;
  transition:
    opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
}
.reveal--up    { transform: translateY(50px); }
.reveal--left  { transform: translateX(-50px); }
.reveal--right { transform: translateX(50px); }
.is-visible {
  opacity: 1 !important;
  transform: translate(0, 0) !important;
}

/* ══ HERO ════════════════════════════════════════════ */
.hero {
  position: relative;
  height: 100svh;
  min-height: 580px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding-bottom: 6rem;
}
.hero__bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center 25%;
}
.hero__overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to right, rgba(10,8,5,0.82) 0%, rgba(10,8,5,0.1) 65%),
    linear-gradient(to top, var(--c-noche) 0%, rgba(10,8,5,0.15) 50%, transparent 100%);
}
.hero__content {
  position: relative;
  z-index: 2;
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 2rem;
  width: 100%;
  opacity: 0;
  transform: translateY(40px);
  transition:
    opacity 1s cubic-bezier(0.22, 1, 0.36, 1) 0.1s,
    transform 1s cubic-bezier(0.22, 1, 0.36, 1) 0.1s;
}
.hero__content.is-visible { opacity: 1; transform: translateY(0); }

.hero__title {
  font-family: var(--font-display);
  font-size: clamp(3.8rem, 10vw, 7.5rem);
  font-weight: 700;
  color: var(--c-crema);
  line-height: 0.94;
  margin-bottom: 1.75rem;
  letter-spacing: -0.02em;
}
.hero__title em { font-style: italic; color: var(--c-ambar); }
.hero__rule {
  width: 0; height: 1.5px;
  background: var(--c-ambar);
  margin-bottom: 1.25rem;
  transition: width 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.75s;
}
.hero__content.is-visible .hero__rule { width: 72px; }
.hero__tagline {
  font-family: var(--font-body);
  font-size: 1rem;
  color: rgba(255, 245, 220, 0.58);
  letter-spacing: 0.06em;
}
.hero__scroll-hint {
  position: absolute;
  bottom: 2.25rem; left: 50%;
  transform: translateX(-50%);
  opacity: 0;
  transition: opacity 1s 1.8s;
  z-index: 2;
}
.hero__scroll-hint.is-visible { opacity: 1; }
.hero__scroll-line {
  display: block;
  width: 1px; height: 56px;
  background: linear-gradient(to bottom, var(--c-ambar), transparent);
  animation: scrollBounce 2.4s ease-in-out infinite;
}
@keyframes scrollBounce {
  0%, 100% { opacity: 0.45; transform: scaleY(0.88); }
  50%       { opacity: 1;   transform: scaleY(1.12); }
}

/* ══════════════════════════════════════════════════════
   CITA — animación palabra a palabra
══════════════════════════════════════════════════════ */
.quote-section {
  padding: 7rem 0;
  border-bottom: 1px solid rgba(255,255,255,0.055);
}
.big-quote {
  max-width: 830px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  padding: 0 2rem;
}
/* Comilla decorativa — aparece con la sección */
.big-quote::before {
  content: '\201C';
  font-family: var(--font-display);
  font-size: 10rem;
  line-height: 0;
  color: var(--c-ambar);
  opacity: 0;
  position: absolute;
  top: 3rem; left: 0;
  pointer-events: none;
  transition: opacity 1.2s ease 0.2s;
}
.big-quote.quote-triggered::before { opacity: 0.11; }

/* Texto: cada palabra es un span inline-block */
.big-quote__text {
  font-family: var(--font-display);
  font-size: clamp(1.2rem, 2.4vw, 1.65rem);
  font-style: italic;
  color: var(--c-crema);
  line-height: 1.68;
  position: relative;
  z-index: 1;
}

.quote-word {
  display: inline-block;
  opacity: 0;
  transform: translateY(16px) scale(0.96);
  transition:
    opacity   0.55s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  /* transición delay calculada con --wi desde el script */
  transition-delay: calc(var(--wi, 0) * 55ms);
}
.quote-word.word-on {
  opacity: 1;
  transform: translateY(0) scale(1);
}

/* Línea divisoria */
.big-quote__rule {
  width: 0; height: 1.5px;
  background: var(--c-ambar);
  margin: 1.75rem auto 1.25rem;
  transition: width 1.1s cubic-bezier(0.22, 1, 0.36, 1);
}
.big-quote__rule.rule-on { width: 72px; }

/* Autor */
.big-quote__author {
  display: block;
  font-family: var(--font-body);
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--c-ambar);
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.big-quote__author.author-on { opacity: 1; transform: translateY(0); }

/* ══ HISTORIA ════════════════════════════════════════ */
.historia {
  padding: 7rem 0;
  border-bottom: 1px solid rgba(255,255,255,0.055);
}
.historia__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6rem;
  align-items: center;
}
.historia__foto-wrap { position: relative; }
.historia__foto-frame {
  position: relative;
  overflow: hidden;
  border-radius: 2px;
}
.historia__foto-frame::after {
  content: '';
  position: absolute;
  inset: 10px;
  border: 1px solid rgba(197,147,40,0.22);
  border-radius: 2px;
  pointer-events: none;
  z-index: 2;
  transition: inset 0.5s ease;
}
.historia__foto-wrap:hover .historia__foto-frame::after { inset: 6px; }
.historia__foto {
  width: 100%; height: 540px;
  object-fit: cover;
  object-position: center 15%;
  display: block;
  filter: sepia(8%) contrast(1.06);
  transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}
.historia__foto-wrap:hover .historia__foto { transform: scale(1.035); }
.historia__foto-caption {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  padding: 1.25rem 1.5rem;
  background: linear-gradient(to top, rgba(10,8,5,0.9), transparent);
  font-family: var(--font-body);
  font-size: 0.78rem;
  color: rgba(255,245,220,0.62);
  letter-spacing: 0.04em;
  z-index: 3;
}
.historia__año-badge {
  position: absolute;
  bottom: -1.75rem; right: -1.75rem;
  width: 116px; height: 116px;
  border-radius: 50%;
  background: var(--c-ambar);
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  z-index: 4;
  border: 4px solid var(--c-noche);
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}
.historia__foto-wrap:hover .historia__año-badge { transform: scale(1.06) rotate(-5deg); }
.historia__año-num {
  font-family: var(--font-display);
  font-size: 1.6rem; font-weight: 700;
  color: var(--c-noche); line-height: 1;
}
.historia__año-label {
  font-family: var(--font-body);
  font-size: 0.58rem; letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(10,8,5,0.6);
  margin-top: 3px;
}

/* ══ ¿POR QUÉ 2001? ══════════════════════════════════ */
.porque {
  background: var(--c-madera);
  padding: 7rem 0;
}
.porque__header { text-align: center; margin-bottom: 4rem; }
.porque__dialogos {
  display: flex; flex-direction: column; gap: 1.75rem;
  max-width: 660px; margin: 0 auto 3.5rem;
}
.porque__dialogo { display: flex; align-items: flex-start; gap: 1.25rem; }
.porque__dialogo--flip { flex-direction: row-reverse; }
.porque__avatar {
  width: 50px; height: 50px;
  border-radius: 50%; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-display); font-size: 1.1rem; font-weight: 700;
}
.porque__avatar--nancy { background: var(--c-ambar); color: var(--c-noche); }
.porque__avatar--rupe  { background: var(--c-naranja); color: var(--c-noche); }
.porque__bubble {
  background: rgba(0,0,0,0.22); border-radius: 2px;
  padding: 1.25rem 1.5rem; flex: 1;
}
.porque__bubble--nancy { border-left: 2px solid var(--c-ambar); }
.porque__bubble--rupe  { border-right: 2px solid var(--c-naranja); text-align: right; }
.porque__nombre {
  display: block;
  font-family: var(--font-body); font-size: 0.66rem;
  letter-spacing: 0.24em; text-transform: uppercase; font-weight: 600;
  color: var(--c-ambar); margin-bottom: 0.6rem;
}
.porque__bubble--rupe .porque__nombre { color: var(--c-naranja); }
.porque__bubble p {
  font-family: var(--font-display); font-style: italic;
  font-size: 1rem; line-height: 1.65; color: var(--c-crema); margin: 0;
}
.porque__conclusion {
  font-family: var(--font-body); font-size: 1rem; line-height: 1.8;
  color: rgba(255,245,220,0.72); text-align: center;
  max-width: 560px; margin: 0 auto;
}
.porque__conclusion strong { color: var(--c-amarillo); font-weight: 600; }

/* ══════════════════════════════════════════════════════
   TIMELINE — versión mejorada
══════════════════════════════════════════════════════ */
.timeline-section {
  padding: 7rem 0;
  border-bottom: 1px solid rgba(255,255,255,0.055);
}
.timeline-section__header { text-align: center; margin-bottom: 5rem; }

.timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

/* ── Spine ── */
.timeline__track {
  position: absolute;
  left: 50%; top: 0; bottom: 0;
  width: 1px;
  background: rgba(255,255,255,0.06);
  transform: translateX(-50%);
  overflow: hidden;
  pointer-events: none;
}
.timeline__track-fill {
  position: absolute;
  top: 0; left: 0; right: 0;
  background: linear-gradient(to bottom, var(--c-ambar), var(--c-naranja));
  transition: height 0.18s linear;
}

/* ── Item layout (3 col: card | dot-col | card) ── */
.timeline__item {
  display: grid;
  grid-template-columns: 1fr 60px 1fr;
  align-items: center;
  position: relative;
}

/* Columna central para el dot */
.timeline__dot-wrap {
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2;
}

/* ── Dot ── */
.timeline__dot {
  position: relative;
  width: 24px; height: 24px;
  display: flex; align-items: center; justify-content: center;
}
/* Halo de fondo grande (siempre presente, muy sutil) */
.timeline__dot-bg {
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  background: rgba(197,147,40,0);
  transition: background 0.5s ease;
}
.dot-active .timeline__dot-bg {
  background: rgba(197,147,40,0.06);
}

.timeline__dot-inner {
  position: absolute;
  inset: 5px;
  border-radius: 50%;
  background: var(--c-noche);
  border: 2px solid rgba(197,147,40,0.35);
  transition:
    background 0.45s ease,
    border-color 0.45s ease,
    transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
  z-index: 1;
}
/* Primer anillo expansivo */
.timeline__dot-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1.5px solid rgba(197,147,40,0.28);
  transform: scale(0.55);
  opacity: 0;
  transition:
    transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1),
    opacity   0.55s ease;
}
/* Segundo anillo (más grande y más lento) */
.timeline__dot-ring2 {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 1px solid rgba(197,147,40,0.14);
  transform: scale(0.4);
  opacity: 0;
  transition:
    transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.06s,
    opacity   0.7s ease 0.06s;
}

/* Estado ACTIVO del dot */
.dot-active .timeline__dot-inner {
  background: var(--c-ambar);
  border-color: var(--c-ambar);
  transform: scale(1.15);
}
.dot-active .timeline__dot-ring {
  transform: scale(1.8);
  opacity: 0;
  animation: dotRingPulse 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.dot-active .timeline__dot-ring2 {
  transform: scale(2.6);
  opacity: 0;
  animation: dotRingPulse 1.4s cubic-bezier(0.22, 1, 0.36, 1) 0.12s forwards;
}
@keyframes dotRingPulse {
  0%   { transform: scale(1);   opacity: 0.65; }
  100% { transform: scale(2.8); opacity: 0; }
}

/* Estado INACTIVO del dot (scroll hacia arriba) */
.timeline__item:not(.dot-active) .timeline__dot-inner {
  background: var(--c-noche);
  border-color: rgba(197,147,40,0.35);
  transform: scale(1);
}
.timeline__item:not(.dot-active) .timeline__dot-ring,
.timeline__item:not(.dot-active) .timeline__dot-ring2 {
  transform: scale(0.55);
  opacity: 0;
}

/* ── Card ── */
.timeline__card {
  display: flex;
}
/* Izquierda: card alineada a la derecha con margin-right */
.tl--left .timeline__card {
  justify-content: flex-end;
  padding-right: 1.5rem;
}
/* Derecha: card alineada a la izquierda con margin-left */
.tl--right .timeline__card {
  justify-content: flex-start;
  padding-left: 1.5rem;
}
.timeline__spacer { /* slot vacío del lado sin card */ }

.timeline__card-inner {
  background: rgba(255,255,255,0.032);
  border: 1px solid rgba(197,147,40,0.13);
  border-radius: 2px;
  padding: 1.6rem 1.85rem;
  max-width: 420px;
  width: 100%;
  position: relative;
  overflow: hidden;

  /* Animación de entrada/salida (bidireccional via clase card-active) */
  opacity: 0;
  transition:
    opacity   0.7s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.3s,
    background   0.3s;
}
/* Tarjeta izquierda entra desde la izquierda */
.tl--left .timeline__card-inner  { transform: translateX(-28px); }
/* Tarjeta derecha entra desde la derecha */
.tl--right .timeline__card-inner { transform: translateX(28px); }

.card-active .timeline__card-inner {
  opacity: 1 !important;
  transform: translateX(0) !important;
}

/* Hover de la card */
.timeline__card-inner:hover {
  border-color: rgba(197,147,40,0.48);
  background: rgba(197,147,40,0.042);
  transform: translateY(-4px) !important;
}

/* Glow decorativo en esquina superior */
.timeline__card-glow {
  position: absolute;
  top: -30px; right: -30px;
  width: 90px; height: 90px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(197,147,40,0.12) 0%, transparent 70%);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.4s;
}
.timeline__card-inner:hover .timeline__card-glow { opacity: 1; }

/* Línea inferior decorativa */
.timeline__card-line {
  position: absolute;
  bottom: 0; left: 0;
  height: 2px; width: 0;
  background: linear-gradient(to right, var(--c-ambar), var(--c-naranja));
  transition: width 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}
.timeline__card-inner:hover .timeline__card-line { width: 100%; }

.timeline__año {
  display: block;
  font-family: var(--font-display);
  font-size: 1.6rem; font-weight: 700;
  color: var(--c-ambar); line-height: 1;
  margin-bottom: 0.35rem;
}
.timeline__titulo {
  font-family: var(--font-display);
  font-size: 1.05rem; font-weight: 600;
  color: var(--c-crema);
  margin-bottom: 0.55rem;
}
.timeline__desc {
  font-family: var(--font-body);
  font-size: 0.87rem; line-height: 1.8;
  color: rgba(255,245,220,0.58);
}

/* ══ PILARES ═════════════════════════════════════════ */
.pilares {
  background: var(--c-madera);
  padding: 7rem 0;
}
.pilares__header { text-align: center; margin-bottom: 3.5rem; }
.pilares__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;
}
.pilar {
  padding: 2.25rem 1.75rem;
  border: 1px solid rgba(197,147,40,0.15);
  border-radius: 2px;
  transition: border-color 0.35s, background 0.35s, transform 0.35s cubic-bezier(0.22,1,0.36,1);
}
.pilar:hover {
  border-color: rgba(197,147,40,0.5);
  background: rgba(197,147,40,0.04);
  transform: translateY(-5px);
}
.pilar__ornament { font-size: 1.4rem; color: var(--c-ambar); margin-bottom: 1.25rem; line-height: 1; }
.pilar__titulo {
  font-family: var(--font-display); font-size: 1.05rem; font-weight: 600;
  color: var(--c-amarillo); margin-bottom: 0.75rem;
}
.pilar__desc {
  font-family: var(--font-body); font-size: 0.88rem; line-height: 1.75;
  color: rgba(255,245,220,0.62);
}

/* ══ CTA ═════════════════════════════════════════════ */
.cta {
  padding: 7rem 0 8rem;
  text-align: center;
  position: relative;
}
.cta::before {
  content: '';
  position: absolute;
  top: 0; left: 50%; transform: translateX(-50%);
  width: 1px; height: 64px;
  background: linear-gradient(to bottom, rgba(197,147,40,0.4), transparent);
}
.cta__title {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 5vw, 3.8rem); font-weight: 700;
  color: var(--c-crema); margin-bottom: 0.75rem;
}
.cta__address {
  font-family: var(--font-body); font-size: 0.88rem;
  color: rgba(255,245,220,0.42); letter-spacing: 0.06em; margin-bottom: 2.75rem;
}
.cta__btn {
  display: inline-block;
  font-family: var(--font-body); font-size: 0.7rem;
  letter-spacing: 0.24em; text-transform: uppercase;
  color: var(--c-noche); background: var(--c-ambar);
  padding: 0.9rem 2.75rem; border-radius: 1px; text-decoration: none;
  transition: background 0.25s, transform 0.3s cubic-bezier(0.22,1,0.36,1), letter-spacing 0.3s;
}
.cta__btn:hover { background: var(--c-amarillo); transform: translateY(-3px); letter-spacing: 0.3em; }

/* ══ TABLET ══════════════════════════════════════════ */
@media (max-width: 960px) {
  .historia__grid { grid-template-columns: 1fr; gap: 3.5rem; }
  .historia__foto { height: 420px; }
  .historia__año-badge { right: 1rem; bottom: -1.25rem; }
  .pilares__grid { grid-template-columns: repeat(2, 1fr); }
  .porque__dialogos { max-width: 100%; }
}

/* ══ MÓVIL ═══════════════════════════════════════════ */
@media (max-width: 640px) {
  .container { padding: 0 1.25rem; }
  .hero { padding-bottom: 3.5rem; }
  .hero__title { font-size: clamp(2.8rem, 13vw, 4rem); }

  /* Cita */
  .big-quote { padding: 0; }
  .big-quote::before { display: none; }

  /* Timeline: columna única pegada a la izquierda */
  .timeline { gap: 2rem; }
  .timeline__track,
  .timeline__track-fill { left: 18px; transform: none; }

  .timeline__item,
  .timeline__item.tl--left,
  .timeline__item.tl--right {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    padding-left: 46px;
  }
  .timeline__dot-wrap {
    position: absolute;
    left: 8px; top: 1.2rem;
  }
  .timeline__card,
  .tl--left .timeline__card,
  .tl--right .timeline__card {
    padding: 0;
    justify-content: flex-start;
  }
  .timeline__spacer { display: none; }
  .tl--left .timeline__card-inner,
  .tl--right .timeline__card-inner {
    max-width: 100%;
    transform: translateX(16px);
  }

  .pilares__grid { grid-template-columns: 1fr; }

  .porque__dialogo,
  .porque__dialogo--flip { flex-direction: column; gap: 0.75rem; }
  .porque__bubble--rupe { text-align: left; border-right: none; border-left: 2px solid var(--c-naranja); }

  .historia__foto { height: 300px; }
  .historia__año-badge { width: 90px; height: 90px; right: 0.5rem; bottom: -1rem; }
  .historia__año-num { font-size: 1.25rem; }
}
</style>