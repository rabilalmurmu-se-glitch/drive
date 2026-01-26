import type { AxiosError } from "axios";
import api from "../../config/api";
import { handleApiError } from "../../utils/HandleErrors";

export const endpoints = {
  getFilesAndFolders: "/files",
  createFolder: "/files/folder",
  uploadFile: "/files/upload",
  getStarredFilesFolders: "/files/starred",
  getSharedFilesFolders: "/files/shared",
  getRecentFilesFolders: "/files/recent",
  starUnstarFile: (id: string) => `/files/${id}/star`,
  sharedFile: (fileId: string, userid: string) =>
    `/files/${fileId}/share/${userid}`,
};

export const getFilesNfolders = async (
  parentId: string | null = null,
  path: string,
): Promise<{
  success: boolean;
  data?: any;
  message?: any;
  errors?: any;
}> => {
  try {
    const response = await api.get(getAPIPAth(path, parentId));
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
  parent?: string | null;
}

export const starUnstarFile = async (
  id: string,
): Promise<{
  success: boolean;
  data?: any;
  message?: any;
  errors?: any;
}> => {
  try {
    const response = await api.patch(endpoints.starUnstarFile(id), {});
    return {
      success: true,
      data: response.data,
    };
  } catch (err) {
    const error = err as AxiosError<any>;
    return handleApiError(error);
  }
};

export const sharedFile = async (id: string, userid: string) => {
  try {
    const response = await api.patch(endpoints.sharedFile(id, userid), {});
    return {
      success: true,
      data: response.data,
    };
  } catch (err) {
    const error = err as AxiosError<any>;
    return handleApiError(error);
  }
};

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
      formData.append("parent", parentId);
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

function getAPIPAth(path: string, parentId: string | null = null) {
  switch (path) {
    case "/shared":
      return endpoints.getSharedFilesFolders;
    case "/recent":
      return endpoints.getRecentFilesFolders;
    case "/starred":
      return endpoints.getStarredFilesFolders;
    default:
      return endpoints.getFilesAndFolders + `?parent=${parentId || ""}`;
  }
}
