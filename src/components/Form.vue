<script setup lang="ts">
import { Button, Card, InputNumber, InputText } from "primevue";
import { computed, ref, watch } from "vue";

type FormData = { name: string; age?: number };

const formData = ref<FormData>({ name: "", age: undefined });

const isAdult = computed(() => (formData.value.age ?? 0) >= 18);

const onSubmit = () => {
  alert(
    JSON.stringify({ ...formData.value, adult: isAdult.value ? "Yes" : "No" }),
  );
};

watch(
  () => formData.value.age,
  (newAge, oldAge) => {
    console.log(`Age Changed: ${oldAge} -> ${newAge}`);
    if (newAge && newAge < 0) {
      alert("Age cannot be negative");
      formData.value.age = undefined;
    }
  },
  {
    deep: true,
  },
);
</script>

<template>
  <section class="h-screen flex justify-center items-center">
    <Card class="max-w-md">
      <template #title class="text-center">Type Your Information</template>

      <template #content>
        <form @submit.prevent="onSubmit" class="space-y-4 mt-4">
          <InputText
            placeholder="Enter Name"
            v-model.trim="formData.name"
            class="w-full"
          />
          <InputNumber
            placeholder="Enter Age"
            v-model.number="formData.age"
            class="w-full"
          />

          <div class="flex justify-end">
            <Button type="submit" label="Submit" icon="pi pi-check" />
          </div>
        </form>

        <div>
          <h4>
            Adult:
            <span v-if="isAdult">Yes</span>
            <span v-else>No</span>
          </h4>
        </div>
      </template>
    </Card>
  </section>
</template>
