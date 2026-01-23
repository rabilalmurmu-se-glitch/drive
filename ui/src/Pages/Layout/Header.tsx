import React, { useEffect, useRef, useState } from "react";
import { FaSun, FaMoon, FaUser, FaSignOutAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../Auth/auth";

const themes = ["light","amoled"] as const;

const Header: React.FC = () => {
  const navigate = useNavigate();
  const [themeIndex, setThemeIndex] = useState(0);
  const [openProfile, setOpenProfile] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const theme = themes[themeIndex];
    if (theme === "light") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", theme);
    }
  }, [themeIndex]);

  // Close popup on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setOpenProfile(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className="
        relative h-16 flex items-center justify-between px-6
        bg-[rgb(var(--color-surface))]
        border-b border-[rgb(var(--color-border))]
      "
    >
      <h2 className="text-lg font-semibold text-[rgb(var(--color-text))]">
        Overview
      </h2>

      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button
          onClick={() => setThemeIndex((i) => (i + 1) % themes.length)}
          className="
            w-9 h-9 rounded-full
            flex items-center justify-center
            border border-[rgb(var(--color-border))]
            text-[rgb(var(--color-text))]
            hover:bg-[rgb(var(--color-accent))]/10
            transition
          "
        >
          {themes[themeIndex] === "light" && <FaSun />}
          {themes[themeIndex] === "amoled" && <FaMoon />}
        </button>

        {/* Avatar */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setOpenProfile((v) => !v)}
            className="
              w-9 h-9 rounded-full
              bg-[rgb(var(--color-accent))]/20
              flex items-center justify-center
              text-[rgb(var(--color-accent))]
              font-semibold
            "
          >
            U
          </button>

          {/* Profile Popup */}
          {openProfile && (
            <div
              className="
                absolute right-0 mt-3 w-56 z-20
                bg-[rgb(var(--color-surface))]
                border border-[rgb(var(--color-border))]
                rounded-xl shadow-lg
              "
            >
              {/* User Info */}
              <div className="px-4 py-3 border-b border-[rgb(var(--color-border))]">
                <p className="font-medium text-[rgb(var(--color-text))]">
                  Username
                </p>
                <p className="text-sm text-[rgb(var(--color-muted))]">
                  user@email.com
                </p>
              </div>

              {/* Actions */}
              <Link to={"/profile"}>
                <button
                  className="
                  w-full flex items-center gap-3 px-4 py-3
                  text-sm text-[rgb(var(--color-text))]
                  hover:bg-[rgb(var(--color-accent))]/10
                "
                >
                  <FaUser />
                  View Profile
                </button>
              </Link>

              <button
                onClick={() => logout(navigate)}
                className="
                  w-full flex items-center gap-3 px-4 py-3
                  text-sm text-red-500
                  hover:bg-red-500/10
                "
              >
                <FaSignOutAlt />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
