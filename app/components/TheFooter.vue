<template>
  <footer class="footer">
    <div class="footer-grid">

      <div class="footer-brand">
        <div class="footer-logo">
          <div class="logo-ring">
            <div class="logo-inner">2001</div>
          </div>
          <span class="logo-nombre">Café 2001</span>
        </div>
        <p class="footer-desc">
          Tradición familiar desde 1978.<br/>
          Villarrica, Región de La Araucanía, Chile.
        </p>
      </div>

      <div>
        <h4 class="footer-heading">Navegar</h4>
        <nav class="footer-nav">
          <a v-for="link in ['Menú','Galería','Nosotros','Reservas']" :key="link"
            :href="`#${link.toLowerCase()}`" class="footer-link">
            {{ link }}
          </a>
        </nav>
      </div>

      <div>
        <h4 class="footer-heading">Contacto</h4>
        <p class="footer-contact">
          Villarrica, Chile<br/>
          cafebar2001.cl<br/>
          Instagram: @cafe2001villarrica
        </p>
      </div>

    </div>

    <div class="footer-bottom">
      <p>© 2026 Café 2001. Todos los derechos reservados.</p>
      <p>Diseño pendiente de aprobación gerencia</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 3rem 2rem;
  border-top: 0.5px solid rgba(240,192,0,0.15);
  background: #0d0900;
}
.footer-grid {
  max-width: 900px; margin: 0 auto;
  display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 3rem;
}
.footer-logo { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem; }
.logo-ring {
  display: inline-block; padding: 2px; border-radius: 50%;
  background: conic-gradient(#c4380a 0deg, #f0c000 120deg, #e07820 200deg, #c4380a 360deg);
}
.logo-inner {
  background: #0d0900; border-radius: 50%;
  padding: 4px 8px; font-size: 0.85rem; font-weight: 800;
  color: #f0c000; letter-spacing: 0.04em;
  display: flex; align-items: center; justify-content: center;
}
.logo-nombre { font-family: var(--font-display); font-size: 1.1rem; color: var(--c-amarillo); font-weight: 700; }
.footer-desc { font-size: 0.82rem; color: rgba(245,234,208,0.35); line-height: 1.8; font-weight: 300; }
.footer-heading { font-size: 0.7rem; letter-spacing: 0.2em; color: var(--c-ambar); text-transform: uppercase; margin-bottom: 1.25rem; font-weight: 400; }
.footer-nav { display: flex; flex-direction: column; gap: 0.5rem; }
.footer-link { font-size: 0.82rem; color: rgba(245,234,208,0.35); text-decoration: none; transition: color 0.2s; }
.footer-link:hover { color: var(--c-amarillo); }
.footer-contact { font-size: 0.82rem; color: rgba(245,234,208,0.35); line-height: 1.9; font-weight: 300; }
.footer-bottom {
  max-width: 900px; margin: 2rem auto 0;
  padding-top: 1.5rem;
  border-top: 0.5px solid rgba(240,192,0,0.08);
  display: flex; justify-content: space-between; align-items: center;
}
.footer-bottom p { font-size: 0.7rem; color: rgba(245,234,208,0.2); }
@media (max-width: 640px) {
  .footer-grid { grid-template-columns: 1fr; gap: 2rem; }
  .footer-bottom { flex-direction: column; gap: 0.5rem; text-align: center; }
}
</style>
