<template>
  <footer ref="footerRef" class="relative h-dvh prose-lg leading-normal bg-gray-50">

    <div ref="rootsRef" class="hidden lg:block absolute z-20 top-9 right-0 bottom-0 w-1/2">
      <Roots />
    </div>

    <div class="absolute z-10 top-0 w-full rotate-180">
      <Grass />
    </div>

    <div ref="footerContentRef" class="footer-content container">
      <div class="relative lg:w-1/2 py-20 lg:py-40">
        <p>{{ $t('footer.social') }} <a href="mailto:info@danalcaide.com" :aria-label="$t('aria.email')">info@danalcaide.com</a> · <a href="https://github.com/skabeche" :aria-label="$t('aria.github')">GitHub</a> · <a href="https://www.linkedin.com/in/danalc" :aria-label="$t('aria.linkedin')">LinkedIn</a></p>
        <p>{{ $t('footer.text') }} <a :href="$t('footer.linkText')" target="_blank" :aria-label="$t('aria.wikipedia')">Wikipedia</a>.</p>
        <p>
          &copy;{{ currentYear }} Dan Alcaide ·
          <a href="https://github.com/skabeche/danalcaide-vue">{{ $t('footer.code') }}</a> ·
          <Dialog :linkText="$t('privacy.linkText')" :title="$t('privacy.title')">
            <p>{{ $t('privacy.p1') }}</p>
            <p>{{ $t('privacy.p2') }}</p>
            <p>{{ $t('privacy.p3') }}</p>
            <p>{{ $t('privacy.p4') }}</p>
          </Dialog> ·
          {{ $t('footer.ingredients') }}
          <span class="inline-flex gap-x-2 [&_svg]:inline-block">
            <a href="https://youtu.be/pDIDo4kJIsU" target="_blank" :aria-label="$t('aria.music')">
              <Music :size="20" :stroke-width="1.75" />
            </a>
            <a href="https://www.amazon.co.uk/Morning-Vietnam-Fresh-Promptly-Delivered/dp/B00TO0PCNM" target="_blank" :aria-label="$t('aria.coffee')">
              <Coffee :size="20" :stroke-width="1.75" />
            </a>
            <a href="https://www.imdb.com/title/tt0082198" target="_blank" :aria-label="$t('aria.movies')">
              <Popcorn :size="20" :stroke-width="1.75" />
            </a>
          </span>
        </p>
        <p class="hidden motion-reduce:block text-sm">{{ $t('footer.reducedMotion') }}</p>
      </div>
    </div>

    <!-- <div class="lines container flex flex-wrap justify-around gap-x-4 h-[60px] lg:h-[200px]">
      <div v-for="n in 75" class="w-[1px] inline-flex h-full bg-black opacity-30 hover:opacity-100 transition-all"></div>
    </div> -->

  </footer>
</template>

<script setup>
  import { useTemplateRef } from "vue";
  import { useGsap } from '@/composables/useGsap'
  import { Music, Coffee, Popcorn } from 'lucide-vue-next';
  import Roots from "./roots/Roots.vue";
  import Grass from "@/components/Grass.vue";
  import Dialog from "@/components/Dialog.vue";
  import { gsap } from "gsap"
  import { ScrollTrigger } from "gsap/ScrollTrigger"

  gsap.registerPlugin(ScrollTrigger);

  const currentYear = new Date().getFullYear();
  const roots = useTemplateRef('rootsRef');
  const footer = useTemplateRef('footerRef');
  const footerContent = useTemplateRef('footerContentRef');

  useGsap(() => {
    gsap.fromTo(footerContent.value, {
      yPercent: -100,
    }, {
      yPercent: 80,
      ease: "none",
      scrollTrigger: {
        trigger: footer.value,
        start: "top 130%",
        scrub: true,
      },
    });

    gsap.matchMedia().add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const scroll = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: footer.value,
          start: 'top 75%',
          end: 'top top',
          scrub: 1.5,
          // markers: true,
        },
      })

      const cleanups = []
      for (const mask of roots.value.querySelectorAll('.root mask')) {
        const delay = Number(mask.dataset.delay)
        const growth = gsap.timeline({ paused: true })
        const state = {
          time: 0,
          fraction: 1 // Growth multiplier
        }
        const render = () => growth.time(state.time * state.fraction)
        const shape = mask.ownerSVGElement.querySelector('.root-shape')
        let recoil

        function contract() {
          recoil?.kill()

          recoil = gsap
            .timeline({
              onUpdate: render
            })
            .to(state, {
              fraction: 0,
              duration: 0.5,
              ease: 'power2.out'
            })
            .to(state, {
              fraction: 1,
              duration: 3.6,
              ease: 'sine.inOut'
            })
        }

        for (const path of mask.querySelectorAll('path')) {
          const length = path.getTotalLength()
          const radius = Number(path.getAttribute('stroke-width')) / 2
          const padding = radius + 1
          const start = Number(path.dataset.start)
          const pace = Number(path.dataset.pace)
          // Clear the dash padding before the scheduled junction.
          const lead = Math.min(start, padding * pace)
          const tip = path.nextElementSibling

          growth.fromTo(path, {
            strokeDasharray: `${length} ${length + 2 * padding}`,
            strokeDashoffset: length + padding,
          }, {
            strokeDashoffset: 0,
            duration: length * pace + lead,
            ease: 'none',
            onUpdate() {
              const distance = (length + padding) * this.progress() - padding
              const reach = Math.min(radius * 4.5, distance, length - distance)

              if (radius <= 5 || reach <= radius) {
                tip.removeAttribute('points')
                return
              }
              // Follow the bend so the taper cannot cut straight across the fork.
              const left = []
              const right = []
              let base = path.getPointAtLength(distance)

              for (let i = 0; i < 4; i++) {
                const next = path.getPointAtLength(distance + reach * (i + 1) / 4)
                const angle = Math.atan2(next.y - base.y, next.x - base.x)
                const width = radius * (1 - i / 4)
                const x = width * Math.sin(angle)
                const y = width * Math.cos(angle)
                left.push([base.x - x, base.y + y])
                right.unshift([base.x + x, base.y - y])
                base = next
              }

              tip.setAttribute('points', [...left, [base.x, base.y], ...right].join(' '))
            },
          }, start - lead)
        }

        const duration = growth.duration()

        scroll.to(state, {
          time: duration,
          duration,
          ease: 'none',
          onUpdate: render
        }, delay)

        shape.addEventListener('click', contract)
        cleanups.push(() => {
          shape.removeEventListener('click', contract)
          recoil?.kill()
        })
      }

      return () => cleanups.forEach(cleanup => cleanup())
    });
  });
</script>
