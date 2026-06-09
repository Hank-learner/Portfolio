"use client";

import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";

export function useFloatingSkills() {
  useGSAP(() => {
    const skills =
      gsap.utils.toArray<HTMLElement>(
        ".floating-skill"
      );

    skills.forEach((skill, index) => {
      gsap.to(skill, {
        y: 20,

        duration: 2 + index * 0.3,

        repeat: -1,

        yoyo: true,

        ease: "sine.inOut",
      });
    });
  });
}