<template>
  <section class="hero">
    <div class="hero__inner container">
      <h1 class="hero__title">ТЕСТОВОЕ ЗАДАНИЕ</h1>
      <UiButton to="/catalog" variant="primary">В каталог</UiButton>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>

<style lang="scss" scoped>
.hero {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height:100vh;
  background-color: $color-bg;

  &__inner {
    display: flex;
    flex-direction: column;
  }

  &__title {
    display: block;
    max-width: 700px;
    margin-bottom: 40px;
    font-weight: 500;
    font-size: 64px;
    line-height: 110%;
    letter-spacing: 0;
    color: $color-text;
    text-transform: uppercase;

    @media (max-width: 450px) {
      max-width: 200px;
      font-size: 26px;
    }
  }

}
</style>
