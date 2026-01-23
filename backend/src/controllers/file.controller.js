import {
  createFolderService,
  createFileService,
  getFilesService,
  getFileByIdService,
  renameFileService,
  moveFileService,
  deleteFileService,
  toggleStarService,
  getStarredFilesService,
} from "../services/file.service.js";

/* ---------------------------
   Create Folder
---------------------------- */
export const createFolder = async (req, res, next) => {
  try {
    const result = await createFolderService({
      name: req.body.name,
      parent: req.body.parent || null,
      owner: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "📁 Folder created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/* ---------------------------
   Upload File
---------------------------- */
export const uploadFile = async (req, res, next) => {
  try {
    const file = req.file;

    const result = await createFileService({
      name: file.originalname,
      owner: req.user.id,
      parent: req.body.parent || null,
      size: file.size,
      mimeType: file.mimetype,
      fileUrl: file.path,
    });

    res.status(201).json({
      success: true,
      message: "📄 File uploaded successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/* ---------------------------
   Get Files & Folders
---------------------------- */
export const getFiles = async (req, res, next) => {
  try {
    const result = await getFilesService({
      owner: req.user.id,
      parent: req.query.parent || null,
    });

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/* ---------------------------
   Get Single File
---------------------------- */
export const getFileById = async (req, res, next) => {
  try {
    const result = await getFileByIdService(req.params.id, req.user.id);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/* ---------------------------
   Rename File / Folder
---------------------------- */
export const renameFile = async (req, res, next) => {
  try {
    const result = await renameFileService({
      fileId: req.params.id,
      owner: req.user.id,
      name: req.body.name,
    });

    res.status(200).json({
      success: true,
      message: "✏️ Renamed successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/* ---------------------------
   Move File / Folder
---------------------------- */
export const moveFile = async (req, res, next) => {
  try {
    const result = await moveFileService({
      fileId: req.params.id,
      owner: req.user.id,
      parent: req.body.parent || null,
    });

    res.status(200).json({
      success: true,
      message: "📂 Moved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/* ---------------------------
   Delete File / Folder
---------------------------- */
export const deleteFile = async (req, res, next) => {
  try {
    await deleteFileService({
      fileId: req.params.id,
      owner: req.user.id,
    });

    res.status(200).json({
      success: true,
      message: "🗑️ Deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

/* ---------------------------
   Star / Unstar File
---------------------------- */
export const toggleStar = async (req, res, next) => {
  try {
    const result = await toggleStarService({
      fileId: req.params.id,
      userId: req.user.id,
    });

    res.status(200).json({
      success: true,
      message: result.starred
        ? "⭐ Added to starred"
        : "⭐ Removed from starred",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/* ---------------------------
   Get Starred Files
---------------------------- */
export const getStarredFiles = async (req, res, next) => {
  try {
    const result = await getStarredFilesService(req.user.id);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
