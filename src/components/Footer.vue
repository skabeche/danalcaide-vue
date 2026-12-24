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
  import { animateBranch } from './roots/rootGrowth'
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
      const growth = gsap.timeline({
        scrollTrigger: {
          trigger: footer.value,
          start: 'top 75%',
          end: 'top top',
          scrub: 1.5,
          // markers: true,
        },
        defaults: { ease: 'none' },
      })

      for (const mask of roots.value.querySelectorAll('.root mask')) {
        const delay = Number(mask.dataset.delay)
        for (const path of mask.querySelectorAll('path')) {
          animateBranch(growth, path, delay)
        }
      }
    });
  });
</script>
