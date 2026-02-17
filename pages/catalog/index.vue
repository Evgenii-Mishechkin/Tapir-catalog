<template>
  <section class="page-catalog">
    <div class="page-catalog__inner container">
      <h1 class="page-catalog__title">Каталог</h1>
      
      <CatalogProductGrid v-if="allProducts.length > 0" :products="allProducts" />
      
      <div v-else-if="!isLoading && !error" class="page-catalog__empty">
        Товары не найдены
      </div>


      <div v-if="showLoadMore" class="page-catalog__actions">
        <UiButton
          v-if="!isLoading && !error"
          variant="secondary"
          @click="loadMore"
        >
          Показать ещё
        </UiButton>

        <div v-if="isLoading" class="page-catalog__loading">
          Загрузка...
        </div>

        <div v-if="error" class="page-catalog__error">
          <p class="page-catalog__error-text">Произошла ошибка, попробуйте позже</p>
          <UiButton
            variant="primary"
            @click="retry"
          >
            Повторить
          </UiButton>
        </div>
      </div>
    </div>  
  </section>
</template>

<script setup lang="ts">
const {
  allProducts,
  isLoading,
  error,
  showLoadMore,
  loadMore,
  retry,
  restoreState,
} = await useProducts(10)

onMounted(() => {
  restoreState()
})
</script>

<style lang="scss" scoped>
.page-catalog {
  padding: 183px 0 110px;

  @media (max-width: 850px) {
    padding: 80px 0 40px;
  }

  &__inner {
    display: flex;
    flex-direction: column;
    gap: 110px;

    @media (max-width: 850px) {
      gap: 40px;
    }
  }

  &__title {
    margin: 0;
    font-weight: 500;
    font-size: 24px;
    line-height: 100%;
    letter-spacing: 0;
    color: $color-text;
    text-transform: uppercase;
    vertical-align: bottom;
    align-self: center;

    @media (min-width: 850px) {
      font-size: 42px;
      line-height: 110%;
    }
  }

  &__actions {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }

  &__loading {
    color: $color-text;
    font-size: 14px;
  }

  &__error {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }

  &__error-text {
    margin: 0;
    color: $color-text;
    font-size: 14px;
    text-align: center;
  }

  &__empty {
    text-align: center;
    color: $color-text-muted;
    font-size: 14px;
  }
}
</style>

