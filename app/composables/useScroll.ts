import { useWindowScroll } from '@vueuse/core'
import { computed } from 'vue'

export function useScroll() {
  const { y: scrollY } = useWindowScroll()

  const navOpacity  = computed(() => Math.min(scrollY.value / 200, 1))
  const heroParallax = computed(() => scrollY.value * 0.4)

  return { scrollY, navOpacity, heroParallax }
}
