<!-- Not needed anymore, kept it just as a reference -->

<template>
  <div ref="refContainer">
    <slot />
  </div>
</template>

<script setup>
  import { useGsap } from '@/composables/useGsap'
  import { useTemplateRef } from 'vue'
  import { useAnimationScroll } from "@/composables/useAnimationScroll";

  const props = defineProps({
    type: {
      type: String,
      default: 'fade-down'
    },
    delay: {
      type: Number,
      default: .3
    }
  })

  const container = useTemplateRef('refContainer')

  useGsap(() => {
    useAnimationScroll(container.value, props.type, props.delay);
  });
</script>