"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";

const themeOptions = [
  { value: "system", label: "System theme", icon: Monitor },
  { value: "light", label: "Light theme", icon: Sun },
  { value: "dark", label: "Dark theme", icon: Moon },
] as const;

const emptySubscribe = () => () => {};

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="inline-flex h-9 w-[104px] items-center rounded-full border border-(--border) bg-(--surface-subtle) p-1"
      />
    );
  }

  const activeTheme = theme ?? "system";

  return (
    <div
      role="group"
      aria-label="Theme selection"
      className="inline-flex items-center rounded-full border border-(--border) bg-(--surface-subtle) p-1"
    >
      {themeOptions.map(({ value, label, icon: Icon }) => {
        const isActive = activeTheme === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-label={label}
            aria-pressed={isActive}
            title={label}
            className={`flex h-7 w-8 items-center justify-center rounded-full transition-all duration-200 ${
              isActive
                ? "bg-(--accent) text-(--accent-foreground) shadow-sm"
                : "text-(--muted) hover:text-(--foreground)"
            }`}
          >
            <Icon size={14} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
