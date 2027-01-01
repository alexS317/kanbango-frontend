import type { BoardResponse } from './board';
import type { UserResponse } from './user';

export interface TaskResponse {
  id: number;
  board?: Partial<BoardResponse>;
  created_by?: UserResponse;
  assigned_to?: UserResponse;
  title?: string;
  description?: string;
  due_date?: string;
  status?: {
    id: number;
    name?: string;
    color?: string;
  };
  created_at: string;
  updated_at: string;
}
