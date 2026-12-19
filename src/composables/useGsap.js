import { onBeforeUnmount, onMounted } from 'vue'
import { gsap } from 'gsap'

// Record timelines, ScrollTriggers, SplitText and matchMedia for this component.
export function useGsap(setup, { waitForFonts = false } = {}) {
  const context = gsap.context(() => {})

  onMounted(async () => {
    if (waitForFonts) await document.fonts.ready
    if (!context.isReverted) context.add(setup)
  })

  onBeforeUnmount(() => context.revert())
}
