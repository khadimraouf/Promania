<script setup lang="ts">
import type { TaskPriority } from './modules/tasks/types/types'

defineProps<{
  priority: TaskPriority
}>()

const priorityColor: Record<TaskPriority, string> = {
  low: 'green',
  medium: 'yellow',
  high: 'red',
  urgent: 'orange',
}
</script>

<template>
  <span :style="{ backgroundColor: priorityColor[priority] ?? 'black', color: 'white' }">{{
    priority
  }}</span>
</template>
