import React from "react";
import {
  FaStar,
  FaClock,
  FaUserFriends,
  FaTrash,
  FaFolderOpen,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Sidebar: React.FC = () => {
  return (
    <aside
      className="
        w-56 flex flex-col
        bg-[rgb(var(--color-surface))]
        border-r border-[rgb(var(--color-border))]
      "
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-[rgb(var(--color-border))]">
        <h1 className="text-lg font-bold text-[rgb(var(--color-text))]">
          My Drive
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {/* All Files */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "flex items-center gap-3 px-3 py-2 rounded-lg text-[rgb(var(--color-text))] bg-[rgb(var(--color-accent))]/10"
              : "flex items-center gap-3 px-3 py-2 rounded-lg text-[rgb(var(--color-text))] hover:bg-[rgb(var(--color-accent))]/10"
          }
        >
          <FaFolderOpen />
          All Files
        </NavLink>

        <NavLink
          to="/starred"
          className={({ isActive }) =>
            isActive
              ? "flex items-center gap-3 px-3 py-2 rounded-lg text-[rgb(var(--color-text))] bg-[rgb(var(--color-accent))]/10"
              : "flex items-center gap-3 px-3 py-2 rounded-lg text-[rgb(var(--color-text))] hover:bg-[rgb(var(--color-accent))]/10"
          }
        >
          <FaStar />
          Starred
        </NavLink>

        <NavLink
          to="/recent"
          className={({ isActive }) =>
            isActive
              ? "flex items-center gap-3 px-3 py-2 rounded-lg text-[rgb(var(--color-text))] bg-[rgb(var(--color-accent))]/10"
              : "flex items-center gap-3 px-3 py-2 rounded-lg text-[rgb(var(--color-text))] hover:bg-[rgb(var(--color-accent))]/10"
          }
        >
          <FaClock />
          Recent
        </NavLink>

        <NavLink
          to="/shared"
          className={({ isActive }) =>
            isActive
              ? "flex items-center gap-3 px-3 py-2 rounded-lg text-[rgb(var(--color-text))] bg-[rgb(var(--color-accent))]/10"
              : "flex items-center gap-3 px-3 py-2 rounded-lg text-[rgb(var(--color-text))] hover:bg-[rgb(var(--color-accent))]/10"
          }
        >
          <FaUserFriends />
          Shared with me
        </NavLink>

        <NavLink
          to="/bin"
          className={({ isActive }) =>
            isActive
              ? "flex items-center gap-3 px-3 py-2 rounded-lg text-[rgb(var(--color-text))] bg-[rgb(var(--color-accent))]/10"
              : "flex items-center gap-3 px-3 py-2 rounded-lg text-[rgb(var(--color-text))] hover:bg-[rgb(var(--color-accent))]/10"
          }
        >
          <FaTrash />
          Bin
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
