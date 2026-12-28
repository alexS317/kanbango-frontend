/* eslint-disable @typescript-eslint/no-unused-vars */
import * as z from 'zod';
import type { UserResponse } from './user';

export const LoginSchema = z.object({
  email: z.email('Please enter a valid email.'),
  password: z.string('Password with at least 8 characters is required.').min(8),
});
export type LoginRequest = z.output<typeof LoginSchema>;

const RegisterSchema = z.object();
export type RegisterRequest = z.output<typeof RegisterSchema>;

export interface AuthResponse {
  user: UserResponse;
  access_token: string;
  token_type: string;
}
