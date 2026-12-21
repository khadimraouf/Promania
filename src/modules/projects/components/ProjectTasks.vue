<script setup lang="ts">
import type { Task } from '@/modules/tasks/types/task.interface.ts'
import { tasks } from '@/modules/tasks/api/seedTasks.ts'
import { ref, computed } from 'vue'
import TaskCard from '@/modules/tasks/components/TaskCard.vue'
import type { TaskPriority,TaskStatus } from '@/modules/tasks/types/types.ts'

const projectTasks = ref<Task[]>([...tasks])

const selectedPriority = ref<TaskPriority | 'all'>('all')
const selectedStatus = ref<TaskStatus | 'all'>('todo')
const selectedProjectId = ref<string | 'all'>('all')

const filteredTasks = computed(() => {
  return projectTasks.value.filter(
    (task) =>
      (selectedStatus.value === 'all' || task.status === selectedStatus.value) &&
      (selectedPriority.value === 'all' || task.priority === selectedPriority.value) &&
      (selectedProjectId.value === 'all' || task.projectId === selectedProjectId.value)
  )
})
</script>

<template>
  <ul>
    <li v-for="task in filteredTasks" :key="task.id">
      <TaskCard :task="task" />
    </li>
  </ul>
</template>