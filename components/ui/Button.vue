<template>
  <NuxtLink
    v-if="to"
    :to="to"
    :class="['ui-button', `ui-button--${variant}`]"
  >
    <slot />
  </NuxtLink>
  <button
    v-else
    type="button"
    :class="['ui-button', `ui-button--${variant}`]"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
interface Props {
  to?: string
  variant?: 'primary' | 'secondary'
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
})

defineEmits<{
  click: [event: Event]
}>()
</script>

<style lang="scss" scoped>
.ui-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 10px 28px;
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0;
  vertical-align: bottom;
  transition: opacity 0.2s;
  cursor: pointer;
  border: none;
  text-decoration: none;

  &:hover {
    opacity: 0.9;
  }

  &--primary {
    background-color: $color-red;
    color: $color-white;
    max-width: 124px;
  }

  &--secondary {
    background-color: transparent;
    border: 1px solid $color-text;
    color: $color-text;

    &:hover {
      opacity: 0.7;
    }
  }
}
</style>
