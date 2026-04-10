<template>
  <section id="reservas" class="reservas-section">

    <div
      v-motion
      :initial="{ opacity: 0, y: 40 }"
      :visible="{ opacity: 1, y: 0, transition: { duration: 600 } }"
    >
      <p class="eyebrow">Próximamente</p>
      <h2 class="section-title">Sistema de <em>Reservas</em></h2>
      <p class="reservas-sub">
        Estamos preparando nuestro sistema de reservas en línea.
        Mientras tanto, comunícate directamente con nosotros.
      </p>

      <div class="reservas-ctas">
        <a href="tel:+56452411234" class="btn btn--primary">Llamar al café</a>
        <a href="https://wa.me/56945678901" class="btn btn--outline">WhatsApp</a>
      </div>
    </div>

  </section>
</template>

<style scoped>
.reservas-section { padding: 6rem 2rem; text-align: center; }
.reservas-sub {
  color: rgba(245,234,208,0.45);
  max-width: 450px;
  margin: 0 auto 2.5rem;
  line-height: 1.8;
  font-size: 0.9rem;
}
.reservas-ctas { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
.btn {
  padding: 0.875rem 2rem;
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: all 0.25s ease;
}
.btn--primary { background: var(--c-amarillo); color: var(--c-noche); }
.btn--primary:hover { background: var(--c-crema); transform: translateY(-2px); }
.btn--outline { border: 0.5px solid rgba(240,192,0,0.35); color: var(--c-amarillo); }
.btn--outline:hover { background: rgba(240,192,0,0.06); border-color: var(--c-amarillo); transform: translateY(-2px); }
</style>
