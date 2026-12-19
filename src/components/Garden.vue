<template>
  <div class="garden">
    <div class="garden-container relative w-full -bottom-0.5">
      <div ref="refColibri" v-show="showHummingbird" class="cursor-colibri absolute *:absolute z-30 -top-3 left-0 scale-50 origin-top-left pointer-events-none">
        <Hummingbird />
      </div>

      <div id="plants" class="plants-container cursor-none absolute left-0 bottom-0 w-full h-full" @mousemove="gardenMove($event)" @mouseenter="gardenEnter($event)" @mouseleave="gardenOut($event)" @wheel="gardenOut($event)" @touchstart="gardenEnter($event)" @touchmove="gardenMove($event)">
        <div class="plants absolute z-10 -left-[40px] lg:-left-[125px] bottom-0 w-[420px]">
          <Plants />
        </div>

        <div class="grass-plants absolute left-0 bottom-0 w-full h-[120px] bg-grass-plants bg-position-[-50px_top] lg:bg-position-[-230px_top] bg-no-repeat pointer-events-none"></div>
        <div class="grass-plants absolute left-0 bottom-0 w-full h-[110px] bg-grass-plants bg-position-[5px_top] lg:bg-position-[-140px_top] bg-no-repeat pointer-events-none"></div>
        <div class="grass-plants absolute left-0 bottom-0 w-full h-[110px] bg-grass-plants bg-position-[-90px_top] lg:bg-position-[-200px_top] bg-no-repeat pointer-events-none"></div>

        <div class="grass-container absolute left-0 bottom-0 w-full pointer-events-none">
          <Grass />
        </div>

        <div class="flies-container absolute left-0 bottom-0 w-full h-[330px] lg:h-[260px] mask-[linear-gradient(to_bottom,transparent,black_30%)]">
          <Flies />
        </div>

        <div class="tree-container hidden lg:block absolute z-50 right-0 bottom-0 w-[45vw] h-screen 4xl:h-[65vh]">
          <div class="absolute right-0 bottom-0 w-full h-full">
            <Tree />
          </div>
          <div class="grass-tree absolute right-0 bottom-0 bg-grass-tree w-full h-[130px] bg-bottom bg-no-repeat pointer-events-none"></div>
          <div class="grass-tree absolute right-0 bottom-0 bg-grass-tree w-full h-[105px] bg-bottom bg-no-repeat pointer-events-none"></div>
        </div>
      </div>
    </div>

    <div class="garden-content bg-black text-white">
      <slot />
    </div>
  </div>
</template>

<script setup>
  import { onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
  import Grass from "@/components/Grass.vue";
  import Flies from "@/components/Flies.vue";
  import Hummingbird from "@/components/Hummingbird.vue";
  import Tree from "@/components/Tree.vue";
  import Plants from "@/components/Plants.vue";
  import { gsap } from "gsap";

  const showHummingbird = ref(false);
  const colibri = useTemplateRef('refColibri');
  const lastCoordinatesAxis = { x: null, y: null };
  const currentCoordinatesAxis = { x: null, y: null };
  const tlBounce = gsap.timeline({ paused: true });

  function handleTouchStart(e) {
    if (e.target instanceof Element && e.target.closest('.garden-container')) gardenEnter(e);
    else gardenOut(e);
  }

  onBeforeUnmount(() => {
    document.removeEventListener('touchstart', handleTouchStart);
    tlBounce.kill();
    gsap.killTweensOf(colibri.value);
  })

  onMounted(() => {
    document.addEventListener('touchstart', handleTouchStart, { passive: true });

    tlBounce.to(colibri.value.querySelector('.colibri'), {
      yPercent: -20,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  })

  const gardenMove = (e) => {
    if (e.type === 'mouseenter' || e.type === 'mousemove') {
      if (showHummingbird.value === false) {
        gardenEnter(e);
      }
    }

    // Get the tree container element (parent .relative)
    const container = e.currentTarget.closest('.relative') || e.currentTarget.parentElement;

    // Get click position relative to the tree container
    const point = e.touches?.[0] ?? e;
    const rect = container.getBoundingClientRect();
    currentCoordinatesAxis.x = point.clientX - rect.left;
    currentCoordinatesAxis.y = point.clientY - rect.top;

    // Get direction.
    const directionAxisX = currentCoordinatesAxis.x > lastCoordinatesAxis.x ? 'right' : currentCoordinatesAxis.x < lastCoordinatesAxis.x ? 'left' : 'none';
    // const directionAxisY = currentCoordinatesAxis.y > lastCoordinatesAxis.y ? 'down' : currentCoordinatesAxis.y < lastCoordinatesAxis.y ? 'up' : 'none';

    lastCoordinatesAxis.x = currentCoordinatesAxis.x;
    // lastCoordinatesAxis.y = currentCoordinatesAxis.y;

    gsap.fromTo(colibri.value,
      {
        opacity: 1,
        scaleY: .42,
        rotate: directionAxisX === 'left' ? '+=-1.3' : '+=2.3',
        duration: .8,
        ease: "power3"
      },
      {
        opacity: 1,
        scaleY: .5,
        rotate: 0,
        x: currentCoordinatesAxis.x,
        y: currentCoordinatesAxis.y,
        duration: .8,
        ease: "power3"
      }
    );
  }

  const gardenEnter = (e) => {
    gsap.to(colibri.value, {
      opacity: 1,
      filter: "blur(0px)",
      duration: .3,
      ease: "power3",
      onStart: () => {
        tlBounce.play();
        showHummingbird.value = true;
      }
    });
  }

  const gardenOut = (e) => {
    gsap.to(colibri.value, {
      opacity: 0,
      filter: "blur(8px)",
      duration: .3,
      ease: "power3",
      onComplete: () => {
        tlBounce.pause();
        showHummingbird.value = false;
      }
    });
  }
</script>

<style scoped>

  .grass-tree,
  .grass-plants {
    animation: anim-grassx 7s infinite ease-in-out;
  }

  @keyframes anim-grassx {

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
