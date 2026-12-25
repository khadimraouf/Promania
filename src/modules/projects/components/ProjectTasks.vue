<script setup lang="ts">
import type { Task } from '@/modules/tasks/types/task.interface.ts'
import { tasks } from '@/modules/tasks/api/seedTasks.ts'
import { ref, computed } from 'vue'
import TaskCard from '@/modules/tasks/components/TaskCard.vue'
import type { TaskPriority, TaskStatus } from '@/modules/tasks/types/types.ts'
import TaskForm from '@/TaskForm.vue'
import { users } from '@/modules/auth/api/seedUsers'

const projectTasks = ref<Task[]>([...tasks])

const selectedPriority = ref<TaskPriority | 'all'>('all')
const selectedStatus = ref<TaskStatus | 'all'>('all')
const selectedProjectId = ref<string | 'all'>('all')

const filteredTasks = computed(() => {
  return projectTasks.value.filter(
    (task) =>
      (selectedStatus.value === 'all' || task.status === selectedStatus.value) &&
      (selectedPriority.value === 'all' || task.priority === selectedPriority.value) &&
      (selectedProjectId.value === 'all' || task.projectId === selectedProjectId.value) &&
      !task.deleted,
  )
})

function deleteTask(id: Task['id']): void {
  if (!window.confirm('Delete this task?')) return
  if (editingTask.value?.id === id){
    editingTask.value = undefined
  }
  const task = projectTasks.value.find((t) => t.id === id)

  if (task ) task.deleted = true
}

function removeSubtask(taskId: Task['id'], subtaskId: string): void {
  if (!window.confirm('Delete this subtask?')) return

  const task = projectTasks.value.find((t) => t.id === taskId)
  if (!task) return

  task.subtasks = task.subtasks?.filter((s) => s.id !== subtaskId)
}

const freeId = ref(11)

function createTask(data: {
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  assigneeId: string
  dueDate: string
}): void {
  const newTask: Task = {
    ...data,
    id: freeId.value++,
    projectId: '11'
  }
  projectTasks.value.push(newTask)
}

function addSubtask(taskId: Task['id'], title: string): void {
  const task =projectTasks.value.find((t) => t.id === taskId)
  if(!task) return 

  task.subtasks ??= []
  task.subtasks.push({id: crypto.randomUUID(), title, done: false})
}

const editingTask = ref<Task>()

function editTask(id: Task['id']): void {
  editingTask.value = projectTasks.value.find((task) => task.id === id)
}

function saveTask(data: Parameters<typeof createTask>[0]): void {
  if (editingTask.value) {
    Object.assign(editingTask.value ,data)
    editingTask.value = undefined
  } else {
    createTask(data)
  }
}
function cancelForm(): void {
  editingTask.value = undefined
}
 
function toggleSubtask(taskId: Task['id'], subtaskId: string): void {
  const task = projectTasks.value.find((t) => t.id === taskId)
  const subtask = task?.subtasks?.find((s) => s.id === subtaskId)
  if (subtask) subtask.done = !subtask.done
}
function renameSubtask(taskId: Task['id'], subtaskId: string, title: string): void {
  const task = projectTasks.value.find((t) => t.id === taskId)
  const subtask = task?.subtasks?.find((s) => s.id === subtaskId)
  if (subtask) subtask.title = title
}
</script>

<template>
  <ul>
    <li v-for="task in filteredTasks" :key="task.id">
      <TaskCard 
      :task="task"  
      @edit="editTask" 
      @delete="deleteTask"
      @toggle-subtask="toggleSubtask"
      @add-subtask="addSubtask"
      @remove-subtask="removeSubtask"
      @rename-subtask="renameSubtask" />
    </li>
  </ul>
  <TaskForm :members="users" :task="editingTask" @cancel="cancelForm" @submit="saveTask" />
</template>
