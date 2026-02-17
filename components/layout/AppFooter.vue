<template>
  <footer class="footer">
    <div class="footer__inner container">
      <div
        v-for="column in footerColumns"
        :key="column.id"
        class="footer__column"
      >
        <h3 class="footer__title">{{ column.title }}</h3>
        <ul class="footer__list">
          <li
            v-for="link in column.links"
            :key="link.id"
          >
            <a href="#" class="footer__link">{{ link.text }}</a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const footerColumns = [
  {
    id: 1,
    title: 'Каталог',
    links: [
      { id: 1, text: 'Все бренды' },
      { id: 2, text: 'Nike' },
      { id: 3, text: 'Adidas' },
      { id: 4, text: 'Puma' },
      { id: 5, text: 'New Balance' },
    ],
  },
  {
    id: 2,
    title: 'Помощь',
    links: [
      { id: 1, text: 'Доставка' },
      { id: 2, text: 'Заказ и оплата' },
      { id: 3, text: 'Обмен и Возврат' },
      { id: 4, text: 'F. A. Q.' },
    ],
  },
  {
    id: 3,
    title: 'Информация',
    links: [
      { id: 1, text: 'Преимущества' },
      { id: 2, text: 'Гарантия и безопасность' },
      { id: 3, text: 'Индивидуальный заказ' },
      { id: 4, text: 'Акции' },
    ],
  },
  {
    id: 4,
    title: 'Компания',
    links: [
      { id: 1, text: 'О нас' },
      { id: 2, text: 'Блог' },
      { id: 3, text: 'Отзывы' },
      { id: 4, text: 'Контакты' },
    ],
  },
]
</script>

<style lang="scss" scoped>
.footer {
  background-color: $color-black;
  margin-top: auto;
  padding: 100px 0;

  @media (max-width: 850px) {
    padding: 60px 0;
  }

  &__inner {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
  }

  &__column {
    display: flex;
    flex-direction: column;
  }

  &__title {
    margin: 0 0 14px;
    font-weight: 400;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0;
    vertical-align: bottom;
    color: $color-dark;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__link {
    color: $color-white;
    font-weight: 400;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0;
    vertical-align: bottom;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.7;
    }
  }
}
</style>
