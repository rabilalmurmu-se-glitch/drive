import type { AxiosError } from "axios";
import api from "../../config/api";
import { handleApiError } from "../../utils/HandleErrors";

export const endpoints = {
  getFilesAndFolders: "/files",
  createFolder: "/files/folder",
  uploadFile: "/files/upload",
};

export const getFilesNfolders = async (
  parentId: string | null = null,
): Promise<{
  success: boolean;
  data?: any;
  message?: any;
  errors?: any;
}> => {
  try {
    const response = await api.get(
      endpoints.getFilesAndFolders + `?parent=${parentId || ""}`,
    );
    return {
      success: true,
      data: response.data,
    };
  } catch (err) {
    const error = err as AxiosError<any>;
    return handleApiError(error);
  }
};

export interface CreateFolderPayload {
  name: string;
  parentId?: string | null;
}

export const createFolder = async (
  payload: CreateFolderPayload,
): Promise<{
  success: boolean;
  data?: any;
  message?: any;
  errors?: any;
}> => {
  try {
    const response = await api.post(endpoints.createFolder, payload);
    return {
      success: true,
      data: response.data,
    };
  } catch (err) {
    const error = err as AxiosError<any>;
    return handleApiError(error);
  }
};

export const uploadFile = async (
  file: File,
  parentId?: string | null,
): Promise<{
  success: boolean;
  data?: any;
  message?: any;
  errors?: any;
}> => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    if (parentId) {
      formData.append("parentId", parentId);
    }
    const response = await api.post(endpoints.uploadFile, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return {
      success: true,
      data: response.data,
    };
  } catch (err) {
    const error = err as AxiosError<any>;
    return handleApiError(error);
  }
};
