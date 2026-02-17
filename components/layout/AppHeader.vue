<template>
  <header class="header">
    <div class="header__inner container">
      <NuxtLink to="/" class="header__logo"></NuxtLink>
      <nav class="header__nav">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.id"
          :to="link.href || '#'"
          class="header__link"
        >
          {{ link.text }}
        </NuxtLink>
      </nav>
      <button type="button" class="header__burger" aria-label="Меню">
        <span
          v-for="n in 3"
          :key="n"
          class="header__burger-line"
        ></span>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
const navLinks = [
  { id: 1, text: 'Мужчинам', href: '#' },
  { id: 2, text: 'Женщинам', href: '#' },
  { id: 3, text: 'Каталог', href: '/catalog' },
  { id: 4, text: 'Доставка', href: '#' },
  { id: 5, text: 'Блог', href: '#' },
  { id: 6, text: 'О нас', href: '#' },
]
</script>

<style lang="scss" scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 20px 0;

  &__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
  }

  &__logo {
    display: block;
    width: 42px;
    height: 42px;
    background-color: $color-red;
    flex-shrink: 0;

    @media (max-width: 850px) {
      width: 28px;
      height: 28px;
    }
  }

  &__nav {
    display: none;
    justify-content: center;
    background-color: $color-grey;
    min-width: 590px;
    padding: 10px 24px;
    gap: 40px;
    align-items: center;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);

    @media (min-width: 850px) {
      display: flex;
    }
  }

  &__link {
    color: $color-text;
    font-size: $font-size-base;
    font-weight: $font-weight-normal;
    white-space: nowrap;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.7;
    }
  }

  &__burger {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    padding: 0;
    background: transparent;
    background-color: $color-grey;
    border: none;
    cursor: pointer;
    flex-shrink: 0;
    gap: 4px;

    @media (min-width: 850px) {
      display: none;
      width: 28px;
      height: 28px;
    }
  }

  &__burger-line {
    display: block;
    width: 17px;
    height: 2px;
    background-color: $color-text;
  }

  @media (max-width: 850px) {
    padding: 10px 0;
  }
}
</style>
