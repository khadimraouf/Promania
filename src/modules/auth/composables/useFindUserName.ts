import type { User } from '../types/user.interface'
import { users } from '../api/seedUsers'

export function useFindUserName(assigneeId: string | null) {
  const user = users.find((u) => u.id === assigneeId)
  return user?.name ?? 'unknownman'
}
