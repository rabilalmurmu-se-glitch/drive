import { FaFolder, FaFileAlt, FaEllipsisV } from "react-icons/fa";
import FileActionsMenu from "./FileActionMenu";

interface Props {
  item: any;
  open: boolean;
  onToggle: () => void;
  onView: () => void;
  icon?: React.ReactNode;
}

const FileRow: React.FC<Props> = ({ item, open, onToggle, onView, icon }) => {
  return (
    <div className="relative flex items-center justify-between px-6 py-4 border-b border-[rgb(var(--color-muted))] hover:bg-[rgb(var(--color-accent))]/5">
      <div onClick={onView} className="flex cursor-pointer items-center gap-4">
        {item.type === "folder" ? (
          <FaFolder className="text-3xl text-[rgb(var(--color-accent))]" />
        ) : (
          icon || (
            <FaFileAlt className="text-3xl text-[rgb(var(--color-muted))]" />
          )
        )}

        <div>
          <p className="font-medium text-[rgb(var(--color-muted))]">
            {item.name}
          </p>
          <p className="text-sm text-[rgb(var(--color-muted))]">
            {item.type === "folder" ? "Folder" : item.size}
          </p>
        </div>
      </div>

      <button onClick={onToggle}>
        <FaEllipsisV />
      </button>

      {open && (
        <FileActionsMenu item={item} isFolder={item.type === "folder"} onView={onView} />
      )}
    </div>
  );
};

export default FileRow;
