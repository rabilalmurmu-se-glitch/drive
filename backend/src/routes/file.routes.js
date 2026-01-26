import express from "express";
import multer from "multer";

import {
  createFolder,
  uploadFile,
  getFiles,
  getFileById,
  renameFile,
  moveFile,
  deleteFile,
  toggleStar,
  getStarredFiles,
  getFilePreviewById,
  toggleShared,
  getSharedFiles,
} from "../controllers/file.controller.js";

import {
  CreateFolderDTO,
  UploadFileDTO,
  RenameFileDTO,
  MoveFileDTO,
  FileIdParamDTO,
} from "../dtos/file.dto.js";
import { validate } from "../middlewares/validate.middleware.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/folder", protect, validate(CreateFolderDTO), createFolder);

router.post(
  "/upload",
  protect,
  upload.single("file"),
  validate(UploadFileDTO),
  uploadFile,
);

router.get("/", protect, getFiles);
router.get("/starred", protect, getStarredFiles);
router.get("/shared", protect, getSharedFiles);

router.get("/:id", protect, validate(FileIdParamDTO, "params"), getFileById);
router.get("/preview/:id", protect, getFilePreviewById);

router.patch(
  "/:id/rename",
  protect,
  validate(FileIdParamDTO, "params"),
  validate(RenameFileDTO),
  renameFile,
);

router.patch(
  "/:id/move",
  protect,
  validate(FileIdParamDTO, "params"),
  validate(MoveFileDTO),
  moveFile,
);

router.patch(
  "/:id/star",
  protect,
  validate(FileIdParamDTO, "params"),
  toggleStar,
);

router.delete("/:id", protect, validate(FileIdParamDTO, "params"), deleteFile);

router.patch(
  "/:id/share/:userid",
  protect,
  validate(FileIdParamDTO, "params"),
  toggleShared,
);
/**
 * @swagger
 * tags:
 *   name: Files
 *   description: File & Folder management APIs
 */

/**
 * @swagger
 * /files/folder:
 *   post:
 *     tags: [Files]
 *     summary: Create a new folder
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateFolder'
 *     responses:
 *       201:
 *         description: Folder created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 *       400:
 *         description: Validation error
 */

/**
 * @swagger
 * /files/upload:
 *   post:
 *     tags: [Files]
 *     summary: Upload a file
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *               parent:
 *                 type: string
 *     responses:
 *       201:
 *         description: File uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 */

/**
 * @swagger
 * /files:
 *   get:
 *     tags: [Files]
 *     summary: Get files and folders
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: parent
 *         schema:
 *           type: string
 *         description: Parent folder ID
 *     responses:
 *       200:
 *         description: List of files and folders
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 */

/**
 * @swagger
 * /files/{id}:
 *   get:
 *     tags: [Files]
 *     summary: Get file or folder by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: File details
 *       404:
 *         description: File not found
 */

/**
 * @swagger
 * /files/preview/{id}:
 *   get:
 *     tags: [Files]
 *     summary: Get file preview by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: File details
 *       404:
 *         description: File not found
 */

/**
 * @swagger
 * /files/{id}/rename:
 *   patch:
 *     tags: [Files]
 *     summary: Rename file or folder
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Rename'
 *     responses:
 *       200:
 *         description: Renamed successfully
 */

/**
 * @swagger
 * /files/{id}/move:
 *   patch:
 *     tags: [Files]
 *     summary: Move file or folder
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Move'
 *     responses:
 *       200:
 *         description: Moved successfully
 */

/**
 * @swagger
 * /files/{id}/star:
 *   patch:
 *     tags: [Files]
 *     summary: Star or unstar a file
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Star status updated
 */

/**
 * @swagger
 * /files/starred:
 *   get:
 *     tags: [Files]
 *     summary: Get starred files
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Starred files list
 */

/**
 * @swagger
 * /files/{id}/share/{userid}:
 *   patch:
 *     tags: [Files]
 *     summary: Share or revok a file
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Star status updated
 */

/**
 * @swagger
 * /files/shared:
 *   get:
 *     tags: [Files]
 *     summary: Get starred files
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Starred files list
 */

/**
 * @swagger
 * /files/{id}:
 *   delete:
 *     tags: [Files]
 *     summary: Delete file or folder
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Deleted successfully
 *       404:
 *         description: File not found
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     File:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 64fa12ab34cd56ef78901234
 *         name:
 *           type: string
 *           example: resume.pdf
 *         type:
 *           type: string
 *           enum: [file, folder]
 *         mimeType:
 *           type: string
 *           example: application/pdf
 *         size:
 *           type: number
 *           example: 245760
 *         path:
 *           type: string
 *           example: uploads/resume.pdf
 *         parent:
 *           type: string
 *           nullable: true
 *         isStarred:
 *           type: boolean
 *           example: false
 *         owner:
 *           type: string
 *           example: 64fauser123
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     CreateFolder:
 *       type: object
 *       required: [name]
 *       properties:
 *         name:
 *           type: string
 *           example: Projects
 *         parent:
 *           type: string
 *           nullable: true
 *
 *     Rename:
 *       type: object
 *       required: [name]
 *       properties:
 *         name:
 *           type: string
 *           example: New Folder Name
 *
 *     Move:
 *       type: object
 *       required: [parent]
 *       properties:
 *         parent:
 *           type: string
 *           nullable: true
 *
 *     ApiResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *         message:
 *           type: string
 *         data:
 *           oneOf:
 *             - $ref: '#/components/schemas/File'
 *             - type: array
 *               items:
 *                 $ref: '#/components/schemas/File'
 */

export default router;
