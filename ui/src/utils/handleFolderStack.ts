import { LocalStorage } from "./localStorage";

type Action = "push" | "pop";

export const handleFolderStack = (
  id: string | null,
  action: Action,
  setQueryParams: (params: Record<string, string>) => void,
  cb: (id: string | null) => void,
) => {
  const stack: string[] | any = LocalStorage.getItem("folderStack") || [];

  if (action === "push" && id) {
    // prevent duplicate push
    if (stack[stack.length - 1] !== id) {
      stack.push(id);
    }

    LocalStorage.setItem("folderStack", stack);
    setQueryParams({ folder: id });
    cb(id);
    return;
  }

  if (action === "pop") {
    stack.pop(); // 🔑 real stack behavior
    LocalStorage.setItem("folderStack", stack);

    const parent = stack.length ? stack[stack.length - 1] : null;

    if (parent) {
      setQueryParams({ folder: parent });
    } else {
      setQueryParams({});
    }

    cb(parent);
  }
};
