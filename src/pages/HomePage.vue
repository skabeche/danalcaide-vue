<template>
  <div class="home">
    <section ref="aboutRef" class="about relative h-full flex flex-col">
      <div class="hidden lg:block absolute -z-10 bottom-0 left-0 w-full">
        <Clouds />
      </div>

      <div class="container prose-lg md:prose-xl prose-h1:text-[clamp(3.6rem,8vw,5.6rem)] prose-h1:mb-0 prose-li:m-0 prose-li:p-0 prose-ul:pl-0 leading-relaxed mt-12 mb-[26rem] sm:mb-[22rem] lg:mb-[23rem] xl:mb-[21rem] 3xl:mb-[21rem] text-balance">
        <h1 ref="titleRef" class="font-alternateGothic2 uppercase text-pretty" v-html="$t('yo.title')"></h1>
        <div class="lg:w-[60%]">
          <p>{{ $t('yo.text1') }}</p>
          <p>{{ $t('yo.text2') }}</p>
          <p>{{ $t('yo.text3') }}</p>
          <i18n-t keypath="yo.text4" tag="p" scope="global">
            <a href="https://www.awwwards.com/sites/skizophonic" target="_blank" :aria-label="$t('aria.awwwardsLink')">Awwwards</a>
            <a href="https://www.skizophonic.com" target="_blank" :aria-label="$t('aria.skizophonicLink')">Skizophonic</a>
          </i18n-t>
          <ul>
            <li>{{ $t('yo.timeline.13.text') }} <a href="https://youtu.be/VrUvnLQ5-h4" target="_blank" :aria-label="$t('aria.timelineLink')">{{ $t('yo.timeline.13.linkText') }}</a>.</li>
            <li>{{ $t('yo.timeline.16.text') }} <a href="https://youtu.be/qFfnlYbFEiE" target="_blank" :aria-label="$t('aria.timelineLink')">{{ $t('yo.timeline.16.linkText') }}</a>.</li>
            <li>{{ $t('yo.timeline.18.text') }} <a href="https://en.wikipedia.org/wiki/File:Attempted_restoration_of_Ecce_Homo.jpg#/media/File:Attempted_restoration_of_Ecce_Homo.jpg" target="_blank" :aria-label="$t('aria.timelineLink')">{{ $t('yo.timeline.18.linkText') }}</a>.</li>
            <li>{{ $t('yo.timeline.21.text') }} <a href="https://youtu.be/gkLqopaEHpU" target="_blank" :aria-label="$t('aria.timelineLink')">{{ $t('yo.timeline.21.linkText') }}</a>.</li>
            <li>{{ $t('yo.timeline.23.text') }}</li>
            <li>{{ $t('yo.timeline.27.text') }} <a href="https://web.archive.org/web/20081005040052/http://www.danalcaide.es/" target="_blank" :aria-label="$t('aria.timelineLink')">{{ $t('yo.timeline.27.linkText') }}</a>.</li>
            <li>{{ $t('yo.timeline.33.text') }} <a href="https://youtu.be/2jf7FmNt4Tg" target="_blank" :aria-label="$t('aria.timelineLink')">{{ $t('yo.timeline.33.linkText') }}</a> {{ $t('yo.timeline.33.text2') }}.</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="relative prose-lg md:prose-xl prose-a:text-gray-400 prose-a:after:bg-gray-400 prose-ul:mt-1 prose-li:m-0 prose-li:p-0 prose-h2:text-[clamp(3rem,10vw,5.2rem)] prose-h2:my-1 prose-h2:lg:my-3 prose-h2:font-alternateGothic2 prose-h2:uppercase prose-h2:font-normal prose-h2:tracking-wider prose-ul:pl-0">
      <Garden>
        <Projects />
        <Skills />
      </Garden>
    </section>

    <IconSwipe />

  </div>
</template>

<script setup>
  import { useGsap } from '@/composables/useGsap'
  import { useTemplateRef, watch } from "vue";
  import { useI18n } from 'vue-i18n'
  import Garden from "@/components/Garden.vue";
  import Projects from '@/components/Projects.vue'
  import Skills from '@/components/Skills.vue'
  import IconSwipe from "@/components/IconSwipe.vue";
  import Clouds from "@/components/Clouds.vue";

  import { gsap } from "gsap"
  import { ScrollTrigger } from "gsap/ScrollTrigger"
  import { SplitText } from "gsap/SplitText";

  gsap.registerPlugin(ScrollTrigger, SplitText);

  const title = useTemplateRef('titleRef')
  const about = useTemplateRef('aboutRef')

  // The intro runs once. Release the split words before Vue replaces the title.
  const { locale } = useI18n()
  let mm
  watch(locale, () => mm?.revert(), { once: true })

  useGsap(() => {
    mm = gsap.matchMedia();

    // Only desktop.
    mm.add("(min-width: 768px)", () => {
      const mainTitle = SplitText.create(title.value, { type: 'words' })
      gsap.from(mainTitle.words, {
        x: 60,
        opacity: 0,
        filter: "blur(6px)",
        stagger: 0.05,
        duration: .5,
        ease: 'power4.out',
        delay: 5.8
      });
    });

    gsap.fromTo(".bg-horizon",
      {
        "--horizon-offset": "0vh"
      },
      {
        "--horizon-offset": "15vh",
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: '+=100%',
          scrub: true
        }
      });

    gsap.to(about.value, {
      yPercent: 40,
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }, { waitForFonts: true })
</script>
