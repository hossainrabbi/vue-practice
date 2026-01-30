<script setup lang="ts">
import { Button } from "primevue";

type Emits = {
  (e: "increment", c: number): void;
  (e: "reset"): void;
};

const emit = defineEmits<Emits>();

const add = () => emit("increment", 5);
const reset = () => emit("reset");
</script>

<template>
  <div class="flex items-center gap-4">
    <Button @click="add" v-bind="$attrs">Add</Button>
    <Button @click="reset">Reset</Button>
  </div>
</template>
