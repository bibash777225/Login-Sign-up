import {  endpoints } from "@/constants/endpoints";
import type {  LoginPayload, RegisterPayload } from "@/types/auth.types";
import axios from "axios";
import { ENV } from "./env";

export const httpClient = axios.create({
  baseURL: ENV.baseAppUrl,
});

export const loginUser = (data: LoginPayload) =>
  httpClient.post(endpoints.login,data);

export const registerUser = (data: RegisterPayload) =>
  httpClient.post(endpoints.register,data);
