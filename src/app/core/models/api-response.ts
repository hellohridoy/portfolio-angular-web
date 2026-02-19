export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  timestamp?: string;
  errors?: { [key: string]: string[] };
}
