type UserAPIRole = 'employee' | 'manager'

// biome-ignore lint/correctness/noUnusedVariables: ignore
type UserAPIResponse = {
  token: string
  user: {
    id: string
    name: string
    email: string
    role: UserAPIRole
  }
}
