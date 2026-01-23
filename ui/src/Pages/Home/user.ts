import type { AxiosError } from "axios";
import api from "../../config/api";
import { handleApiError } from "../../utils/HandleErrors";

const endpoints = {
  getUserProfile: "/users/me",
  updateUserProfile: "/users/me",
};

export const getUserProfile = async (): Promise<{
  success: boolean;
  message?: string;
  data?: any;
  errors?: any;
}> => {
  try {
    const response = await api.get(endpoints.getUserProfile);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return handleApiError(error as AxiosError<any>);
  }
};

export interface UpdateUserProfilePayload {
  username?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  gender?: string;
  dob?: string;
}

export const updateUserProfile = async (payload: UpdateUserProfilePayload) => {
  try {
    const response = await api.patch(endpoints.updateUserProfile, payload);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return handleApiError(error as AxiosError<any>);
  }
};
