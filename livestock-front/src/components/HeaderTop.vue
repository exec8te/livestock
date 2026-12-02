<script setup>
import IconEcosystem from "@/components/icons/IconEcosystem.vue";
</script>

<template>
  <div class="header__top">
    <IconEcosystem class="header__logo"/>
    <div class="header__title-container">
      <h1 class="header__title">Live<span>stock</span></h1>
      <p class="header__desc">Pilotage en temps réel</p>
    </div>
  </div>
</template>

<style scoped>
.header__top {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.header__title-container {
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 0.2rem;
}

.header__title {
  font-weight: 500;
  font-size: 1.5rem;
}

.header__title span {
  padding: 0 .2rem;
  background: var(--color-background-tertiary);
  color: var(--color-background-primary);
  border-radius: 0.2rem;
}

.header__desc {
  font-weight: 300;
  font-size: .8rem;
  font-style: italic;
}
</style>
