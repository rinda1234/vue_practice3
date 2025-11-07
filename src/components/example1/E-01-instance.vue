<template>
  <div>Hello, {{ message }}</div>
</template>

<script setup>

import {ref} from 'vue';
defineOptions({
  name: 'E01Instance'
})
const message = ref('Vue!');
</script>

<style>
div {
  color: blue;
}
</style>
