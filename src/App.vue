<script setup lang="ts">
import { ref } from "vue";
import Card from "./components/Card.vue";
import Counter from "./components/Counter.vue";
import Title from "./components/Title.vue";

// const foods = ["Apple", "Orange"];
const count = ref(0);
const add = (val: number) => {
  count.value = val;
};
</script>

<template>
  <!-- <Title v-for="(food, i) in foods" :title="food" :key="food + i" /> -->
  <Counter @increment="add" @reset="count = 0" style="color: red" />

  <Title :title="count.toString()" />

  <Card>Hello World</Card>
</template>
