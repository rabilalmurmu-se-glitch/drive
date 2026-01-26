import React from "react";
import { marked } from "marked";
import { FaTimes } from "react-icons/fa";

type FileItem = {
  name: string;
  url: string; // ✅ already a blob URL
  mimeType: string;
  textContent?: string; // optional (for txt/md/json)
};

type Props = {
  file: FileItem;
  onClose: () => void;
};

const FilePreviewModal: React.FC<Props> = ({ file, onClose }) => {
  const renderPreview = () => {
    // 🖼 Images
    if (file.mimeType.startsWith("image/")) {
      return (
        <img
          src={file.url}
          className="max-h-[70vh] mx-auto rounded-lg"
          alt={file.name}
        />
      );
    }

    // 🎥 MP4
    if (file.mimeType === "video/mp4") {
      return (
        <video
          src={file.url}
          controls
          className="max-h-[70vh] mx-auto rounded-lg"
        />
      );
    }

    // 📄 PDF
    if (file.mimeType === "application/pdf") {
      return (
        <iframe
          src={file.url}
          className="w-full h-[70vh] rounded-lg"
          title={file.name}
        />
      );
    }

    // 🧾 JSON
    if (file.mimeType === "application/json" && file.textContent) {
      return (
        <pre className="bg-black/80 text-green-400 p-4 rounded-lg overflow-auto max-h-[70vh]">
          {JSON.stringify(JSON.parse(file.textContent), null, 2)}
        </pre>
      );
    }

    // 📝 Markdown
    if (
      (file.mimeType === "text/markdown" ||
        file.name.endsWith(".md") ||
        file.name.endsWith(".yaml") ||
        file.mimeType === "text/plain") &&
      file.textContent
    ) {
      return (
        <div
          className="prose max-w-none max-h-[70vh] text-[rgb(var(--color-bg))] overflow-auto"
          dangerouslySetInnerHTML={{
            __html: marked(file.textContent),
          }}
        />
      );
    }

    if (
      (file.mimeType === "text/html" || file.mimeType === "text/css") &&
      file.url
    ) {
      return (
        <pre className="whitespace-pre-wrap bg-black/80 p-4 text-green-400 max-h-[70vh] overflow-auto">
          {file.textContent}
        </pre>
      );
    }

    // 📃 Plain text
    if (file.mimeType === "text/plain" && file.textContent) {
      return (
        <pre className="whitespace-pre-wrap max-h-[70vh] overflow-auto">
          {file.textContent}
        </pre>
      );
    }

    return <p className="text-center">Preview not supported</p>;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-[rgb(var(--color-text))] w-[90%] max-w-4xl rounded-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-[rgb(var(--color-bg))] text-lg truncate">{file.name}</h2>
          <button className="text-[rgb(var(--color-bg))]" onClick={onClose}>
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
