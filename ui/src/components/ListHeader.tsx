import { BiArrowBack } from "react-icons/bi";
import { FaList, FaThLarge } from "react-icons/fa";

interface HeaderBarProps {
  viewType: "list" | "grid";
  setViewType: (v: "list" | "grid") => void;
  openFoldef: string | null;
  handleBack: (id: string) => void;
}

const HeaderBar: React.FC<HeaderBarProps> = ({
  viewType,
  setViewType,
  openFoldef,
  handleBack,
}) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        {openFoldef && (
          <BiArrowBack
            onClick={() => handleBack(openFoldef)}
            className="cursor-pointer text-gray-500"
          />
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setViewType("list")}
          className={`p-2 rounded-lg ${
            viewType === "list"
              ? "text-[rgb(var(--color-accent))]"
              : "text-[rgb(var(--color-text))]"
          }`}
        >
          <FaList />
        </button>

        <button
          onClick={() => setViewType("grid")}
          className={`p-2 rounded-lg ${
            viewType === "grid"
              ? "text-[rgb(var(--color-accent))]"
              : "text-[rgb(var(--color-text))]"
          }`}
        >
          <FaThLarge />
        </button>
      </div>
    </div>
  );
};

export default HeaderBar;
