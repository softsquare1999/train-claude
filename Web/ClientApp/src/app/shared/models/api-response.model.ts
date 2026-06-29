// Standard envelope returned by every JSON endpoint (mirrors backend Web.Models.ApiResponse<T>).
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string | null;
  errors?: string[] | null;
}
