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
} from "react-icons/fa";

const ListPage: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  const items = [
    { name: "Projects", type: "folder" },
    { name: "Designs", type: "folder" },
    { name: "resume.pdf", type: "file", size: "240 KB" },
    { name: "invoice.xlsx", type: "file", size: "120 KB" },
    { name: "notes.txt", type: "file", size: "12 KB" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-[rgb(var(--color-text))]">
          Files & Folders
        </h1>

        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg bg-[rgb(var(--color-accent))]/10 text-[rgb(var(--color-accent))]">
            <FaList />
          </button>
          <button className="p-2 rounded-lg hover:bg-[rgb(var(--color-accent))]/10 text-[rgb(var(--color-text))]">
            <FaThLarge />
          </button>
        </div>
      </div>

      {/* LIST VIEW */}
      <div>
        {items.map((item, i) => (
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
                <FaFileAlt className="text-3xl text-[rgb(var(--color-muted))]" />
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

      {/* GRID VIEW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, i) => (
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
    </div>
  );
};

export default ListPage;
