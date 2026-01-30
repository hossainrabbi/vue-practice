<script setup lang="ts">
import { Button } from "primevue";
import { ref } from "vue";

const count = ref(0);

const increment = () => {
  count.value++;
};

const decrement = () => {
  count.value--;
};

const reset = () => {
  count.value = 0;
};
</script>

<template>
  <div class="flex items-center gap-4 mb-4">
    <Button
      icon="pi pi-minus"
      aria-label="Minus"
      size="small"
      @click="decrement"
    />
    <h2>{{ count }}</h2>
    <Button
      icon="pi pi-plus"
      aria-label="Add"
      size="small"
      @click="increment"
    />
  </div>

  <Button aria-label="Add" size="small" @click="reset">Reset</Button>
</template>
