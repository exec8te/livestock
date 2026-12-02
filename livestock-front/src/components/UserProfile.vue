<script setup>
defineProps({
  user: Object,
  isOpen: Boolean
});

defineEmits(['toggle']);
</script>

<template>
  <div :class="{ 'active': isOpen }" class="header__profil" @click="$emit('toggle')">
    <img alt="c" class="header__profil-avatar" src="/public/favicon.svg">
    <div class="header__profil-container">
      <h3 class="profil__title">{{ user?.fullName || 'Utilisateur' }}</h3>
      <p class="profil__role">Role: {{ user?.role || 'Role' }}</p>
    </div>
    <i :class="{ 'is-open': isOpen }" class="fa-solid fa-chevron-up navbar__group-icon"></i>
  </div>
</template>

<style scoped>
.header__profil {
  display: flex;
  align-items: center;
  gap: 1rem;
  height: 100%;
  overflow: hidden;
  cursor: pointer;
  user-select: none;
  transition: .15s;
  padding: .5rem;
  border-radius: .5rem;
  border: 1px solid var(--color-background-tertiary);
  box-shadow: 0 0 0 2px var(--color-text-quaternary);
}

.header__profil.active,
.header__profil:hover {
  background: rgba(0, 0, 0, 0.05);
}

.header__profil-avatar {
  border-radius: 50%;
  width: 30px;
}

.header__profil-container {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.profil__title {
  font-size: .9rem;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.profil__role {
  font-size: .8rem;
  font-weight: 500;
  opacity: 0.7;
}

.navbar__group-icon {
  font-size: 0.7rem;
  transition: .15s;
  margin-left: auto;
}

.navbar__group-icon.is-open {
  transform: rotate(180deg);
}
</style>
