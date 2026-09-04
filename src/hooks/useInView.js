// hooks/useInView.js
import { useEffect, useRef, useState } from "react";

export const useInView = (options = { threshold: 0.1 }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect(); // cukup sekali trigger, tidak perlu unmount lagi
      }
    }, options);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, inView];
};
