import React, { useEffect, useRef } from "react";
import "./CursorGlow.css";

/**
 * Soft spotlight that follows the mouse.
 * Dark mode: orange glow. Light mode: soft shadow (styled in CursorGlow.css).
 * Only mounted for devices with a fine pointer (no touch screens).
 */
const CursorGlow: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const target = { x: -500, y: -500 };
    const pos = { x: -500, y: -500 };
    let raf = 0;
    let visible = false;

    const tick = () => {
      // ease toward the cursor for a smooth trailing effect
      pos.x += (target.x - pos.x) * 0.45;
      pos.y += (target.y - pos.y) * 0.45;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        pos.x = e.clientX;
        pos.y = e.clientY;
        el.classList.add("visible");
      }
    };
    const onLeave = () => {
      visible = false;
      el.classList.remove("visible");
    };

    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
};

export default CursorGlow;
