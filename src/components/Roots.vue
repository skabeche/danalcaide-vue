<template>
  <div class="roots relative h-full">
    <div class="grass absolute top-[-20px] w-full h-[120px] bg-bottom bg-no-repeat rotate-180">
      <div class="grass-roots absolute right-0 bottom-0 bg-grass-tree w-full h-full bg-bottom bg-no-repeat"></div>
      <div class="grass-roots absolute right-0 bottom-0 bg-grass-tree w-full h-[105px] bg-bottom bg-no-repeat"></div>
    </div>
    <div ref="container" @mousemove="applyMouseParallaxRoots" @mouseleave="resetMouseParallaxRoots" class="roots-container absolute w-full h-full">
      <div class="root root1 absolute top-0 left-0 w-full h-full origin-top">
        <img src="/images/root1.svg" alt="root" loading="lazy">
      </div>
      <div class="root root2 absolute top-0 left-[22%] w-full h-full opacity-70 filter-[blur(1.4px)] origin-top">
        <img src="/images/root2.svg" alt="root" loading="lazy">
      </div>
      <div class="root root3 absolute top-0 left-[36%] w-1/2 h-full opacity-60 filter-[blur(2px)] origin-top">
        <img src="/images/root2.svg" alt="root" loading="lazy">
      </div>
    </div>
  </div>
</template>

<script setup>
  import { onBeforeUnmount, useTemplateRef } from 'vue';
  import { isFirefox } from "@/utils/browserDetect";
  import { gsap } from "gsap";

  const container = useTemplateRef('container');
  onBeforeUnmount(() => {
    gsap.killTweensOf(container.value.querySelectorAll('.root'));
  });

  const applyMouseParallaxRoots = (e) => {
    // Skip parallax on Firefox due to clunky animation
    if (isFirefox()) return;

    const movement = 14;
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    const x = Math.round(((relX - rect.width / 2) / rect.width) * movement);
    const y = Math.round(((relY - rect.height / 2) / rect.height) * movement);

    gsap.to(target.querySelector('.root1'), {
      // x: x,
      y: y,
      duration: 0.6,
      overwrite: true,
    });
    gsap.to(target.querySelector('.root2'), {
      x: x,
      y: y,
      duration: 1.2,
      overwrite: true,
    });
    gsap.to(target.querySelector('.root3'), {
      x: x,
      y: y,
      duration: 2,
      ease: "circ.out",
      overwrite: true,
    });
  }

  const resetMouseParallaxRoots = (e) => {
    // Skip parallax on Firefox due to clunky animation
    if (isFirefox()) return;

    gsap.to(e.currentTarget.querySelectorAll('.root'), {
      x: 0,
      y: 0,
      duration: 1,
      overwrite: true,
    })
  }
</script>

<style scoped>
  .root1 img {
    animation: anim-root1 5000ms infinite ease-in-out;
  }

  .root2 img {
    animation: anim-root2 3500ms infinite ease-in-out;
  }

  .root3 img {
    animation: anim-root1 4400ms infinite ease-in-out;
  }

  @keyframes anim-root1 {
    0% {
      transform: translateY(-5px) scaleX(.98);
    }

    50% {
      transform: translateY(0) scaleX(1);
    }

    100% {
      transform: translateY(-5px) scaleX(.98);
    }
  }

  @keyframes anim-root2 {
    0% {
      transform: translateY(-5px) scaleY(1.02);
    }

    50% {
      transform: translateY(0) scaleY(1);
    }

    100% {
      transform: translateY(-5px) scaleY(1.02);
    }
  }

  .grass-roots {
    animation: anim-grass-roots 7s infinite ease-in-out;
  }

  @keyframes anim-grass-roots {

    0% {
      transform: skewX(0);
    }

    20% {
      transform: skewX(-2deg);
    }

    40% {
      transform: skewX(2deg);
    }

    70% {
      transform: skewX(0);
    }

    90% {
      transform: skewX(3deg);
    }
  }
</style>
