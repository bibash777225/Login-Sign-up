import { BASE_URL, endpoints } from "@/constants/endpoints";
import type {  LoginPayload, RegisterPayload } from "@/types/auth.types";
import axios from "axios";

export const API = axios.create({
  baseURL: BASE_URL,
});

export const loginUser = (data: LoginPayload) =>
  API.post(endpoints.login,data);

export const registerUser = (data: RegisterPayload) =>
  API.post(endpoints.register,data);
