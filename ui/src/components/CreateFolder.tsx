import React, { useState } from "react";
import { FaTimes, FaFolderPlus } from "react-icons/fa";
import { toast } from "sonner";
import StretchLoader from "./Loader";
import { createFolder } from "../Pages/Home/list";

export interface CreateFolderModalProps {
  onClose: () => void;
  parent: string | null;
}

const CreateFolderModal: React.FC<CreateFolderModalProps> = ({
  onClose,
  parent,
}) => {
  const [folderName, setFolderName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreateFolder = async () => {
    if (!folderName.trim()) {
      toast.error("📁 Folder name is required");
      return;
    }

    try {
      setLoading(true);
      const result = await createFolder({ name: folderName.trim(), parent });

      if (result.success) {
        toast.success(`${result.data.message}`);
        onClose();
      }
    } catch (error) {
      toast.error("🙄 Something unexpected happened!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-[rgb(var(--color-text))] w-[90%] max-w-md rounded-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-[rgb(var(--color-bg))] text-lg">
            Create new folder
          </h2>
          <button
            className="text-[rgb(var(--color-bg))] hover:opacity-70"
            onClick={onClose}
          >
            <FaTimes />
          </button>
        </div>

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-[rgb(var(--color-bg))/10] flex items-center justify-center">
            <FaFolderPlus className="text-3xl text-[rgb(var(--color-accent))]" />
          </div>
        </div>

        {/* Input */}
        <div className="space-y-2">
          <label className="text-sm text-[rgb(var(--color-muted))]">
            Folder name
          </label>
          <input
            type="text"
            value={folderName}
            autoFocus
            onChange={(e) => setFolderName(e.target.value)}
            placeholder="New folder"
            className="
              w-full px-4 py-2 rounded-lg
              bg-[rgb(var(--color-bg))/10]
              text-[rgb(var(--color-bg))]
              outline-none
              focus:ring-2 focus:ring-[rgb(var(--color-accent))]
            "
            onKeyDown={(e) => {
              if (e.key === "Enter") handleCreateFolder();
            }}
          />
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 mt-8">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm bg-[rgb(var(--color-bg))/10] text-[rgb(var(--color-bg))]"
          >
            Cancel
          </button>

          <button
            onClick={handleCreateFolder}
            disabled={loading}
            className="
              px-5 py-2 rounded-lg text-sm font-medium
              bg-[rgb(var(--color-bg))]
              text-[rgb(var(--color-text))]
              disabled:opacity-50
            "
          >
            {loading ? <StretchLoader /> : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateFolderModal;
