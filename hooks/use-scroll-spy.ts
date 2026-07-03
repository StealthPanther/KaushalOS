import { useState, useEffect } from "react";

export function useScrollSpy(
  ids: string[],
  options: { offset?: number } = { offset: 100 }
) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + options.offset!;

      // Find the current section
      for (let i = ids.length - 1; i >= 0; i--) {
        const element = document.getElementById(ids[i]);
        if (element) {
          const offsetTop = element.offsetTop;
          if (scrollPosition >= offsetTop) {
            if (activeId !== ids[i]) {
              setActiveId(ids[i]);
            }
            break;
          }
        }
      }
    };

    // Run once on mount to set initial state
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [ids, options.offset, activeId]);

  return activeId;
}
