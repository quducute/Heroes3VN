import { refreshModLatest } from "@shared/lib/useModLatest.js";
import { clearModCache } from "./update";

export function getCacheSize() {
  return 0;
}

export function clearCache() {
  clearModCache();
  refreshModLatest();
  return 0;
}
