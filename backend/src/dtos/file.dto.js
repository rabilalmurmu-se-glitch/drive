import { z } from "zod";

/* ----------------------------
   Create Folder
----------------------------- */
export const CreateFolderDTO = z.object({
  name: z.string().min(1, "📁 Folder name is required"),
  parent: z.string().optional().nullable(),
});

/* ----------------------------
   Upload File
----------------------------- */
export const UploadFileDTO = z.object({
  parent: z.string().optional().nullable(),
});

/* ----------------------------
   Rename File / Folder
----------------------------- */
export const RenameFileDTO = z.object({
  name: z.string().min(1, "✏️ Name is required"),
});

/* ----------------------------
   Move File / Folder
----------------------------- */
export const MoveFileDTO = z.object({
  parent: z.string().nullable(),
});

/* ----------------------------
   Params DTO
----------------------------- */
export const FileIdParamDTO = z.object({
  id: z.string().min(1, "❌ Invalid file id"),
  userid: z.string().optional(),
});
