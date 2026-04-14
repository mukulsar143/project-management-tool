import { apiClient } from "./axios";
import { AuthTokens, LoginPayload, RegisterPayload, User } from "../features/auth/types";

export async function registerUser(payload: RegisterPayload): Promise<User> {
  const response = await apiClient.post<User>("/auth/register/", payload);
  return response.data;
}

export async function loginUser(payload: LoginPayload): Promise<AuthTokens> {
  const response = await apiClient.post<AuthTokens>("/auth/login/", payload);
  return response.data;
}

export async function getCurrentUser(): Promise<User> {
  const response = await apiClient.get<User>("/auth/me/");
  return response.data;
}
