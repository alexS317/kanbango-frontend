import * as z from 'zod';
import type { UserResponse } from './user';

export const LoginSchema = z.object({
  email: z.email('Please enter a valid email.'),
  password: z.string('A password with at least 8 characters is required.').min(8),
});
export type LoginRequest = z.output<typeof LoginSchema>;

export const RegisterSchema = z.object({
  name: z.string('Please enter your name.'),
  email: z.email('Please enter a valid email.'),
  password: z.string('A password with at least 8 characters is required.').min(8),
  password_confirmation: z.string('A password with at least 8 characters is required.').min(8),
});
export type RegisterRequest = z.output<typeof RegisterSchema>;

export interface AuthResponse {
  user: UserResponse;
  access_token: string;
  token_type: string;
}
