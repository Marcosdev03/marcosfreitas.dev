"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const light = mounted && resolvedTheme === "light";
  return (
    <button
      type="button"
      className="icon-button"
      aria-label={light ? "Ativar tema escuro" : "Ativar tema claro"}
      title={light ? "Ativar tema escuro" : "Ativar tema claro"}
      onClick={() => setTheme(light ? "dark" : "light")}
    >
      {light ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
    </button>
  );
}
