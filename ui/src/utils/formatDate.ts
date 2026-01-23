const formatDateForInput = (date?: string) => {
  if (!date) return "";

  const parsed = new Date(date);
  if (isNaN(parsed.getTime())) return "";

  return parsed.toISOString().split("T")[0];
};
export default formatDateForInput;