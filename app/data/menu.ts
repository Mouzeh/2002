export type CategoriaMenu = 'cafés' | 'comidas' | 'cócteles' | 'postres'

export interface ItemMenu {
  id: number
  cat: CategoriaMenu
  nombre: string
  desc: string
  precio: number
}

export const MENU: ItemMenu[] = [
  { id: 1, cat: 'cafés',    nombre: 'Espresso Doble',      desc: 'Doble shot de origen único, cuerpo intenso',       precio: 2800 },
  { id: 2, cat: 'cafés',    nombre: 'Cortado Especial',    desc: 'Espresso con leche vaporizada artesanal',          precio: 3200 },
  { id: 3, cat: 'cafés',    nombre: 'Café Filtrado',       desc: 'Preparación V60, notas frutales y florales',       precio: 3500 },
  { id: 4, cat: 'comidas',  nombre: 'Tostada 2001',        desc: 'Pan artesanal, palta, tomate y huevo pochado',     precio: 5800 },
  { id: 5, cat: 'comidas',  nombre: 'Sandwich de Mechada', desc: 'Mechada casera, mayo de ajo y tomate',            precio: 6200 },
  { id: 6, cat: 'cócteles', nombre: 'Aperol Spritz',       desc: 'Aperol, prosecco, soda y naranja',                precio: 7500 },
  { id: 7, cat: 'cócteles', nombre: 'Pisco Sour 2001',     desc: 'Nuestra receta de la casa desde 1978',            precio: 6800 },
  { id: 8, cat: 'postres',  nombre: 'Kuchen de Moras',     desc: 'Receta familiar de la zona, servido tibio',       precio: 4200 },
]

export const CATEGORIAS: CategoriaMenu[] = ['cafés', 'comidas', 'cócteles', 'postres']
