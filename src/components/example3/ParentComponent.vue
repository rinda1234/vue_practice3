<!-- ParentComponent.vue -->
<template>
  <div>
    <ChildComponent
        :message="parentMessage"
        @custom-event="handleEvent"
    />
  </div>
</template>

<script setup>
import ChildComponent from './ChildComponent.vue';
import {ref} from "vue";

defineOptions({
  name: 'E05ParentComponent'
})

const parentMessage = ref('Hello from parent')

function handleEvent (payload) {
  console.log(payload);
}
</script>
