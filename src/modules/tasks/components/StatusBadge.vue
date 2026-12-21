<script setup lang="ts">
import type { TaskStatus } from './modules/tasks/types/types'

defineProps<{
  status: TaskStatus
}>()

const statusColor: Record<TaskStatus, string> = {
  todo: 'green',
  in_progress: 'gray',
  in_review: 'blue',
  done: 'purple',
}
</script>

<template>
  <span :style="{ backgroundColor: statusColor[status] ?? 'black', color: 'white' }">{{
    status
  }}</span>
</template>
