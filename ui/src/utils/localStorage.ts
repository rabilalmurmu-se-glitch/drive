export const LocalStorage = {
  setItem: (key: string, value: any) => {
    sessionStorage.setItem(key, JSON.stringify({ value }));
  },
  getItem: (key: string): string | null => {
    const item = sessionStorage.getItem(key);
    if (item) {
      const parsed = JSON.parse(item);
      return parsed.value as any;
    }
    return null;
  },
  removeItem: (key: string) => {
    sessionStorage.removeItem(key);
  },
  clear: () => {
    sessionStorage.clear();
  },
};
