<script setup lang="ts">
import { ref, computed } from 'vue'
import { MENU, CATEGORIAS } from '~/data/menu'
import type { CategoriaMenu } from '~/data/menu'

const categoriaActiva = ref<CategoriaMenu>('cafés')
const itemsFiltrados = computed(() => MENU.filter(m => m.cat === categoriaActiva.value))
</script>

<template>
  <section id="menu" class="menu-section">
    <div class="menu-inner">

      <div
        v-motion
        :initial="{ opacity: 0, y: 40 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 600 } }"
        class="section-header"
      >
        <p class="eyebrow">Nuestra propuesta</p>
        <h2 class="section-title">La <em>Carta</em></h2>
      </div>

      <!-- Tabs -->
      <div class="tabs">
        <button
          v-for="cat in CATEGORIAS"
          :key="cat"
          class="tab"
          :class="{ 'tab--active': categoriaActiva === cat }"
          @click="categoriaActiva = cat"
        >{{ cat }}</button>
      </div>

      <!-- Grid con transición -->
      <Transition name="fade-up" mode="out-in">
        <div :key="categoriaActiva" class="menu-grid">
          <MenuItemCard
            v-for="item in itemsFiltrados"
            :key="item.id"
            :item="item"
          />
        </div>
      </Transition>

      <!-- Descargas PDF -->
      <div class="menu-footer">
        <a
          href="https://cafebar2001.cl/wp-content/uploads/2026/03/2026_carta_PRECIOS-NUEVOS_16.02-3_compressed.pdf"
          target="_blank"
          class="pdf-link"
        >Descargar carta completa ↓</a>
        <a
          href="https://cafebar2001.cl/wp-content/uploads/2026/03/2026_INGLES_PRECIOS-NUEVOS_16.02-3_compressed.pdf"
          target="_blank"
          class="pdf-link"
        >Download menu (English) ↓</a>
      </div>

    </div>
  </section>
</template>

<style scoped>
.menu-section { padding: 6rem 2rem; }
.menu-inner { max-width: 1000px; margin: 0 auto; }
.section-header { text-align: center; margin-bottom: 3.5rem; }
.tabs {
  display: flex;
  justify-content: center;
  margin-bottom: 3rem;
  border-bottom: 0.5px solid rgba(240,192,0,0.15);
}
.tab {
  padding: 0.75rem 1.5rem;
  background: none;
  border: none;
  color: rgba(245,234,208,0.35);
  font-family: var(--font-body);
  font-size: 0.78rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  border-bottom: 1.5px solid transparent;
  margin-bottom: -0.5px;
  transition: all 0.2s ease;
}
.tab--active { color: var(--c-amarillo); border-bottom-color: var(--c-amarillo); }
.tab:not(.tab--active):hover { color: rgba(245,234,208,0.7); }
.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1px;
  background: rgba(240,192,0,0.08);
}
.menu-footer {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 3rem;
}
.pdf-link {
  display: inline-block;
  padding: 0.75rem 2rem;
  border: 0.5px solid rgba(240,192,0,0.35);
  color: var(--c-amarillo);
  text-decoration: none;
  font-size: 0.78rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  transition: all 0.2s;
}
.pdf-link:hover {
  border-color: var(--c-amarillo);
  background: rgba(240,192,0,0.05);
  transform: translateY(-1px);
}

/* Transición entre categorías */
.fade-up-enter-active,
.fade-up-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.fade-up-enter-from { opacity: 0; transform: translateY(12px); }
.fade-up-leave-to   { opacity: 0; transform: translateY(-8px); }
</style>
