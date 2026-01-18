import type { AxiosError } from "axios";

export const handleApiError = (
  error: AxiosError<any>,
): { success: boolean; message: string; errors?: any } => {
  if (!error.response) {
    return {
      success: false,
      message: "Network error. Please check your internet connection.",
    };
  }

  const { message, errors } = error.response.data || {};

  return {
    success: false,
    message: message || "Something went wrong",
    errors: errors || null,
  };
};
