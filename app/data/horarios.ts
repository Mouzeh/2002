export interface Horario {
  dia: string
  hora: string
}

export const HORARIOS: Horario[] = [
  { dia: 'Lunes — Jueves',   hora: '08:00 — 23:00' },
  { dia: 'Viernes — Sábado', hora: '08:00 — 01:00' },
  { dia: 'Domingo',          hora: '09:00 — 21:00' },
]

export const NOTA_HORARIO = 'Horarios sujetos a cambio en festividades'
