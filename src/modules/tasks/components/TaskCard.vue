<script setup lang="ts">
import type { Task } from '../types/task.interface.ts'
import PriorityBadge from './PriorityBadge.vue'
import StatusBadge from './StatusBadge.vue'
import { useFindUserName } from '../../auth/composables/useFindUserName.ts'
import { computed, ref } from 'vue'
import { isOverdue } from '../composables/useOverdue.ts'

import TaskDetails from '@/TaskDetails.vue'

const showDetails = ref(false)

const props = defineProps<{
  task: Task
}>()
const emit = defineEmits<{
  delete: [id: Task['id']]
  edit: [task: Task['id']]
  toggleSubtask: [taskId: Task['id'], subtaskId: string]
  addSubtask: [taskId: Task['id'], title: string]
  removeSubtask: [taskId: Task['id'], subtaskId: string]
  renameSubtask: [taskId: Task['id'], subtaskId: string, title: string]
}>()
const assignee = computed(() => useFindUserName(props.task.assigneeId))
</script>

<template>
  <div>
    <h1>{{ task.title }}</h1>
    <p>{{ assignee }}</p>
    <!-- as of now we are just gonna use find until we have a backend -->
    <p :style="{ color: isOverdue(task.dueDate) ? 'red' : 'black' }">{{ task.dueDate }}</p>
    <!--over due is Red-->
    <PriorityBadge :priority="task.priority" />
    <p>---</p>
    <StatusBadge :status="task.status" />
    <button type="button" @click="emit('delete', task.id)">DELETE</button>
    <button type="button" @click="emit('edit', task.id)">EDIT</button>
    <button type="button" @click="showDetails = !showDetails">
      {{ showDetails ? 'Hide details' : 'Details' }}
    </button>

    <TaskDetails
      v-if="showDetails"
      :task="task"
      @toggle="(subtaskId) => emit('toggleSubtask', task.id, subtaskId)"
      @add="(title) => emit('addSubtask', task.id, title)"
      @remove="(subtaskId) => emit('removeSubtask', task.id, subtaskId)"
      @rename="(subtaskId, title) => emit('renameSubtask', task.id, subtaskId, title)"
    />
  </div>
</template>
