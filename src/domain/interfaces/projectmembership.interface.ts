import type {ProjectRole} from "../types/types" 

export interface ProjectMembership { //can this be splitted into the exisiting Project + User
    id: string
    projectId: string
    userId: string
    role: ProjectRole
}