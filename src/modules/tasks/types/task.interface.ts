import type {TaskStatus} from "../types/types" 
import type {TaskPriority} from "../types/types" 
import type { Subtask } from "./subtask.interface"

export interface Task {
    id: number
    projectId: string
    title: string
    description: string
    status: TaskStatus
    priority: TaskPriority
    assigneeId: string | null
    createdBy?: string
    createdAt?: string
    dueDate: string | number | Date
    deleted?: boolean
    subtasks?: Subtask[]
}