import React, { useRef, useState } from "react";
import { FaTimes, FaUpload, FaTrash } from "react-icons/fa";
import { uploadFile } from "../Pages/Home/list";
import { toast } from "sonner";
import StretchLoader from "./Loader";

export interface UploadFileModalProps {
  onClose: () => void;
  parent: string | null;
}

const UploadFileModal: React.FC<UploadFileModalProps> = ({
  onClose,
  parent,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleFiles = (newFiles: FileList | null) => {
    if (!newFiles) return;
    setFiles((prev) => [...prev, ...Array.from(newFiles)]);
  };

  const handleFileUpload = async () => {
    try {
      setLoading(true);
      const result = await uploadFile(files[0], parent);
      if (result.success) {
        toast.success(`😊 ${result.data.message}`);
        onClose();
      }
    } catch (error) {
      toast.error("🙄 Something unexpected happen!");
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
        className="bg-[rgb(var(--color-text))] w-[90%] max-w-3xl rounded-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-[rgb(var(--color-bg))] text-lg">
            Upload files
          </h2>
          <button
            className="text-[rgb(var(--color-bg))] hover:opacity-70"
            onClick={onClose}
          >
            <FaTimes />
          </button>
        </div>

        {/* Drop Zone */}
        <div
          className={`
            border-2 border-dashed rounded-xl p-10 text-center cursor-pointer
            transition
            ${
              dragOver
                ? "border-[rgb(var(--color-accent))] bg-[rgb(var(--color-bg))/10]"
                : "border-[rgb(var(--color-muted))]"
            }
          `}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            handleFiles(e.dataTransfer.files);
          }}
        >
          <FaUpload className="mx-auto mb-4 text-3xl text-[rgb(var(--color-accent))]" />

          <p className="text-[rgb(var(--color-bg))] font-medium">
            Drag & drop files here
          </p>
          <p className="text-sm text-[rgb(var(--color-muted))] mt-1">
            or click to browse from your device
          </p>

          <input
            ref={inputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>

        {/* File List */}
        {files.length > 0 && (
          <div className="mt-6 space-y-3 max-h-52 overflow-auto">
            {files.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg bg-[rgb(var(--color-bg))/10]"
              >
                <div className="truncate">
                  <p className="text-sm text-[rgb(var(--color-bg))] truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-[rgb(var(--color-muted))]">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>

                <button
                  onClick={() =>
                    setFiles((prev) => prev.filter((_, i) => i !== index))
                  }
                  className="text-red-400 hover:text-red-500"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm bg-[rgb(var(--color-bg))/10] text-[rgb(var(--color-bg))]"
          >
            Cancel
          </button>

          <button
            disabled={files.length === 0}
            className="px-5 py-2 rounded-lg text-sm font-medium
              bg-[rgb(var(--color-bg))]
              text-[rgb(var(--color-text))]
              disabled:opacity-50"
            onClick={handleFileUpload}
          >
            {loading ? (
              <>
                <StretchLoader />
              </>
            ) : (
              "Upload"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadFileModal;
