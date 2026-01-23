import React, { useState } from "react";
import {
  FaList,
  FaThLarge,
  FaFolder,
  FaFileAlt,
  FaEllipsisV,
  FaEye,
  FaShareAlt,
  FaTrash,
  FaPlus,
  FaCamera,
  FaFolderPlus,
  FaUpload,
} from "react-icons/fa";
import { getFilesNfolders } from "./list";
import { VscFileMedia, VscFilePdf, VscFileZip, VscJson } from "react-icons/vsc";
import { FiFileText } from "react-icons/fi";
import { PiVideoFill } from "react-icons/pi";

const fileIcons = {
  "application/json": (
    <VscJson className="text-3xl text-[rgb(var(--color-muted))]" />
  ),
  "application/pdf": (
    <VscFilePdf className="text-3xl text-[rgb(var(--color-muted))]" />
  ),
  "image/jpeg": (
    <VscFileMedia className="text-3xl text-[rgb(var(--color-muted))]" />
  ),
  "image/png": (
    <VscFileMedia className="text-3xl text-[rgb(var(--color-muted))]" />
  ),
  "text/plain": (
    <FiFileText className="text-3xl text-[rgb(var(--color-muted))]" />
  ),
  "application/zip": (
    <VscFileZip className="text-3xl text-[rgb(var(--color-muted))]" />
  ),
  "video/mp4": (
    <PiVideoFill className="text-3xl text-[rgb(var(--color-muted))]" />
  ),
};

