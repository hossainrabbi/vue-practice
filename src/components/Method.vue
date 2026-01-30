<script lang="ts">
import Button from "primevue/button";

export default {
  components: { Button },
  data() {
    return {
      count: 0,
    };
  },
  methods: {
    increment() {
      this.count++;
    },
    decrement() {
      this.count--;
    },
    reset() {
      this.count = 0;
    },
  },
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
