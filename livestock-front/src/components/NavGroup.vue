<script setup>
import {RouterLink} from "vue-router";

defineProps({
  title: String,
  isOpen: Boolean,
  links: Array,
  iconDirection: {
    type: String,
    default: 'down'
  },
  reverse: {
    type: Boolean,
    default: false
  }
});

defineEmits(['toggle']);
</script>

<template>
  <div :class="{ 'is-reverse': reverse }" class="navbar__group">
    <div v-if="reverse" :class="{ 'is-open': isOpen }" class="navbar__group-content">
      <div>
        <RouterLink v-for="(link, index) in links" :key="index" :to="link.to" class="navbar__link">
          <i :class="link.icon"></i> {{ link.label }}
        </RouterLink>
      </div>
    </div>

    <slot name="trigger">
      <h2 class="navbar__group-title" @click="$emit('toggle')">
        {{ title }}
        <i :class="[{ 'is-open': isOpen }, `fa-chevron-${iconDirection}`]" class="fa-solid navbar__group-icon"></i>
      </h2>
    </slot>

    <div v-if="!reverse" :class="{ 'is-open': isOpen }" class="navbar__group-content">
      <div>
        <RouterLink v-for="(link, index) in links" :key="index" :to="link.to" class="navbar__link">
          <i :class="link.icon"></i> {{ link.label }}
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.navbar__group {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.navbar__group-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.8rem 0.5rem;
  color: var(--color-text-primary);
  font-size: .9rem;
  font-weight: 500;
  cursor: pointer;
  user-select: none;
  transition: .15s;
  border-radius: 0.5rem;
}

.navbar__group-title:hover {
  background: rgba(0, 0, 0, 0.05);
}

.navbar__group-title:active {
  background: rgba(0, 0, 0, 0.1);
}

.navbar__group-icon {
  font-size: 0.7rem;
  transition: 0.2s ease;
}

.navbar__group-icon.is-open {
  transform: rotate(180deg);
}

.navbar__group-content {
  display: grid;
  grid-template-rows: 0fr;
  transition: .15s ease;
}

.navbar__group-content.is-open {
  grid-template-rows: 1fr;
}

.navbar__group-content > div {
  overflow: hidden;
}

.navbar__link {
  display: block;
  padding: .8rem 1rem;
  color: var(--color-text-primary);
  font-size: 0.95rem;
  border-radius: 0.5rem;
  text-decoration: none;
  width: 100%;
  font-weight: 500;
  transition: .15s;
}

.navbar__link i {
  margin-right: 0.5rem;
  width: 20px;
  text-align: center;
}

.navbar__link:hover {
  background: var(--color-background-link-primary);
  color: var(--color-text-secondary);
}
</style>
