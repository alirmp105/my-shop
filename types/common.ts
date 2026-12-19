/**
 * Application-level types shared by the client and server.
 *
 * These types describe serialized application data, not Mongoose documents.
 * Database-specific types belong in the model/repository layer.
 */

/** Serialized identifier returned by the API. */
export type Id = string;

/**
 * Numeric monetary value used by the application.
 * Keep the currency and smallest-unit convention consistent across the app.
 */
export type Money = number;

/** Date serialized as an ISO 8601 string in API responses. */
export type ISODateString = string;

/** Parameters accepted by list endpoints that support pagination. */
export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

/** Standard paginated API payload. */
export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

/** Successful API response. */
export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  message?: string;
}

/** Validation errors keyed by field name. */
export type ApiFieldErrors = Record<string, string[] | undefined>;

/** Failed API response. */
export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: ApiFieldErrors;
  error?: string;
  code?: string;
}

/** Discriminated union; narrow it with the success property. */
export type ApiResponse<T> =
  | ApiSuccessResponse<T>
  | ApiErrorResponse;