import type {TaskStatus} from "../types/types" 
import type {TaskPriority} from "../types/types" 

export interface Task {
    id: string
    projectId: string
    title: string
    description: string
    status: TaskStatus
    priority: TaskPriority
    assigneeId: string | null
    createdBy: string
    createdAt: string
    dueDate: string | null
}