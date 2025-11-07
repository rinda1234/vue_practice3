<!-- ChildComponent.vue -->
<template>
  <div>
    <p>{{ message }}</p>
    <button @click = "emitEvent">Send Event</button>
  </div>
</template>

<script setup>

const props = defineProps({
  message : String

})

const emit = defineEmits(['custom-event'])

function emitEvent() {
  emit('custom-event', 'Hello from child')
}
</script>
