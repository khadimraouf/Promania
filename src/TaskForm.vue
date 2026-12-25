<script setup lang="ts">
import { reactive, computed, ref, watch } from 'vue';
import type { TaskPriority, TaskStatus } from './modules/tasks/types/types'
import type { User } from './modules/auth/types/user.interface';
import type { Task } from './modules/tasks/types/task.interface';

function toInputDate(value?: string | number | Date): string {
  if (!value) return ''
  // already in the right format: keep it
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '' // invalid date
  return date.toLocaleDateString('en-CA')     // YYYY-MM-DD
}

const emptyForm = {
  title: '',
  description: '',
  status: 'todo' as TaskStatus,
  priority: 'medium' as TaskPriority,
  assigneeId: '',
  dueDate: '',
}

const form = reactive({...emptyForm})

const emit = defineEmits<{
    submit: [data: typeof form]
    cancel: []
}>()

function onSubmit() {
    emit('submit', {...form})

    if (!props.task){
        Object.assign(form, emptyForm)
        titleTouched.value = false
    }
}

const props = defineProps<{
    members: User[]
    task?: Task
}>()

const titleTouched = ref(false)

const titleError = computed(() => {
    const title = form.title.trim()
    if (!title) return 'Title is required'
    if (title.length < 3) return 'Title must be at least 3 characters'
    if (title.length > 120) return 'Title must be at most 120 characters'
    return ''
})

const today = new Date().toLocaleDateString('en-CA')

const dueDateError = computed(() => {
    const date = form.dueDate
    const isCreating = !props.task
    if ( isCreating && date && date < today ) return "That's in the past"
    return ''
})

const isValid = computed(() => !titleError.value && !dueDateError.value)

watch(
    () => props.task,
    (task) => { 
        Object.assign(form, emptyForm)
        titleTouched.value = false
        if(!task) return
        
        form.title = task.title
        form.description = task.description ?? ''
        form.status = task.status
        form.priority = task.priority
        form.assigneeId = task.assigneeId ?? ''
        form.dueDate = toInputDate(task.dueDate)
     },
    { immediate: true },
)

</script>

<template>
    <form @submit.prevent="onSubmit">
        <label>
            TITLE
            <input v-model="form.title" @blur="titleTouched = true">
        </label>
        <p v-if="titleTouched && titleError">{{ titleError }}</p>

        <label>
            Description
            <textarea name="description" v-model="form.description"/>
        </label>
        
        <label>
            Status 
            <select v-model="form.status">
                <option value="todo">TO DO</option>
                <option value="in_progress">IN PROGRESS</option>
                <option value="in_review">IN REVIEW</option>
                <option value="done">DONE</option>
            </select>
        </label>

        <label>
            Priority
            <select v-model="form.priority">
                <option value="low">LOW</option>
                <option value="medium">MEDIUM</option>
                <option value="high">HIGH</option>
                <option value="urgent">URGENT</option>
            </select>
        </label>

        <label>
            Assignee
            <select v-model="form.assigneeId">
                <option value="">UNASSIGNED</option>
                <option v-for="(member,index) in members" :key="index" :value="member.id">
                {{ member.name }}
                </option>
            </select>
        </label>

        <label>
            Date
            <input type="date" v-model="form.dueDate">
        </label>
        <p v-if="dueDateError">{{ dueDateError }}</p>
        
            <button type="submit" :disabled="!isValid">Save</button>

            <button type="button" @click="emit('cancel')" >Cancel</button>
       
    </form>
</template>