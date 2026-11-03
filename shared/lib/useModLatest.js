import { useEffect, useState } from "react";

const listeners = new Set();

export function refreshModLatest() {
  for (const refresh of listeners) refresh();
}

export function useModLatest(fetchModLatest, id) {
  const [result, setResult] = useState({ id: null, info: null });
  const [round, setRound] = useState(0);
  useEffect(() => {
    const refresh = () => setRound((n) => n + 1);
    listeners.add(refresh);
    return () => listeners.delete(refresh);
  }, []);
  useEffect(() => {
    let alive = true;
    if (!id) return undefined;
    fetchModLatest(id)
      .then((info) => alive && setResult({ id, info }))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [fetchModLatest, id, round]);
  const latest = result.id === id ? result.info : null;
  if (!latest) return [];
  return Array.isArray(latest) ? latest : [latest];
}
