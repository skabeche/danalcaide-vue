<template>
  <vue-particles id="tsparticles" class="flies h-full" :options="options" />
</template>

<script setup>
  const options = {
    fullScreen: false,
    detectRetina: false, // Keep Firefox animation smooth on high-DPI screens.
    resize: { enable: true },
    particles: {
      number: {
        value: 300,
        density: { enable: true, width: 1920, height: 1080 }
      },
      paint: { color: { value: "#000000" } },
      shape: { type: "circle" },
      opacity: {
        value: { min: 0.1, max: 1 },
        animation: { enable: true, speed: 0.8, startValue: "random", sync: false }
      },
      size: {
        value: { min: 0.1, max: 3 },
        animation: { enable: true, speed: 5, startValue: "random", sync: false }
      },
      move: {
        enable: true,
        speed: 2,
        direction: "top-right",
        outModes: { default: "out" }
      },
      attract: {
        enable: true,
        distance: 200,
        rotate: { x: 3000, y: 3000 }
      }
    },
    interactivity: {
      detectsOn: "canvas",
      events: {
        onHover: { enable: true, mode: "repulse" },
        onClick: { enable: true, mode: "push" }
      },
      modes: {
        repulse: { distance: 60, duration: 0.4, easing: "linear" },
        push: { quantity: 4 }
      }
    }
  };
</script>
