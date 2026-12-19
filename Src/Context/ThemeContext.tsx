import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type ThemePreference = "light" | "system" | "dark" | "oled";

type ThemeContextValue = {
  preference: ThemePreference;
  resolvedTheme: "light" | "dark" | "oled";
  setPreference: (preference: ThemePreference) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getStoredPreference(): ThemePreference {
  const stored = window.localStorage.getItem("boutique-theme");
  return stored === "light" || stored === "dark" || stored === "oled" || stored === "system"
    ? stored
    : "system";
}

function getSystemTheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] =
    useState<ThemePreference>(getStoredPreference);
  const [systemTheme, setSystemTheme] = useState<"light" | "dark">(getSystemTheme);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemTheme(media.matches ? "dark" : "light");
    media.addEventListener("change", update);
    const updateFromStorage = (event: StorageEvent) => {
      if (event.key !== "boutique-theme") return;
      const next = event.newValue;
      if (next === "light" || next === "dark" || next === "oled" || next === "system") {
        setPreferenceState(next);
      }
    };
    window.addEventListener("storage", updateFromStorage);
    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener("storage", updateFromStorage);
    };
  }, []);

  const resolvedTheme =
    preference === "oled"
      ? "oled"
      : preference === "dark"
        ? "dark"
        : preference === "light"
          ? "light"
          : systemTheme;

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
    document.documentElement.style.colorScheme =
      resolvedTheme === "light" ? "light" : "dark";
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      resolvedTheme === "oled"
        ? "#000000"
        : resolvedTheme === "dark"
          ? "#171715"
          : "#fffdfa",
    );
  }, [resolvedTheme]);

  function setPreference(nextPreference: ThemePreference) {
    setPreferenceState(nextPreference);
    window.localStorage.setItem("boutique-theme", nextPreference);
  }

  return (
    <ThemeContext.Provider
      value={{ preference, resolvedTheme, setPreference }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return context;
}
