"use client";

import { useEffect, useRef } from "react";
import styles from "./Reveal.module.css";

/** O conteúdo é visível por defeito. Só os blocos ainda abaixo do ecrã recebem o movimento, uma vez. */
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight) return;

    el.classList.add(styles.waiting);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add(styles.entered);
      el.classList.remove(styles.waiting);
      observer.disconnect();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.classList.remove(styles.waiting);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
