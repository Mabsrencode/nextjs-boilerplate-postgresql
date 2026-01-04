/**
 * Type utilities for the application
 */

/**
 * Make certain properties of a type optional
 */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Make certain properties of a type required
 */
export type RequiredBy<T, K extends keyof T> = T & Required<Pick<T, K>>;

/**
 * Extract the element type of an array
 */
export type ArrayElement<T> = T extends readonly (infer U)[] ? U : never;

/**
 * Make all properties of a type nullable
 */
export type Nullable<T> = { [P in keyof T]: T[P] | null };

/**
 * Pagination result type
 */
export interface PaginatedResult<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasMore: boolean;
  };
}

/**
 * Action result type for server actions
 */
export type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string };
