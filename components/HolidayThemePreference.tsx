"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const preferenceKey = "gea-holiday-theme";

const HolidayTheme = createContext({
  enabled: false,
  ready: false,
  setEnabled: (_enabled: boolean) => {},
});

export function HolidayThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      setPreference(window.localStorage.getItem(preferenceKey) !== "off");
    } catch {
      setPreference(true);
    }

    function syncPreference(event: StorageEvent) {
      if (event.key === preferenceKey || event.key === null) {
        setPreference(event.newValue !== "off");
      }
    }

    window.addEventListener("storage", syncPreference);
    return () => window.removeEventListener("storage", syncPreference);
  }, []);

  function setEnabled(enabled: boolean) {
    setPreference(enabled);
    try {
      window.localStorage.setItem(preferenceKey, enabled ? "on" : "off");
    } catch {
      // The switch still works for this visit if browser storage is unavailable.
    }
  }

  return (
    <HolidayTheme.Provider value={{ enabled: preference === true, ready: preference !== null, setEnabled }}>
      {children}
    </HolidayTheme.Provider>
  );
}

export function useHolidayTheme() {
  return useContext(HolidayTheme);
}

export function HolidayThemeSwitch() {
  const { enabled, ready, setEnabled } = useHolidayTheme();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      disabled={!ready}
      onClick={() => setEnabled(!enabled)}
      className="group inline-flex min-h-11 items-center gap-2 rounded px-2 text-sm font-semibold text-forestdeep hover:bg-forest/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forestdeep"
    >
      Holiday theme
      <span aria-hidden="true" className="relative h-5 w-9 rounded-full border border-forestdeep bg-white group-aria-checked:bg-forestdeep">
        <span className="absolute left-0.5 top-0.5 h-3.5 w-3.5 rounded-full bg-forestdeep group-aria-checked:translate-x-4 group-aria-checked:bg-white" />
      </span>
    </button>
  );
}

export function ApplicationHolidayGreeting() {
  const { enabled } = useHolidayTheme();
  if (!enabled) return null;

  return (
    <p className="mb-4 w-fit rounded-full border border-[#d8ad5c] bg-[#732f36] px-4 py-2 text-sm font-semibold text-[#fff2d1]">
      Happy holidays
    </p>
  );
}
