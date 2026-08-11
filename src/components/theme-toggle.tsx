"use client";

import { WeatherMoon20Regular, WeatherSunny20Regular } from "@fluentui/react-icons";

const storageKey = "easyinfra-theme";

export function ThemeToggle() {
  const toggleTheme = () => {
    const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme;
    window.localStorage.setItem(storageKey, nextTheme);
    window.dispatchEvent(new CustomEvent("easyinfra-theme-change", { detail: nextTheme }));
  };

  return (
    <button className="icon-button theme-toggle" type="button" onClick={toggleTheme} aria-label="切换暗色与亮色模式" title="切换暗色与亮色模式">
      <WeatherSunny20Regular className="theme-sun" aria-hidden />
      <WeatherMoon20Regular className="theme-moon" aria-hidden />
      <span className="sr-only">切换暗色与亮色模式</span>
    </button>
  );
}
