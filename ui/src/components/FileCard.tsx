import { FaFolder, FaFileAlt, FaEllipsisV } from "react-icons/fa";
import FileActionsMenu from "./FileActionMenu";

interface FileCardProps {
  item: any;
  open: boolean;
  onToggle: () => void;
  onView: () => void;
  icon?: React.ReactNode;
}

const FileCard: React.FC<FileCardProps> = ({
  item,
  open,
  onToggle,
  onView,
  icon,
}) => {
  return (
    <div className="relative border border-[rgb(var(--color-border))] rounded-2xl p-6 hover:shadow-md transition">
      <div className="flex items-center justify-between">
        {item.type === "folder" ? (
          <FaFolder className="text-4xl text-[rgb(var(--color-accent))]" />
        ) : (
          icon || (
            <FaFileAlt className="text-4xl text-[rgb(var(--color-muted))]" />
          )
        )}

        <button onClick={onToggle} className="text-[rgb(var(--color-muted))]">
          <FaEllipsisV />
        </button>
      </div>

      <div onClick={onView} className="mt-4 cursor-pointer">
        <p className="font-semibold text-[rgb(var(--color-muted))] truncate">
          {item.name}
        </p>
        <p className="text-sm text-[rgb(var(--color-muted))]">
          {item.type === "folder" ? "Folder" : item.size}
        </p>
      </div>

      {open && (
        <FileActionsMenu isFolder={item.type === "folder"} onView={onView} />
      )}
    </div>
  );
};

export default FileCard;
