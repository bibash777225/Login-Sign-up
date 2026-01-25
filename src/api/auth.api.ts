import { endpoints } from "@/constants/endpoints";
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
} from "@/types/auth.types";
import axios from "axios";
import { ENV } from "./env";

export const httpClient = axios.create({
  baseURL: ENV.baseAppUrl,
  withCredentials:true
});

export const loginUser = (data: LoginPayload) =>
  httpClient.post(endpoints.login, data);

export const registerUser = (data: RegisterPayload) =>
  httpClient.post(endpoints.register, data);

export const getCurrentUser = () => httpClient.get<AuthResponse>(endpoints.me);

export const getSingleId = (id: string | number) =>
  httpClient.get<AuthResponse>(endpoints.getById(id));
