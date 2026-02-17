<template>
  <div class="layout">
    <LayoutAppHeader class="layout__header" />
    <main class="layout__main">
      <slot />
    </main>
    <LayoutAppFooter class="layout__footer" />
  </div>
</template>

<script setup lang="ts">
</script>

<style lang="scss" scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  &__header {
    flex-shrink: 0;
  }

  &__main {
    flex-grow: 1;
  }

  &__footer {
    flex-shrink: 0;
  }
}
</style>
