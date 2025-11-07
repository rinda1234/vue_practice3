<template>
  <div>{{ fullName }}</div>
</template>

<script setup>

import { ref, onMounted, computed } from 'vue';
defineOptions({
  name: 'E02Reactive'
})
const firstName = ref('Kyungsu');
const lastName = ref('Lee');

onMounted(() => {
  setTimeout(() => {
    firstName.value = 'KSL';
  }, 2000);
});

const fullName = computed(() => `${firstName.value} ${lastName.value}`);

</script>
