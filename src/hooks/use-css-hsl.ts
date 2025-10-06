import { useEffect, useMemo, useState } from "react";

function readHslVar(variableName: string): string {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(variableName).trim();
  return raw ? `hsl(${raw})` : '';
}

export function useCssHsl(variableNames: string[]) {
  const [colors, setColors] = useState<string[]>([]);

  useEffect(() => {
    const update = () => setColors(variableNames.map(readHslVar));
    update();

    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-accent", "data-amoled"] });

    const onStorage = (e: StorageEvent) => {
      if (["theme", "accent", "theme-settings"].includes(e.key || '')) update();
    };
    window.addEventListener('storage', onStorage);

    return () => {
      observer.disconnect();
      window.removeEventListener('storage', onStorage);
    };
  }, [variableNames.join('|')]);

  return useMemo(() => {
    const map: Record<string, string> = {};
    variableNames.forEach((name, idx) => {
      map[name] = colors[idx] || '';
    });
    return map;
  }, [colors, variableNames]);
}


