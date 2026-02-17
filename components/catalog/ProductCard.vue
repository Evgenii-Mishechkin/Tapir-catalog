<template>
  <a href="#" class="product-card">
    <div class="product-card__image-wrapper">
      <img
        v-if="product.image"
        :src="product.image"
        :alt="product.name"
        class="product-card__image"
        width="290"
        height="180"
        loading="lazy"
      >
      <div v-else class="product-card__image-placeholder">
        Нет изображения
      </div>
      <button
        type="button"
        class="product-card__favorite"
        :class="{ 'product-card__favorite--active': isFavorite }"
        aria-label="Добавить в избранное"
        @click.stop.prevent="toggleFavorite"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            stroke-width="2"
          />
        </svg>
      </button>
    </div>
    <div class="product-card__info">
      <div class="product-card__price-row">
        <span class="product-card__price">{{ formattedPrice }}</span>
        <span class="product-card__price-x2">{{ formattedPriceX2 }} × 2</span>
      </div>
      <p class="product-card__name">{{ product.name }}</p>
    </div>
  </a>
</template>

<script setup lang="ts">
import type { Product } from '~/types/api'

interface Props {
  product: Product
}

const props = defineProps<Props>()

const isFavorite = ref(false)

const toggleFavorite = (event: Event) => {
  event.preventDefault()
  event.stopPropagation()
  isFavorite.value = !isFavorite.value
}

const formattedPrice = computed(() => {
  return props.product.price.toLocaleString('ru-RU') + ' ₽'
})

const formattedPriceX2 = computed(() => {
  const priceX2 = Math.ceil(props.product.price / 2)
  return priceX2.toLocaleString('ru-RU') + ' ₽'
})
</script>

<style lang="scss" scoped>
.product-card {
  display: flex;
  flex-direction: column;
  width: 290px;
  text-decoration: none;
  color: inherit;
  transition: opacity 0.2s, width 0.3s ease;

  &:hover {
    opacity: 0.8;
  }

  @media (max-width: 1200px) {
    width: calc(100% - 0px);
    max-width: 290px;
  }

  @media (max-width: 850px) {
    width: 100%;
  }

  &__image-wrapper {
    position: relative;
    width: 100%;
    height: 180px;
    margin-bottom: 31px;
    background-color: $color-white;
    overflow: hidden;
    transition: height 0.3s ease, margin-bottom 0.3s ease;

    @media (max-width: 850px) {
      height: auto;
      aspect-ratio: 290 / 180;
      margin-bottom: 15px;
    }
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  &__image-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    color: $color-text-muted;
    font-size: 14px;
  }

  &__favorite {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 24px;
    height: 24px;
    padding: 0;
    background-color: transparent;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity 0.3s;
    z-index: 1;

    &:hover {
      opacity: 0.7;
    }

    svg {
      width: 100%;
      height: 100%;
    }

    path {
      stroke: $color-black;
      fill: none;
      transition: fill 0.3s ease;
    }

    &--active path {
      fill: $color-red;
    }
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__price-row {
    display: flex;
    align-items: center;  
    gap: 10px;
    flex-wrap: wrap;

    @media (max-width: 850px) {
      flex-direction: column;
      align-items: flex-start;
      gap: 9px;
    }
  }

  &__price {
    font-weight: 500;
    font-size: 24px;
    line-height: 140%;
    letter-spacing: 0;
    vertical-align: middle;
    color: $color-text;

    @media (max-width: 850px) {
      line-height: 100%;
    }
  }

  &__price-x2 {
    font-weight: 500;
    font-size: 14px;
    line-height: 100%;
    letter-spacing: -0.05em;
    vertical-align: bottom;
    color: $color-white;
    background-color: $color-black;
    padding: 4px;
    display: inline-block;
    box-shadow: 0px 4px 4px 0px #0000001F;
  }

  &__name {
    margin: 0;
    font-weight: 400;
    font-size: 16px;
    line-height: 140%;
    letter-spacing: 0;
    vertical-align: bottom;
    color: $color-text;
  }
}
</style>
