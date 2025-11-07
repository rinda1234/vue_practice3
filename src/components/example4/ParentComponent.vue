<!-- ParentComponent.vue -->
<template>
  <div>
    <ChildComponent1 />
  </div>
</template>

<script setup>
import {provide} from 'vue'
import ChildComponent1 from "@/components/example4/ChildComponent1.vue";

defineOptions({
  name: 'E06ParentComponent'
})
const sharedMessage = 'Hello from provide';

provide('sharedMessage', sharedMessage);
</script>
