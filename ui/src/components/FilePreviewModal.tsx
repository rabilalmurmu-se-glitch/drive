import React, { useEffect, useState } from "react";
import { marked } from "marked";
import { FaTimes } from "react-icons/fa";
import { API_BASEPATH } from "../config/api";

type FileItem = {
  name: string;
  url: string;
  mimeType: string;
};

type Props = {
  file: FileItem;
  onClose: () => void;
};

const FilePreviewModal: React.FC<Props> = ({ file, onClose }) => {
  const [textContent, setTextContent] = useState("");
  file.url = API_BASEPATH + file?.url;

  useEffect(() => {
    if (!file) return;

    if (
      file.mimeType.startsWith("text") ||
      file.mimeType === "application/json"
    ) {
      fetch(file.url)
        .then((res) => res.text())
        .then(setTextContent);
    }
  }, [file]);

  if (!file) return null;

  const renderPreview = () => {
    /* 🖼 Image */
    if (file.mimeType.startsWith("image")) {
      return <img src={file.url} className="max-h-[70vh] mx-auto" />;
    }

    /* 📄 PDF */
    if (file.mimeType === "application/pdf") {
      return <iframe src={file.url} className="w-full h-[70vh] rounded-lg" />;
    }

    /* 🎥 Video */
    if (file.mimeType.startsWith("video")) {
      return <video src={file.url} controls className="w-full max-h-[70vh]" />;
    }

    /* 📝 Markdown */
    if (file.name.endsWith(".md")) {
      return (
        <div
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: marked(textContent) }}
        />
      );
    }

    /* 🧾 Text / JSON */
    if (
      file.mimeType.startsWith("text") ||
      file.mimeType === "application/json"
    ) {
      return (
        <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-auto max-h-[70vh]">
          {file.mimeType === "application/json"
            ? JSON.stringify(JSON.parse(textContent), null, 2)
            : textContent}
        </pre>
      );
    }

    /* ⬇ Fallback */
    return (
      <a href={file.url} download className="text-blue-500 underline">
        Download file
      </a>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-[rgb(var(--color-surface))] w-[90%] max-w-4xl rounded-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg">{file.name}</h2>
          <button onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        {/* Content */}
        {renderPreview()}
      </div>
    </div>
  );
};

export default FilePreviewModal;
