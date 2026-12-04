"use client";
import { useTheme } from "next-themes";
import { Button } from "./ui/button";
import { Moon, Sun } from "lucide-react";
function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const handleThemeToggle = () => {
    if (resolvedTheme === "dark") {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  };

  return (
    <Button
      type="button"
      onClick={handleThemeToggle}
      aria-label="Toggle theme"
      variant="outline"
    >
      <Sun className="hidden dark:block"/> <Moon className="block dark:hidden" />
    </Button>
  );
}

export default ThemeToggle;
