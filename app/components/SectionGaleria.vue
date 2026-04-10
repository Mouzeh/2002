<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const PROFILE = 'https://www.instagram.com/cafe2001villarrica/'

const posts = [
  { id: 1, img: '/instagram/c1.png', url: PROFILE },
  { id: 2, img: '/instagram/c2.png', url: PROFILE },
  { id: 3, img: '/instagram/c3.png', url: PROFILE },
  { id: 4, img: '/instagram/c4.png', url: PROFILE },
  { id: 5, img: '/instagram/c5.png', url: PROFILE },
  { id: 6, img: '/instagram/c6.png', url: PROFILE },

]

const track = ref<HTMLElement | null>(null)

let isDragging = false
let isHovering = false
let clicked = false
let startX = 0
let currentX = 0
let lastX = 0
let lastTime = 0
let offset = 0
let velocity = 0
let rafId = 0
let autoRafId = 0

const AUTO_SPEED = 0.5

function getHalfWidth(): number {
  if (!track.value) return 0
  return track.value.scrollWidth / 2
}

function applyTransform(x: number) {
  if (track.value) track.value.style.transform = `translateX(${x}px)`
}

function autoScroll() {
  if (!isDragging && !isHovering) {
    offset -= AUTO_SPEED
    const half = getHalfWidth()
    if (half > 0 && offset <= -half) {
      offset += half
    }
    applyTransform(offset)
  }
  autoRafId = requestAnimationFrame(autoScroll)
}

function momentum() {
  velocity *= 0.94
  offset += velocity
  const half = getHalfWidth()
  if (offset > 0) {
    offset *= 0.8
    velocity *= 0.7
  }
  if (offset < -half - 60) {
    offset = offset * 0.8 + (-half - 60) * 0.2
    velocity *= 0.7
  }
  applyTransform(offset)
  if (Math.abs(velocity) > 0.3) rafId = requestAnimationFrame(momentum)
}

function onMouseEnter() {
  isHovering = true
}

function onMouseLeave() {
  isHovering = false
}

function onMouseDown(e: MouseEvent) {
  cancelAnimationFrame(rafId)
  isDragging = true
  clicked = true
  startX = currentX = lastX = e.clientX
  lastTime = Date.now()
  velocity = 0
}

function onMouseMove(e: MouseEvent) {
  if (!isDragging) return
  const dx = e.clientX - currentX
  if (Math.abs(e.clientX - startX) > 4) clicked = false
  currentX = e.clientX
  const now = Date.now()
  const dt = (now - lastTime) || 1
  velocity = (e.clientX - lastX) / dt * 16
  lastX = e.clientX
  lastTime = now
  offset += dx
  applyTransform(offset)
}

function onMouseUp() {
  if (!isDragging) return
  isDragging = false
  if (!clicked) rafId = requestAnimationFrame(momentum)
}

function onTouchStart(e: TouchEvent) {
  cancelAnimationFrame(rafId)
  isHovering = true
  clicked = true
  startX = currentX = lastX = e.touches[0].clientX
  lastTime = Date.now()
  velocity = 0
}

function onTouchMove(e: TouchEvent) {
  const dx = e.touches[0].clientX - currentX
  if (Math.abs(e.touches[0].clientX - startX) > 4) clicked = false
  currentX = e.touches[0].clientX
  const now = Date.now()
  const dt = (now - lastTime) || 1
  velocity = (e.touches[0].clientX - lastX) / dt * 16
  lastX = e.touches[0].clientX
  lastTime = now
  offset += dx
  applyTransform(offset)
}

function onTouchEnd() {
  isHovering = false
  rafId = requestAnimationFrame(momentum)
}

onMounted(() => {
  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('mouseup', onMouseUp)
  autoRafId = requestAnimationFrame(autoScroll)
})

onUnmounted(() => {
  cancelAnimationFrame(rafId)
  cancelAnimationFrame(autoRafId)
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('mouseup', onMouseUp)
})
</script>

<template>
  <section id="instagram" class="ig-section">
    <div
      v-motion
      :initial="{ opacity: 0, y: 30 }"
      :visible="{ opacity: 1, y: 0, transition: { duration: 600 } }"
      class="ig-header"
    >
      <img 
        src="/fotos/logo/2001logo.png" 
        alt="Café 2001" 
        class="ig-logo"
      />
      <a :href="PROFILE" target="_blank" rel="noopener noreferrer" class="ig-handle">
        @cafe2001villarrica
      </a>
      <p class="ig-follow">Síguenos en Instagram</p>
    </div>

    <div
      class="ig-viewport"
      @mouseenter="onMouseEnter"
      @mouseleave="onMouseLeave"
    >
      <div
        ref="track"
        class="ig-track"
        :class="{ dragging: isDragging }"
        @mousedown.prevent="onMouseDown"
        @touchstart.passive="onTouchStart"
        @touchmove.passive="onTouchMove"
        @touchend="onTouchEnd"
      >
        <template v-for="pass in 2" :key="pass">
          <a
            v-for="post in posts"
            :key="`${pass}-${post.id}`"
            :href="post.url"
            target="_blank"
            rel="noopener noreferrer"
            class="ig-slide"
            draggable="false"
            @click="(e) => { if (!clicked) e.preventDefault() }"
          >
            <img :src="post.img" alt="" draggable="false" loading="lazy" />
          </a>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ig-section {
  padding: 5rem 0 4rem;
  overflow: hidden;
}

.ig-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 2.5rem;
  padding: 0 2rem;
}

.ig-logo {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: contain;
  margin-bottom: 0.5rem;
  transition: transform 0.3s ease;
}

.ig-logo:hover {
  transform: scale(1.05);
}

.ig-handle {
  font-family: var(--font-display, Georgia, serif);
  font-size: 1.5rem;
  font-weight: 400;
  color: var(--c-crema, #F5EAD0);
  text-decoration: none;
  letter-spacing: -0.01em;
  transition: color 0.2s ease;
}

.ig-handle:hover {
  color: var(--c-amarillo, #f0c000);
}

.ig-follow {
  font-family: var(--font-body);
  font-size: 0.7rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--c-amarillo, #f0c000);
  opacity: 0.7;
  margin-top: 0.25rem;
}

.ig-viewport {
  overflow: hidden;
  width: 100%;
}

.ig-track {
  display: flex;
  gap: 3px;
  width: max-content;
  will-change: transform;
  cursor: grab;
  user-select: none;
}
.ig-track.dragging { cursor: grabbing; }

.ig-slide {
  flex: 0 0 auto;
  width: clamp(220px, 30vw, 400px);
  aspect-ratio: 4 / 5;
  overflow: hidden;
  display: block;
}

.ig-slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: brightness(0.88) saturate(0.85);
  transition: filter 0.4s ease, transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
}
.ig-slide:hover img {
  filter: brightness(1) saturate(1);
  transform: scale(1.04);
}

@media (max-width: 640px) {
  .ig-slide { width: 78vw; }
  
  .ig-logo {
    width: 60px;
    height: 60px;
  }
  
  .ig-handle {
    font-size: 1.2rem;
  }
  
  .ig-follow {
    font-size: 0.6rem;
    letter-spacing: 0.2em;
  }
}
</style>