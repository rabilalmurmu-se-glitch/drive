import type React from "react";
import { API_BASEPATH } from "../config/api";
import { LocalStorage } from "./localStorage";

export const openFile = async (
  id: string,
  setUrl: React.Dispatch<any>,
  settextContent: React.Dispatch<any>,
) => {
  const token = LocalStorage.getItem("token");

  const res = await fetch(`${API_BASEPATH}/files/preview/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    alert("Not authorized or file missing");
    return;
  }

  const TYPES = [
    "application/octet-stream",
    "application/json",
    "text/plain",
    "text/html",
    "text/css",
  ];
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  console.log("BLOB_TYPE", blob.type);
  const textContent = TYPES.includes(blob.type) ? await blob.text() : undefined;
  settextContent(textContent);
  setUrl(url);
};
