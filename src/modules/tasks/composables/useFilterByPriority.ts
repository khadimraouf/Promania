import { ref, computed } from 'vue'
import type { TaskStatus } from './modules/tasks/types/types'

const selectedStatus = ref<TaskStatus | 'all'>('all')

const filteredTasks = computed(() => {
  if (selectedStatus.value === 'all') return project1Tasks.value
  return project1Tasks.value.filter((task) => task.status === selectedStatus.value)
})
