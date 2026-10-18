"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export function ScrollRevealInit() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    const observe = () => {
      observer?.disconnect();
      root.classList.remove("js");
      if (reduce.matches || !("IntersectionObserver" in window)) return;
      const elements = document.querySelectorAll("[data-reveal]");
      if (!elements.length) return;
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              observer?.unobserve(entry.target);
            }
          }),
        { rootMargin: "0px 0px -8% 0px" },
      );
      elements.forEach((element) => observer?.observe(element));
      root.classList.add("js");
    };
    observe();
    reduce.addEventListener("change", observe);
    return () => {
      observer?.disconnect();
      reduce.removeEventListener("change", observe);
      root.classList.remove("js");
    };
  }, [pathname]);
  return null;
}
