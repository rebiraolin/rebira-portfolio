"use client";

import { useEffect, useRef } from "react";

/* Marks its content as seen the first time it scrolls into view. The motion
   itself is in globals.css, and nothing is hidden when scripts are off. */
export default function Reveal({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.seen = "";
        watch.disconnect();
      },
      { threshold: 0.2 }
    );
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <div ref={box} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
