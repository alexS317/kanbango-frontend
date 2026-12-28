import type { BoardResponse } from './board';
import type { UserResponse } from './user';

export interface UserTaskResponse {
  id: number;
  board: Partial<BoardResponse>;
  created_by: UserResponse;
  assigned_to: UserResponse;
  title: string;
  description: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface BoardTaskResponse {
  id: number;
  created_by: UserResponse;
  assigned_to: UserResponse;
  title: string;
  description: string;
  status: {
    id: number;
    name: string;
  };
  created_at: string;
  updated_at: string;
}
