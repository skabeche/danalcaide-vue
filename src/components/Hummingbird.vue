<template>
  <span class="colibri relative inline-block w-[70px] h-[60px] bg-colibri-wings" aria-hidden="true" tabindex="-1">
    <span class="colibri-tail absolute top-0 left-0 w-[75px] h-full bg-colibri-tails"></span>
  </span>
</template>

<style scoped>

  .colibri,
  .colibri-tail {
    background-size: 300px 60px;
  }

  .colibri {
    animation: anim-colibri-wings 160ms steps(4) infinite;
  }

  @keyframes anim-colibri-wings {
    0% {
      background-position: 0 0;
    }

    100% {
      background-position: 300px 0;
    }
  }
</style>
