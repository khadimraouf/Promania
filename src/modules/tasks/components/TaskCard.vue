<script setup lang="ts">
import type { Task } from './domain/interfaces/task.interface'
import PriorityBadge from './PriorityBadge.vue'
import StatusBadge from './StatusBadge.vue'
import { useFindUserName } from '../../auth/composables/useFindUserName.ts'
import { computed } from 'vue'
import { isOverdue } from '../composables/useOverdue.ts'

const props = defineProps<{
  task: Task
}>()
const assignee = computed(() => useFindUserName(props.task.assigneeId))
</script>

<template>
  <div>
    <p>{{ task.title }}</p>
    <p>{{ assignee }}</p>
    <!-- as of now we are just gonna use find until we have a backend -->
    <p :style="{ color: isOverdue(task.dueDate) ? 'red' : 'black' }">{{ task.dueDate }}</p>
    <!--over due is Red-->
    <PriorityBadge :priority="task.priority" />
    <p>---</p>
    <StatusBadge :status="task.status" />
  </div>
</template>
