export type ApiResponse<T> = {
  data: T;
  error: null;
} | {
  data: null;
  error: string;
};

export type PaginatedResponse<T> = ApiResponse<T> & {
  total: number;
  page: number;
  pageSize: number;
};
