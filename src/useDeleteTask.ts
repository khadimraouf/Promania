import type Task 

function deleteTask(id: Task['id']): void {
  if (!window.confirm('Delete this task?')) return

  const task = projectTasks.value.find((t) => t.id === id)
  if (task) task.deleted = true
}