import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import router from './router'
import i18n from './i18n'
import { createHead } from '@unhead/vue/client'
import Particles from "@tsparticles/vue3"
import LenisVue from 'lenis/vue'

const head = createHead();
router.beforeEach((to, from) => {
  const lang = to.params.lang;

  if (i18n.global.availableLocales.includes(lang)) {
    i18n.global.locale.value = lang;
  }
})

createApp(App)
  .use(router)
  .use(i18n)
  .use(head)
  .use(LenisVue)
  .use(Particles, {
    init: async engine => {
      const { loadSlim } = await import('@tsparticles/slim')
      await loadSlim(engine)
    },
  })
  .mount('#app')
