"use client";

import { useEffect, useRef, ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}

// Shared observer instance
let sharedObserver: IntersectionObserver | null = null;
const observedElements = new Map<Element, () => void>();

function getObserver() {
  if (typeof window === "undefined") return null;
  
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const callback = observedElements.get(entry.target);
            if (callback) {
              callback();
              sharedObserver?.unobserve(entry.target);
              observedElements.delete(entry.target);
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
  }
  return sharedObserver;
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check if already visible
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      requestAnimationFrame(() => {
        el.classList.add("revealed");
      });
      return;
    }

    const observer = getObserver();
    if (!observer) return;

    const callback = () => {
      requestAnimationFrame(() => {
        el.classList.add("revealed");
      });
    };

    observedElements.set(el, callback);
    observer.observe(el);

    return () => {
      observer.unobserve(el);
      observedElements.delete(el);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`scroll-reveal scroll-reveal-${direction} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
