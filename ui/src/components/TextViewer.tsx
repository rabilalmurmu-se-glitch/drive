import React, { useEffect, useState } from "react";
import { marked } from "marked";

type TextViewerProps = {
  url: string;
  fileType?: "txt" | "json" | "md";
};

const TextViewer: React.FC<TextViewerProps> = ({ url, fileType }) => {
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load file");
        return res.text();
      })
      .then((text) => {
        // Pretty-print JSON
        if (fileType === "json") {
          const parsed = JSON.parse(text);
          setContent(JSON.stringify(parsed, null, 2));
        } else {
          setContent(text);
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [url, fileType]);

  if (loading) {
    return <div style={styles.loading}>Loading file...</div>;
  }

  if (error) {
    return <div style={styles.error}>{error}</div>;
  }

  // Markdown rendering
  if (fileType === "md") {
    return (
      <div
        style={styles.markdown}
        dangerouslySetInnerHTML={{ __html: marked.parse(content) }}
      />
    );
  }

  // Text / JSON rendering
  return <pre style={styles.pre}>{content}</pre>;
};

const styles: Record<string, React.CSSProperties> = {
  pre: {
    background: "#0f172a",
    color: "#e5e7eb",
    padding: "16px",
    borderRadius: "8px",
    overflow: "auto",
    maxHeight: "70vh",
    fontSize: "14px",
    lineHeight: 1.5,
  },
  markdown: {
    padding: "16px",
    maxHeight: "70vh",
    overflow: "auto",
  },
  loading: {
    padding: "16px",
    color: "#6b7280",
  },
  error: {
    padding: "16px",
    color: "#ef4444",
  },
};

export default TextViewer;
