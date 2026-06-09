"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";

export default function Reveal({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef(null);

  useGSAP(() => {
    gsap.from(ref.current, {
      y: 80,

      opacity: 0,

      duration: 1,

      scrollTrigger: {
        trigger: ref.current,

        start: "top 85%",
      },
    });
  });

  return (
    <div ref={ref}>
      {children}
    </div>
  );
}