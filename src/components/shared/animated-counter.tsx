"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

interface Props {
  value: number;
  suffix?: string;
}

export default function AnimatedCounter({
  value,
  suffix = "",
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const obj = { value: 0 };

    gsap.to(obj, {
      value,

      duration: 2,

      ease: "power3.out",

      onUpdate: () => {
        if (!ref.current) return;

        ref.current.textContent =
          Math.floor(obj.value) + suffix;
      },
    });
  }, [value, suffix]);

  return <span ref={ref}>0</span>;
}