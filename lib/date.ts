const pad = (n: number) => String(n).padStart(2, "0");

/** Local calendar day as YYYY-MM-DD (not UTC, so it is right in India). */
export const toKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const todayKey = () => toKey(new Date());

const parse = (key: string) => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const shiftKey = (key: string, days: number) => {
  const date = parse(key);
  date.setDate(date.getDate() + days);
  return toKey(date);
};

export const formatKey = (key: string) =>
  parse(key).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
