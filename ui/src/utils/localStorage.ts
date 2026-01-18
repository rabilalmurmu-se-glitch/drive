export const LocalStorage = {
  setItem: (key: string, value: any) => {
    localStorage.setItem(key, JSON.stringify({ value }));
  },
  getItem: (key: string): string | null => {
    const item = localStorage.getItem(key);
    if (item) {
      const parsed = JSON.parse(item);
      return parsed.value;
    }
    return null;
  },
  removeItem: (key: string) => {
    localStorage.removeItem(key);
  },
  clear: () => {
    localStorage.clear();
  },
};
