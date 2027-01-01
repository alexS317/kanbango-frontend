import type { BoardMemberRole } from '~/constants/BoardMemberRole';

export interface BoardResponse {
  id: number;
  title?: string;
  role: BoardMemberRole;
  created_at: string;
  updated_at: string;
}
