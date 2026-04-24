export interface FetchState<T> {
  data: T | null;
  status: "init" | "loading" | "error" | "success";
  error: ApiErrorType | null;
  retryFunction?: () => Promise<void> | null;
}
export interface ApiErrorType {
  title: string;
  message: string;
}

export interface TodoType {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}
