<script setup lang="ts">
import { Button } from "primevue";
import { ref } from "vue";

defineProps<{ msg: string }>();
const count = ref(1);

const imgUrl = ref("/vite.svg");
const input = ref("");

let list = ref([
  {
    name: "Hossain",
    age: 24,
  },
  {
    name: "Ashiq",
    age: 25,
  },
  {
    name: "Rakib",
    age: 23,
  },
]);

const removeUser = (index: number) => {
  list.value = list.value.filter((_, idx) => idx !== index);
};

const inputValue = (e: Event) => {
  input.value = (e.target as HTMLInputElement).value;
};
</script>

<template>
  <h1>{{ msg }} : {{ count }}</h1>
  <Button @click="count++" class="bg-red-500 mt-5"
    >Count <i class="pi pi-check"></i
  ></Button>

  <img
    :src="imgUrl"
    :style="{ width: '200px', height: '200px' }"
    alt="Img"
    class="object-cover bg-amber-400 my-10"
  />

  <p v-if="count <= 5">Hello World</p>
  <p v-else-if="count <= 10">Nice to meet you</p>
  <p v-else>Kichu Nai</p>

  <p v-show="count === 5">Show</p>

  <ul class="p-6 space-y-4">
    <li v-for="(user, i) in list" :key="i">
      {{ i + 1 }}. {{ user.name }} - {{ user.age }}
      <Button
        icon="pi pi-times"
        severity="secondary"
        size="small"
        aria-label="Remove"
        @click="removeUser(i)"
      />
    </li>
  </ul>

  <br />

  <input
    type="text"
    @input="inputValue"
    placeholder="Enter your name"
    class="border border-green-700"
  />
  <p>{{ input }}</p>

  <br />
</template>
