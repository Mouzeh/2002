<script setup lang="ts">
import type { ItemMenu } from '~/data/menu'
defineProps<{ item: ItemMenu }>()
</script>

<template>
  <div class="menu-item">
    <div class="menu-item-header">
      <h3 class="menu-item-nombre">{{ item.nombre }}</h3>
      <span class="menu-item-precio">${{ item.precio.toLocaleString('es-CL') }}</span>
    </div>
    <p class="menu-item-desc">{{ item.desc }}</p>
    <div class="menu-item-line"/>
  </div>
</template>

<style scoped>
.menu-item {
  padding: 2rem;
  background: var(--c-noche);
  position: relative;
  overflow: hidden;
  cursor: default;
  transition: background 0.3s ease;
}
.menu-item::before {
  content: '';
  position: absolute;
  left: 0; top: 0;
  width: 2px; height: 0;
  background: var(--c-amarillo);
  transition: height 0.3s ease;
}
.menu-item:hover { background: #2e1e00; }
.menu-item:hover::before { height: 100%; }
.menu-item-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.5rem;
}
.menu-item-nombre {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--c-crema);
  max-width: 200px;
}
.menu-item-precio {
  font-size: 0.9rem;
  color: var(--c-amarillo);
  font-weight: 700;
  white-space: nowrap;
  margin-left: 1rem;
}
.menu-item-desc {
  font-size: 0.82rem;
  color: rgba(245,234,208,0.45);
  line-height: 1.6;
  font-weight: 300;
}
.menu-item-line {
  position: absolute;
  bottom: 0; left: 2rem; right: 2rem;
  height: 0.5px;
  background: rgba(240,192,0,0.08);
}
</style>
