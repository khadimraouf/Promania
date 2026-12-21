import type { ProjectMembership } from '../modules/projects/types/projectmembership.interface'

export const memberships: ProjectMembership[] = [
  { id: '111', projectId: '11', userId: '1', role: 'manager' },
  { id: '222', projectId: '11', userId: '2', role: 'member' },
  { id: '333', projectId: '22', userId: '3', role: 'member' },
  { id: '444', projectId: '22', userId: '4', role: 'manager' },
  { id: '555', projectId: '22', userId: '1', role: 'member' },
]
