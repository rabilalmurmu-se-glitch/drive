import { FileItem } from "../models/Files&Folder.js";
import mongoose from "mongoose";

/* ---------------------------
   Create Folder
---------------------------- */
export const createFolderService = async ({ name, owner, parent = null }) => {
  if (!name) {
    throw new Error("Folder name is required");
  }

  return await FileItem.create({
    name,
    type: "folder",
    owner,
    parent,
  });
};

/* ---------------------------
   Upload File
---------------------------- */
export const createFileService = async ({
  name,
  owner,
  parent = null,
  size,
  mimeType,
  fileUrl,
}) => {
  if (!name || !fileUrl) {
    throw new Error("File name and file URL are required");
  }

  return await FileItem.create({
    name,
    type: "file",
    owner,
    parent,
    size,
    mimeType,
    fileUrl,
  });
};

/* ---------------------------
   Get Files & Folders
---------------------------- */
export const getFilesService = async ({ owner, parent = null }) => {
  return await FileItem.find({
    owner,
    parent,
    isDeleted: false,
  }).sort({ type: -1, createdAt: -1 });
};

/* ---------------------------
   Get Single Item
---------------------------- */
export const getFileByIdService = async (id, owner) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid file ID");
  }

  const file = await FileItem.findOne({
    _id: id,
    owner,
    isDeleted: false,
  });

  if (!file) {
    throw new Error("File not found");
  }

  return file;
};

/* ---------------------------
   Rename File / Folder
---------------------------- */
export const renameFileService = async ({ fileId, owner, name }) => {
  if (!name) {
    throw new Error("Name is required");
  }

  const file = await FileItem.findOneAndUpdate(
    { _id: fileId, owner, isDeleted: false },
    { name },
    { new: true },
  );

  if (!file) {
    throw new Error("File not found");
  }

  return file;
};

/* ---------------------------
   Move File / Folder
---------------------------- */
export const moveFileService = async ({ fileId, owner, parent }) => {
  return await FileItem.findOneAndUpdate(
    { _id: fileId, owner, isDeleted: false },
    { parent },
    { new: true },
  );
};

/* ---------------------------
   Soft Delete
---------------------------- */
export const deleteFileService = async ({ fileId, owner }) => {
  const file = await FileItem.findOneAndUpdate(
    { _id: fileId, owner, isDeleted: false },
    {
      isDeleted: true,
      deletedAt: new Date(),
    },
    { new: true },
  );

  if (!file) {
    throw new Error("File not found");
  }

  return file;
};

/* ---------------------------
   STAR / UNSTAR
---------------------------- */
export const toggleStarService = async ({ fileId, userId }) => {
  const file = await FileItem.findOne({
    _id: fileId,
    isDeleted: false,
  });

  if (!file) {
    throw new Error("File not found");
  }

  const isStarred = file.starredBy.includes(userId);

  await FileItem.findByIdAndUpdate(fileId, {
    [isStarred ? "$pull" : "$addToSet"]: {
      starredBy: userId,
    },
  });

  return {
    starred: !isStarred,
  };
};

/* ---------------------------
   Get Starred Files
---------------------------- */
export const getStarredFilesService = async (userId) => {
  return await FileItem.find({
    starredBy: userId,
    isDeleted: false,
  }).sort({ updatedAt: -1 });
};

/* ---------------------------
   SHARE / UNSHARE
---------------------------- */
export const toggleShareService = async ({ fileId, userId }) => {
  const file = await FileItem.findOne({
    _id: fileId,
    isDeleted: false,
  });

  if (!file) {
    throw new Error("File not found");
  }

  const isShared = file.sharedWith.includes(userId);

  await FileItem.findByIdAndUpdate(fileId, {
    [isShared ? "$pull" : "$addToSet"]: {
      sharedWith: userId,
    },
  });

  return {
    shared: !isShared,
  };
};

/* ---------------------------
   Get shared Files
---------------------------- */
export const getSharedFilesService = async (userId) => {
  return await FileItem.find({
    starredBy: userId,
    isDeleted: false,
  }).sort({ updatedAt: -1 });
};
