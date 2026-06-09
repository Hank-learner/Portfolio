"use client";

import { useEffect, useRef } from "react";

export default function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!glowRef.current) return;

      glowRef.current.animate(
        {
          left: `${e.clientX}px`,
          top: `${e.clientY}px`,
        },
        {
          duration: 400,
          fill: "forwards",
        }
      );
    };

    window.addEventListener("mousemove", move);

    return () =>
      window.removeEventListener(
        "mousemove",
        move
      );
  }, []);

  return (
    <div
      ref={glowRef}
      className="
      fixed
      h-[400px]
      w-[400px]
      rounded-full
      blur-[140px]
      opacity-20
      pointer-events-none
      bg-violet-500
      -translate-x-1/2
      -translate-y-1/2
      z-0
      "
    />
  );
}