<script setup lang="ts">
// Asegúrate de tener este composable o crea uno similar
const { navOpacity } = useScroll()
const menuOpen = ref(false)

// CAMBIO 1: Convertir links en objetos con ruta
const links = [
  { name: 'Menú', path: '/menu' },
  { name: 'Galería', path: '/galeria' },
  { name: 'Nosotros', path: '/nosotros' },
  { name: 'Contacto', path: '/contacto' }
]

const toggleMenu = () => menuOpen.value = !menuOpen.value
const closeMenu = () => menuOpen.value = false
</script>

<template>
  <nav
    v-motion
    :initial="{ y: -80, opacity: 0 }"
    :enter="{ y: 0, opacity: 1, transition: { duration: 600, delay: 200 } }"
    :style="{
      background: `rgba(26,18,0,${Math.max(navOpacity * 0.97, menuOpen ? 0.97 : 0)})`,
      backdropFilter: navOpacity > 0.1 || menuOpen ? 'blur(12px)' : 'none',
      borderBottom: navOpacity > 0.5 ? '0.5px solid rgba(240,192,0,0.15)' : 'none',
    }"
    class="navbar"
  >
    <NuxtLink to="/" class="logo-wrapper">
      <img 
        src="/fotos/logo/2001logo.png" 
        alt="Café 2001" 
        class="logo-image"
      />
    </NuxtLink>

    <!-- Desktop - CAMBIO 2: Usar link.path -->
    <div class="desktop-nav">
      <NuxtLink 
        v-for="link in links" 
        :key="link.name" 
        :to="link.path"
        class="nav-link"
      >
        {{ link.name }}
      </NuxtLink>
    </div>

    <div class="navbar-right">
      <!-- CAMBIO 3: Reservar a página independiente -->
      <NuxtLink to="/reservas" class="nav-cta">Reservar</NuxtLink>

      <!-- Hamburguesa -->
      <button class="hamburger" :class="{ 'is-open': menuOpen }" @click="toggleMenu" aria-label="Menú">
        <span/><span/><span/>
      </button>
    </div>
  </nav>

  <!-- Menú móvil - CAMBIO 4: Actualizar enlaces móviles -->
  <Teleport to="body">
    <Transition name="mobile-menu">
      <div v-if="menuOpen" class="mobile-overlay" @click="closeMenu">
        <div class="mobile-menu" @click.stop>
          <NuxtLink 
            v-for="link in links"
            :key="link.name"
            :to="link.path"
            class="mobile-link"
            @click="closeMenu"
          >
            {{ link.name }}
          </NuxtLink>
          <NuxtLink to="/reservas" class="mobile-cta" @click="closeMenu">Reservar</NuxtLink>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* Tu CSS permanece igual */
.navbar {
  position: fixed;
  top: 0; 
  left: 0; 
  right: 0;
  z-index: 100;
  padding: 1rem 2.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: background 0.3s ease, border-bottom 0.3s ease;
}

.logo-wrapper {
  flex-shrink: 0;
  text-decoration: none;
  display: block;
}

.logo-image {
  display: block;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  object-fit: contain;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.logo-image:hover { 
  transform: rotate(15deg) scale(1.05); 
}

.desktop-nav {
  display: flex;
  gap: 2.5rem;
  font-size: 0.8rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.nav-link {
  color: var(--c-crema);
  text-decoration: none;
  opacity: 0.6;
  transition: opacity 0.2s, color 0.2s;
  position: relative;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -2px; 
  left: 0;
  width: 0; 
  height: 1px;
  background: var(--c-amarillo);
  transition: width 0.3s ease;
}

.nav-link:hover { 
  opacity: 1; 
  color: var(--c-amarillo); 
}

.nav-link:hover::after { 
  width: 100%; 
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.nav-cta {
  padding: 0.5rem 1.25rem;
  background: var(--c-amarillo);
  color: var(--c-noche);
  text-decoration: none;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  transition: background 0.2s ease, transform 0.2s ease;
}

.nav-cta:hover { 
  background: var(--c-crema); 
  transform: translateY(-1px); 
}

/* ── Hamburguesa ── */
.hamburger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 32px;
  height: 32px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.hamburger span {
  display: block;
  height: 1.5px;
  background: var(--c-crema);
  border-radius: 2px;
  transition: all 0.3s ease;
  transform-origin: center;
}

.hamburger.is-open span:nth-child(1) { 
  transform: translateY(6.5px) rotate(45deg); 
}

.hamburger.is-open span:nth-child(2) { 
  opacity: 0; 
  transform: scaleX(0); 
}

.hamburger.is-open span:nth-child(3) { 
  transform: translateY(-6.5px) rotate(-45deg); 
}

/* ── Menú móvil ── */
.mobile-overlay {
  position: fixed;
  inset: 0;
  z-index: 99;
  background: rgba(0,0,0,0.5);
  backdrop-filter: blur(4px);
}

.mobile-menu {
  position: absolute;
  top: 0; 
  left: 0; 
  right: 0;
  background: rgba(20,13,0,0.98);
  padding: 6rem 2.5rem 3rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  border-bottom: 1px solid rgba(240,192,0,0.15);
}

.mobile-link {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 400;
  color: var(--c-crema);
  text-decoration: none;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(245,234,208,0.08);
  transition: color 0.2s ease, padding-left 0.2s ease;
  opacity: 0.85;
}

.mobile-link:hover {
  color: var(--c-amarillo);
  padding-left: 0.5rem;
  opacity: 1;
}

.mobile-cta {
  margin-top: 1.5rem;
  display: inline-block;
  align-self: flex-start;
  padding: 0.75rem 2rem;
  background: var(--c-amarillo);
  color: var(--c-noche);
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  transition: background 0.2s ease;
}

.mobile-cta:hover { 
  background: var(--c-crema); 
}

/* ── Transición ── */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.3s ease;
}

.mobile-menu-enter-active .mobile-menu,
.mobile-menu-leave-active .mobile-menu {
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.mobile-menu-enter-from { 
  opacity: 0; 
}

.mobile-menu-enter-from .mobile-menu { 
  transform: translateY(-20px); 
}

.mobile-menu-leave-to { 
  opacity: 0; 
}

.mobile-menu-leave-to .mobile-menu { 
  transform: translateY(-20px); 
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .desktop-nav { 
    display: none; 
  }
  
  .hamburger { 
    display: flex; 
  }
  
  .nav-cta { 
    display: none; 
  }
  
  .navbar { 
    padding: 1rem 1.5rem; 
  }
  
  .logo-image {
    width: 108px;
    height: 108px;
  }
}

@media (max-width: 480px) {
  .logo-image {
    width: 34px;
    height: 34px;
  }
}
</style>