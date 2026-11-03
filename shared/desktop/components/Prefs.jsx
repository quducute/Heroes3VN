import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  initialPrefs,
  loadPrefs,
  saveFontSize,
  savePins,
  saveSteps,
  subscribePrefs,
} from "@app/lib/prefs.js";
import {
  DEFAULT_FONT_SIZE,
  validFontSize as validFont,
} from "../../data/settings.js";
import {
  cleanPins,
  togglePin as toggle,
  unpinAll as unpin,
} from "../../lib/pins.js";
import { cleanSteps, clearSteps, toggleStep } from "../../lib/steps.js";

const PrefsContext = createContext({
  fontSize: DEFAULT_FONT_SIZE,
  pins: [],
  steps: [],
  setFontSize: async () => {},
  resetFontSize: () => {},
  togglePin: () => {},
  unpinAll: () => {},
  toggleStep: () => {},
  clearSteps: () => {},
});

export const usePrefs = () => useContext(PrefsContext);

function store(ref, setState, save, next) {
  ref.current = next;
  setState(next);
  save(next).catch(() => {});
}

export function PrefsProvider({ initial, children }) {
  const [start] = useState(() => initial ?? initialPrefs());
  const [fontSize, setFont] = useState(() => validFont(start.fontSize));
  const [pins, setPins] = useState(() => cleanPins(start.pins));
  const [steps, setSteps] = useState(() => cleanSteps(start.steps));
  const latestPins = useRef(pins);
  const latestSteps = useRef(steps);
  const loaded = Boolean(initial);

  useEffect(() => {
    const apply = (p) => {
      setFont(validFont(p.fontSize));
      latestPins.current = cleanPins(p.pins);
      setPins(latestPins.current);
      latestSteps.current = cleanSteps(p.steps);
      setSteps(latestSteps.current);
    };
    let live = true;
    if (!loaded)
      loadPrefs()
        .then((p) => live && apply(p))
        .catch(() => {});
    const unsubscribe = subscribePrefs(apply);
    return () => {
      live = false;
      unsubscribe();
    };
  }, [loaded]);

  const value = useMemo(
    () => ({
      fontSize,
      pins,
      steps,
      setFontSize: async (next) => {
        setFont(validFont(next));
        await saveFontSize(validFont(next));
      },
      resetFontSize: () => setFont(DEFAULT_FONT_SIZE),
      togglePin: (id) =>
        store(latestPins, setPins, savePins, toggle(latestPins.current, id)),
      unpinAll: (prefix) =>
        store(latestPins, setPins, savePins, unpin(latestPins.current, prefix)),
      toggleStep: (id) =>
        store(
          latestSteps,
          setSteps,
          saveSteps,
          toggleStep(latestSteps.current, id),
        ),
      clearSteps: (ids) =>
        store(
          latestSteps,
          setSteps,
          saveSteps,
          clearSteps(latestSteps.current, ids),
        ),
    }),
    [fontSize, pins, steps],
  );

  return (
    <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>
  );
}
