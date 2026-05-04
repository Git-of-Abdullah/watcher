import fs from "fs";
import path from "path";

const STORE_FILE = path.join(process.cwd(), "seen_jobs.json");

/**
 * Load seen job IDs from disk.
 * @returns {Set<string>}
 */
export function loadSeenIds() {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, "utf-8");
      const arr = JSON.parse(raw);
      return new Set(arr);
    }
  } catch {
    // ignore corrupt file
  }
  return new Set();
}

/**
 * Save seen job IDs to disk.
 * @param {Set<string>} ids
 */
export function saveSeenIds(ids) {
  fs.writeFileSync(STORE_FILE, JSON.stringify([...ids]), "utf-8");
}
