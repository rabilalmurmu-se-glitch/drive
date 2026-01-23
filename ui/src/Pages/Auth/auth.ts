import api from "../../config/api";
import { AxiosError } from "axios";
import { handleApiError } from "../../utils/HandleErrors";
import type { NavigateFunction } from "react-router-dom";

const endpoints = {
  login: "/auth/login",
  signup: "/auth/signup",
};

export interface LoginPayload {
  username: string;
  password: string;
}

export const login = async (
  payload: LoginPayload,
): Promise<{
  success: boolean;
  message?: string;
  data?: any;
  errors?: any;
}> => {
  try {
    const response = await api.post(endpoints.login, payload);

    return {
      success: true,
      data: response.data,
    };
  } catch (err) {
    const error = err as AxiosError<any>;
    return handleApiError(error);
  }
};

export interface SignupPayload {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  gender: string;
  dob: string;
}

export const signup = async (
  payload: SignupPayload,
): Promise<{
  success: boolean;
  message?: string;
  data?: any;
  errors?: any;
}> => {
  try {
    const response = await api.post(endpoints.signup, payload);
    return {
      success: true,
      data: response.data,
    };
  } catch (err) {
    const error = err as AxiosError<any>;
    return handleApiError(error);
  }
};

export const logout = (navigate: NavigateFunction) => {
  localStorage.removeItem("token");
  localStorage.removeItem("loggedIn");
  navigate("/login");
};
type errorKeys =
  | "username"
  | "email"
  | "password"
  | "confirmPassword"
  | "firstName"
  | "lastName"
  | "gender"
  | "dob";
export function validateSignupPayload(payload: SignupPayload): {
  valid: boolean;
  errors?: Record<errorKeys, string>;
} {
  const errors: Record<errorKeys, string> | any = {};

  const username = payload.username?.trim();
  const email = payload.email?.trim();
  const password = payload.password;
  const confirmPassword = payload.confirmPassword;
  const firstName = payload.firstName?.trim();
  const lastName = payload.lastName?.trim();
  const gender = payload.gender?.toLowerCase();
  const dob = payload.dob;

  /* --------------------
     Username
  ---------------------*/
  if (!username || username.length < 3) {
    errors.username = "👤 Username must be at least 3 characters long.";
  }

  /* --------------------
     Email
  ---------------------*/
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    errors.email = "📧 Please enter a valid email address.";
  }

  /* --------------------
     Password
  ---------------------*/
  if (!password || password.length < 6) {
    errors.password = "🔒 Password must be at least 6 characters long.";
  }

  if (password && confirmPassword && password !== confirmPassword) {
    errors.confirmPassword = "❌ Passwords do not match.";
  }

  /* --------------------
     First & Last Name
  ---------------------*/
  if (!firstName) {
    errors.firstName = "📝 First name is required.";
  }

  if (!lastName) {
    errors.lastName = "📝 Last name is required.";
  }

  /* --------------------
     Gender
  ---------------------*/
  if (!gender || !["male", "female", "other"].includes(gender)) {
    errors.gender = "⚧️ Gender must be Male, Female, or Other.";
  }

  /* --------------------
     Date of Birth
  ---------------------*/
  if (!dob || isNaN(Date.parse(dob))) {
    errors.dob = "📅 Please enter a valid date of birth.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors: Object.keys(errors).length ? errors : undefined,
  };
}
export type LoginErrorKeys = "username" | "password";
export function validateLoginPayload(payload: LoginPayload): {
  valid: boolean;
  errors?: Record<LoginErrorKeys, string>;
} {
  const errors: Record<string, string> = {};
  const username = payload.username?.trim();
  const password = payload.password;

  /* --------------------
       Username
    ---------------------*/
  if (!username) {
    errors.username = "👤 Username is required.";
  }

  /* --------------------
       Password
    ---------------------*/
  if (!password) {
    errors.password = "🔒 Password is required.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors: Object.keys(errors).length ? errors : undefined,
  };
}
