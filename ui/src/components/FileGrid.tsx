import FileCard from "./FileCard";

interface FileGridProps {
  items: any[];
  openMenu: number | null;
  setOpenMenu: (i: number | null) => void;
  onView: (item: any) => void;
  fileIcons: Record<string, React.ReactNode>;
  onOpen: (item: Record<string, any>) => void;
}

const FileGrid: React.FC<FileGridProps> = ({
  items,
  openMenu,
  setOpenMenu,
  onView,
  fileIcons,
  onOpen,
}) => {
  if (!items || items.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500">
        No files or folders here
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, i) => (
        <FileCard
          key={i}
          item={item}
          open={openMenu === i}
          onToggle={() => setOpenMenu(openMenu === i ? null : i)}
          onView={() => {
            onView(item);
            onOpen(item);
          }}
          icon={fileIcons[item.mimeType]}
        />
      ))}
    </div>
  );
};

export default FileGrid;
