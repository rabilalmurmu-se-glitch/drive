import React, { useEffect, useState } from "react";
import FilePreviewModal from "../../components/FilePreviewModal";
import UploadFileModal from "../../components/UploadFileModal";
import WaveLoader from "../../components/Loader";

import { getFilesNfolders } from "./list";
import { openFile } from "../../utils/openFile";

import { VscFileMedia, VscFilePdf, VscFileZip, VscJson } from "react-icons/vsc";
import { FiFileText } from "react-icons/fi";
import { PiVideoFill } from "react-icons/pi";
import FileList from "../../components/FileList";
import HeaderBar from "../../components/ListHeader";
import FloatingActionButton from "../../components/FlotingActionButton";
import FileGrid from "../../components/FileGrid";
import { useLocation, useSearchParams } from "react-router-dom";
import CreateFolderModal from "../../components/CreateFolder";
import { handleFolderStack } from "../../utils/handleFolderStack";
import { LocalStorage } from "../../utils/localStorage";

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
  const location = useLocation();
  const [queryParams, setQueryParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [filesNFolders, setFilesNFolders] = useState<any[]>([]);
  const [viewType, setViewType] = useState<"list" | "grid">("list");

  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [fabOpen, setFabOpen] = useState(false);

  const [previewFile, setPreviewFile] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<any>(null);
  const [textContent, setTextContent] = useState<any>(null);

  const [isUploading, setIsUploading] = useState(false);
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);

  const [openFoldef, setOpenFolder] = useState<string | null>(
    queryParams.get("folder"),
  );
  const loadFilesNfolders = async (
    id: string | null = null,
    isRequired = false,
  ) => {
    const parent = isRequired ? id : queryParams.get("folder") || id;
    setIsLoading(true);
    const response = await getFilesNfolders(parent, location.pathname);

    if (response.success) {
      setFilesNFolders(response.data?.data || []);
    }

    setIsLoading(false);
  };

  useEffect(() => {
    loadFilesNfolders();
  }, [location.pathname]);

  useEffect(() => {
    const closeFab = () => setFabOpen(false);
    if (fabOpen) window.addEventListener("click", closeFab);

    return () => window.removeEventListener("click", closeFab);
  }, [fabOpen]);

  const handleViewFile = (item: any) => {
    if (!item?.fileUrl) {
      setOpenMenu(null);
      return;
    }
    openFile(item._id, setPreviewFile, setTextContent);
    setSelectedFile(item);
    setOpenMenu(null);
  };

  const openFolder = (item: Record<string, any>) => {
    if (item?.fileUrl) {
      setOpenMenu(null);
      return;
    }
    handleFolderStack(item._id, "push", setQueryParams, (id) =>
      loadFilesNfolders(id),
    );

    setOpenFolder(item._id);
  };
  const handleBack = (folder: string) => {
    handleFolderStack(folder as string, "pop", setQueryParams, (id) => {
      loadFilesNfolders(id, true);
      setOpenFolder(id);
    });
  };

  useEffect(() => {
    return () => LocalStorage.setItem("folderStack", []);
  }, []);

  return (
    <div className="space-y-6 relative">
      {/* Header */}
      <HeaderBar
        openFoldef={openFoldef}
        handleBack={handleBack}
        viewType={viewType}
        setViewType={setViewType}
      />

      {/* Content */}
      {viewType === "list" && (
        <FileList
          items={filesNFolders}
          openMenu={openMenu}
          setOpenMenu={setOpenMenu}
          onView={handleViewFile}
          onOpen={openFolder}
          fileIcons={fileIcons}
        />
      )}

      {viewType === "grid" && (
        <FileGrid
          items={filesNFolders}
          openMenu={openMenu}
          setOpenMenu={setOpenMenu}
          onView={handleViewFile}
          onOpen={openFolder}
          fileIcons={fileIcons}
        />
      )}

      {/* Preview */}
      {previewFile && selectedFile && (
        <FilePreviewModal
          file={{
            url: previewFile,
            mimeType: selectedFile.mimeType,
            name: selectedFile.name,
            textContent,
          }}
          onClose={() => setPreviewFile(null)}
        />
      )}

      {/* Upload Modal */}
      {isUploading && (
        <UploadFileModal
          parent={queryParams.get("folder")}
          onClose={() => {
            setIsUploading(false);
            loadFilesNfolders(queryParams.get("folder"), true);
          }}
        />
      )}
      {isCreatingFolder && (
        <CreateFolderModal
          parent={queryParams.get("folder")}
          onClose={() => {
            setIsCreatingFolder(false);
            loadFilesNfolders(queryParams.get("folder"), true);
          }}
        />
      )}

      {/* Loader */}
      {isLoading && (
        <div className="absolute top-0 inset-0 flex items-center justify-center">
          <WaveLoader />
        </div>
      )}

      {/* FAB */}
      <FloatingActionButton
        open={fabOpen}
        setOpen={setFabOpen}
        onUpload={() => setIsUploading(true)}
        onCteate={() => setIsCreatingFolder(true)}
      />
    </div>
  );
};

export default ListPage;
