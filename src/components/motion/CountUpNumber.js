import React, { useEffect, useRef, useState } from "react";

/**
 * CountUpNumber
 * Smoothly animates numbers when scrolled into view (once).
 */
function CountUpNumber({ value, suffix = "", duration = 1.4 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    let frameId;
    let observer;

    const runCounter = () => {
      const startTime = performance.now();
      const durationMs = duration * 1000;

      const update = (now) => {
        const progress = Math.min((now - startTime) / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        setDisplay(Math.round(value * eased));

        if (progress < 1) {
          frameId = window.requestAnimationFrame(update);
        }
      };

      frameId = window.requestAnimationFrame(update);
    };

    if (!("IntersectionObserver" in window)) {
      runCounter();
      return () => window.cancelAnimationFrame(frameId);
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        runCounter();
      },
      { threshold: 0.35, rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [value, duration]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default CountUpNumber;
