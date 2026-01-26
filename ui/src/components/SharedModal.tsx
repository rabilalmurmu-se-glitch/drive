import React, { useEffect, useState } from "react";
import { FaTimes, FaUserPlus } from "react-icons/fa";
import { searchUserByEmail } from "../Pages/Home/user";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShare: (userId: string) => void;
}

const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  onShare,
}) => {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setUsers([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        // 🔁 Replace with your real API
        const result = await searchUserByEmail(query);
        console.log(">>>>>>>>>>>>>>>", result);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[rgb(var(--color-border))]">
          <h2 className="text-base font-semibold text-[rgb(var(--color-text))]">
            Share file
          </h2>
          <button
            onClick={onClose}
            className="text-[rgb(var(--color-muted))] hover:text-[rgb(var(--color-text))]"
          >
            <FaTimes />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by username"
            className="
              w-full px-4 py-2 rounded-xl
              bg-[rgb(var(--color-bg))]
              border border-[rgb(var(--color-border))]
              text-[rgb(var(--color-text))]
              placeholder:text-[rgb(var(--color-muted))]
              focus:outline-none
              focus:ring-2 focus:ring-[rgb(var(--color-primary))]/40
            "
          />

          <div className="max-h-64 overflow-y-auto space-y-1">
            {loading && (
              <p className="text-sm text-[rgb(var(--color-muted))] px-1">
                Searching…
              </p>
            )}

            {!loading && query && users.length === 0 && (
              <p className="text-sm text-[rgb(var(--color-muted))] px-1">
                No users found
              </p>
            )}

            {users.map((user) => (
              <div
                key={user._id}
                className="
                  flex items-center justify-between
                  px-3 py-2 rounded-xl
                  hover:bg-[rgb(var(--color-border))]/40
                "
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[rgb(var(--color-text))] truncate">
                    {user.username}
                  </p>
                  {user.email && (
                    <p className="text-xs text-[rgb(var(--color-muted))] truncate">
                      {user.email}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => onShare(user._id)}
                  className="
                    flex items-center gap-2
                    px-3 py-1.5 rounded-lg text-sm
                    text-[rgb(var(--color-primary))]
                    bg-[rgb(var(--color-primary))]/10
                    hover:bg-[rgb(var(--color-primary))]/20
                  "
                >
                  <FaUserPlus />
                  Share
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end px-5 py-4 border-t border-[rgb(var(--color-border))]">
          <button
            onClick={onClose}
            className="
              px-4 py-2 text-sm rounded-xl
              text-[rgb(var(--color-muted))]
              hover:bg-[rgb(var(--color-border))]/40
            "
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;
