import { FaPlus, FaUpload, FaFolderPlus } from "react-icons/fa";

interface Props {
  open: boolean;
  setOpen: (v: boolean) => void;
  onUpload: () => void;
  onCteate: () => void;
}

const FloatingActionButton: React.FC<Props> = ({
  open,
  onCteate,
  setOpen,
  onUpload,
}) => {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-3 flex p-4 flex-col w-48 bg-[rgb(var(--color-text))] rounded-2xl shadow-xl">
          <button
            onClick={onUpload}
            className="flex py-2 cursor-pointer items-center gap-2 text-[rgb(var(--color-bg))]"
          >
            <FaUpload /> Upload files
          </button>
          <button
            onClick={onCteate}
            className="flex py-2 text-[rgb(var(--color-bg))] cursor-pointer items-center gap-2"
          >
            <FaFolderPlus /> Create folder
          </button>
          {/* <button className="flex py-2 cursor-pointer items-center gap-2">
            <FaCamera /> Scan
          </button> */}
        </div>
      )}

      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        className="w-20 h-10 rounded-2xl bg-[rgb(var(--color-accent))] text-white flex items-center justify-center"
      >
        <FaPlus className={open ? "rotate-45" : ""} />
      </button>
    </div>
  );
};

export default FloatingActionButton;
