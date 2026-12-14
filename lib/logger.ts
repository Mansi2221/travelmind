type Level = "debug" | "info" | "warn" | "error";
const RANK: Record<Level, number> = { debug: 0, info: 1, warn: 2, error: 3 };
const MIN: Level = process.env.NODE_ENV === "production" ? "info" : "debug";

export const logger = {
  debug: (msg: string, data?: unknown) => RANK.debug >= RANK[MIN] && console.log(`[DEBUG] ${msg}`, data ?? ""),
  info: (msg: string, data?: unknown) => RANK.info >= RANK[MIN] && console.log(`[INFO] ${msg}`, data ?? ""),
  warn: (msg: string, data?: unknown) => RANK.warn >= RANK[MIN] && console.warn(`[WARN] ${msg}`, data ?? ""),
  error: (msg: string, data?: unknown) => console.error(`[ERROR] ${msg}`, data ?? ""),
};
