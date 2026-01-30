<script setup lang="ts">
type Props = {
  title: string;
};

defineProps<Props>();
</script>

<template>
  <h2 class="text-2xl text-amber-700 font-medium">{{ title }}</h2>
</template>
