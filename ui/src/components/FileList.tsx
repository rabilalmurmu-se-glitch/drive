import FileRow from "./FileRow";

interface Props {
  items: any[];
  openMenu: number | null;
  setOpenMenu: (i: number | null) => void;
  onView: (item: any) => void;
  fileIcons: Record<string, React.ReactNode>;
  onOpen: (item: Record<string, any>) => void;
}

const FileList: React.FC<Props> = ({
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
    <>
      {items.map((item, i) => (
        <FileRow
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
    </>
  );
};

export default FileList;
