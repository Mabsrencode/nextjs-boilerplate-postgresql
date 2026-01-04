import { QueryClient } from "@tanstack/react-query";

/**
 * Create a query client for server-side usage
 */
export function createServerQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
      },
    },
  });
}
