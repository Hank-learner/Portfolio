"use client";

import { Moon, Sun } from "lucide-react";

import {
  useThemeContext,
} from "@/context/theme-context";

export default function ThemeToggleClient() {
  const {
    theme,
    toggleTheme,
  } = useThemeContext();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className="
      h-10
      w-10

      rounded-full

      border
      border-violet-500

      flex
      items-center
      justify-center
      "
    >
      {theme === "dark" ? (
        <Sun size={18} />
      ) : (
        <Moon size={18} />
      )}
    </button>
  );
}