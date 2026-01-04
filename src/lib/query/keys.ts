/**
 * Query keys factory for consistent and type-safe query keys
 * 
 * Usage:
 * - queryKeys.users.all - All users queries
 * - queryKeys.users.lists() - All user list queries
 * - queryKeys.users.list(filters) - Specific filtered list
 * - queryKeys.users.details() - All user detail queries
 * - queryKeys.users.detail(id) - Specific user detail
 */
export const queryKeys = {
  // Users
  users: {
    all: ["users"] as const,
    lists: () => [...queryKeys.users.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.users.lists(), filters] as const,
    details: () => [...queryKeys.users.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.users.details(), id] as const,
  },

  // Auth
  auth: {
    all: ["auth"] as const,
    session: () => [...queryKeys.auth.all, "session"] as const,
  },

  // Add more query key factories here as your app grows
  // Example:
  // posts: {
  //   all: ["posts"] as const,
  //   lists: () => [...queryKeys.posts.all, "list"] as const,
  //   list: (filters?: Record<string, unknown>) =>
  //     [...queryKeys.posts.lists(), filters] as const,
  //   details: () => [...queryKeys.posts.all, "detail"] as const,
  //   detail: (id: string) => [...queryKeys.posts.details(), id] as const,
  // },
};