const ListPage: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [fabOpen, setFabOpen] = useState(false);
  const [filesNFolders, setFilesNFolders] = useState<any[]>([]);
  const [viewType, setViewType] = useState<"list" | "grid">("list");
  const [previewFile, setPreviewFile] = useState<any | null>(null);


  const loadFilesNfolders = async () => {
    const response = await getFilesNfolders();
    console.log("File&Folders", response.data);
    if (response.success) {
      setFilesNFolders(response.data?.data || []);
    }
  };

  React.useEffect(() => {
    loadFilesNfolders();
    const close = () => setFabOpen(false);
    if (fabOpen) {
      window.addEventListener("click", close);
    }
    return () => window.removeEventListener("click", close);
  }, [fabOpen]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-[rgb(var(--color-text))]">
          Files & Folders
        </h1>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewType("list")}
            className={`p-2 cursor-pointer rounded-lg bg-[rgb(var(--color-${viewType === "list" ? "accent" : "text"}))]/10 text-[rgb(var(--color-${viewType === "list" ? "accent" : "text"}))]`}
          >
            <FaList />
          </button>
          <button
            onClick={() => setViewType("grid")}
            className={`p-2 cursor-pointer rounded-lg bg-[rgb(var(--color-${viewType === "grid" ? "accent" : "text"}))]/10 text-[rgb(var(--color-${viewType === "grid" ? "accent" : "text"}))]`}
          >
            <FaThLarge />
          </button>
        </div>
      </div>

      {/* LIST VIEW */}
      {viewType === "list" && (
        <div>
          {filesNFolders?.map((item, i) => (
            <div
              key={i}
              className="
              relative flex items-center justify-between px-6 py-4
              border-b border-[rgb(var(--color-border))]
              hover:bg-[rgb(var(--color-accent))]/5
            "
            >
              <div className="flex cursor-pointer items-center gap-4">
                {item.type === "folder" ? (
                  <FaFolder className="text-3xl text-[rgb(var(--color-accent))]" />
                ) : (
                  fileIcons[item.mimeType as keyof typeof fileIcons] || (
                    <FaFileAlt className="text-3xl text-[rgb(var(--color-muted))]" />
                  )
                )}

                <div>
                  <p className="font-medium text-[rgb(var(--color-text))]">
                    {item.name}
                  </p>
                  <p className="text-sm text-[rgb(var(--color-muted))]">
                    {item.type === "folder" ? "Folder" : item.size}
                  </p>
                </div>
              </div>

              {/* Menu Button */}
              <button
                onClick={() => setOpenMenu(openMenu === i ? null : i)}
                className="text-[rgb(var(--color-muted))] cursor-pointer hover:text-[rgb(var(--color-text))]"
              >
                <FaEllipsisV />
              </button>

              {/* Dropdown */}
              {openMenu === i && (
                <div
                  className="
                  absolute right-6 top-14 z-10 w-44
                  bg-[rgb(var(--color-surface))]
                  border border-[rgb(var(--color-border))]
                  rounded-xl shadow-lg
                "
                >
                  <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-[rgb(var(--color-accent))]/10 text-[rgb(var(--color-text))]">
                    <FaEye /> View
                  </button>

                  <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-[rgb(var(--color-accent))]/10 text-[rgb(var(--color-text))]">
                    <FaShareAlt /> Share with others
                  </button>

                  <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-red-500/10 text-red-500">
                    <FaTrash /> Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* GRID VIEW */}
      {viewType === "grid" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filesNFolders.map((item, i) => (
            <div
              key={i}
              className="
              relative border border-[rgb(var(--color-border))]
              rounded-2xl p-6 hover:shadow-md transition
            "
            >
              <div className="flex cursor-pointer items-center justify-between">
                {item.type === "folder" ? (
                  <FaFolder className="text-4xl text-[rgb(var(--color-accent))]" />
                ) : (
                  <FaFileAlt className="text-4xl text-[rgb(var(--color-muted))]" />
                )}

                <button
                  onClick={() => setOpenMenu(openMenu === i ? null : i)}
                  className="text-[rgb(var(--color-muted))] cursor-pointer hover:text-[rgb(var(--color-text))]"
                >
                  <FaEllipsisV />
                </button>
              </div>

              <div className="mt-4">
                <p className="font-semibold text-[rgb(var(--color-text))] truncate">
                  {item.name}
                </p>
                <p className="text-sm text-[rgb(var(--color-muted))]">
                  {item.type === "folder" ? "Folder" : item.size}
                </p>
              </div>

              {/* Dropdown */}
              {openMenu === i && (
                <div
                  className="
                  absolute right-4 top-14 z-10 w-44
                  bg-[rgb(var(--color-surface))]
                  border border-[rgb(var(--color-border))]
                  rounded-xl shadow-lg
                "
                >
                  <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-[rgb(var(--color-accent))]/10 text-[rgb(var(--color-text))]">
                    <FaEye /> View
                  </button>

                  <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-[rgb(var(--color-accent))]/10 text-[rgb(var(--color-text))]">
                    <FaShareAlt /> Share with others
                  </button>

                  <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-red-500/10 text-red-500">
                    <FaTrash /> Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {/* Menu */}
        {fabOpen && (
          <div
            className="
        mb-3 w-48
        bg-[rgb(var(--color-surface))]
        border border-[rgb(var(--color-border))]
        rounded-2xl shadow-xl
        overflow-hidden
      "
          >
            <button className="w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-[rgb(var(--color-accent))]/10 text-[rgb(var(--color-text))]">
              <FaUpload />
              Upload files
            </button>

            <button className="w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-[rgb(var(--color-accent))]/10 text-[rgb(var(--color-text))]">
              <FaFolderPlus />
              Create folder
            </button>

            <button className="w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-[rgb(var(--color-accent))]/10 text-[rgb(var(--color-text))]">
              <FaCamera />
              Scan
            </button>
          </div>
        )}

        {/* FAB Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setFabOpen(!fabOpen);
          }}
          className="
      w-20 h-10 rounded-2xl
      bg-[rgb(var(--color-accent))]
      text-white text-xl
      flex items-center justify-center
      shadow-lg hover:shadow-xl
      transition cursor-pointer
    "
        >
          <FaPlus
            className={`transition-transform ${fabOpen ? "rotate-45" : ""}`}
          />
        </button>
      </div>
    </div>
  );
};

export default ListPage;
