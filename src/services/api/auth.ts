import client from "./client";
import { AuthCredentials, AuthResponse } from "../../types";

export const login = async (
  credentials: AuthCredentials
): Promise<AuthResponse> => {
  const { data } = await client.post<AuthResponse>("/auth/login", credentials);
  return data;
};

export const logout = async (): Promise<void> => {
  await client.post("/auth/logout");
};
