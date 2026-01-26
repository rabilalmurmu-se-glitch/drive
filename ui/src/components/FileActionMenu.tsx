import { FaEye, FaShareAlt, FaTrash } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";
import { starUnstarFile } from "../Pages/Home/list";
import { toast } from "sonner";
import { LocalStorage } from "../utils/localStorage";
import { useState } from "react";
import ShareModal from "./SharedModal";

interface Props {
  isFolder: boolean;
  onView: () => void;
  item: Record<string, any>;
}
const handleStarUnstarFile = async (id: string) => {
  try {
    const result = await starUnstarFile(id);
    console.log(result);
    if (result.success) {
      toast.success(result.data.message);
    }
  } catch (error) {
    toast.error(`🙄 Failed to star`);
  }
};

const FileActionsMenu: React.FC<Props> = ({ isFolder, onView, item }) => {
  const user: any = LocalStorage.getItem("user");
  const isStarred = item?.starredBy?.includes(user?.id);
  const [openShare, setOpenShare] = useState(false);

  const handleShare = async (userId: string) => {
    try {
      // 🔁 replace with your API

      toast.success("File shared successfully");
      setOpenShare(false);
    } catch (err) {
      toast.error("Failed to share file");
    }
  };
  return (
    <div className="absolute right-4 top-14 z-10 w-44 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-xl shadow-lg">
      <button
        onClick={onView}
        className="w-full text-[rgb(var(--color-muted))] flex items-center gap-3 px-4 py-2 text-sm hover:bg-[rgb(var(--color-accent))]/10"
      >
        <FaEye /> {isFolder ? "Open" : "View"}
      </button>
      {!isFolder && (
        <button
          onClick={() => setOpenShare(true)}
          className="w-full text-[rgb(var(--color-muted))] flex items-center gap-3 px-4 py-2 text-sm hover:bg-[rgb(var(--color-accent))]/10"
        >
          <FaShareAlt /> Share
        </button>
      )}

      <button
        onClick={() => handleStarUnstarFile(item._id)}
        className="w-full text-[rgb(var(--color-muted))] flex items-center gap-3 px-4 py-2 text-sm hover:bg-[rgb(var(--color-accent))]/10"
      >
        <FaStar /> {isStarred ? "Remove from star" : "Add to starred"}
      </button>

      <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-red-500/10 text-red-500">
        <FaTrash /> Delete
      </button>

      <ShareModal
        isOpen={openShare}
        onClose={() => setOpenShare(false)}
        onShare={handleShare}
      />
    </div>
  );
};

export default FileActionsMenu;
