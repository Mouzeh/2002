export const paleta = {
  noche:    '#1a1200',
  madera:   '#2e1e00',
  amarillo: '#f0c000',
  ambar:    '#e07820',
  naranja:  '#c4380a',
  crema:    '#f5ead0',
} as const

export type ColorKey = keyof typeof paleta
