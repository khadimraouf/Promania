<script setup lang="ts">

import { computed, ref } from 'vue';
import type { Task } from './modules/tasks/types/task.interface';
import RenameInput from './RenameInput.vue';

const props = defineProps<{ task: Task }>()
const editingId = ref<string>()
const draft = ref('')

function startRename(id: string, title: string): void {
  editingId.value = id
  draft.value = title 
}

function saveRename(): void {
  const title = draft.value.trim()
  if (!title || !editingId.value) return
  emit('rename', editingId.value, title)// TODO: emit "rename" with the subtask id and the new title
  editingId.value = undefined// TODO: stop editing
}

const total = computed(() => props.task.subtasks?.length ?? 0) 

const doneCount = computed(() => props.task.subtasks?.filter((subtask) => subtask.done ).length ?? 0)

const emit = defineEmits<{
  toggle: [subtaskId: string]
  add: [title: string]
  remove: [subtaskId: string]
  rename: [subtackId: string, title: string]
}>()

const newTitle = ref('')

function onAdd(): void {
    const title = newTitle.value.trim()
    if (!title) return
    emit("add", title)
    newTitle.value = ''
}

</script>

<template>
    <div>
        <p>{{ task.description || 'Nothing to say' }}</p>
        <p>{{ doneCount }}/{{ total }}</p>
        <ul>
        <li v-for="subtask in task.subtasks" :key="subtask.id">
            <template v-if="editingId === subtask.id">
            <RenameInput v-model="draft" @keyup.enter="saveRename" />
            <button type="button" @click="saveRename">Save</button>
            <button type="button" @click="editingId = undefined">Cancel</button>
            </template>

            <template v-else>
            <input type="checkbox" :checked="subtask.done" @change="emit('toggle', subtask.id)" />
            {{ subtask.title }}
            <button type="button" @click="emit('remove', subtask.id)">Delete</button>
            <button type="button" @click="startRename(subtask.id, subtask.title)">Rename</button>
            </template>
        </li>
        </ul>
        <form @submit.prevent="onAdd">
            <input v-model="newTitle" />
            <button type="submit">Add</button>
        </form>
    </div>
</template>

