"use client";

import { useSession } from "@/lib/auth/client";

/**
 * Hook to get the current authentication state
 */
export function useAuth() {
  const { data: session, isPending, error } = useSession();

  return {
    user: session?.user ?? null,
    session: session?.session ?? null,
    isAuthenticated: !!session?.user,
    isLoading: isPending,
    error,
  };
}
