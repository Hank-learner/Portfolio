"use client";

import { useEffect, useRef } from "react";

import gsap from "gsap";

const skills = [
  {
    label: "React",
    className: "top-10 left-0",
  },

  {
    label: "Next.js",
    className: "top-24 right-0",
  },

  {
    label: "TypeScript",
    className: "top-1/2 -left-10",
  },

  {
    label: "AWS",
    className: "top-1/2 -right-10",
  },

  {
    label: "Docker",
    className: "bottom-20 left-10",
  },

  {
    label: "Node.js",
    className: "bottom-10 right-10",
  },
];

export default function FloatingSkills() {
  const skillRefs =
    useRef<(HTMLDivElement | null)[]>(
      []
    );

  useEffect(() => {
    skillRefs.current.forEach(
      (skill, index) => {
        if (!skill) return;

        gsap.to(skill, {
          y: -15,

          duration: 2 + index * 0.2,

          repeat: -1,

          yoyo: true,

          ease: "power1.inOut",

          delay: index * 0.15,
        });
      }
    );
  }, []);

  return (
    <>
      {skills.map(
        (skill, index) => (
          <div
            key={skill.label}
            ref={(el) => {
              skillRefs.current[index] =
                el;
            }}
            className={`
              absolute
              ${skill.className}

              z-30

              rounded-full

              border
              border-violet-500/20

              bg-[#14061d]/90

              px-4
              py-2

              text-sm

              backdrop-blur-md

              shadow-lg
            `}
          >
            {skill.label}
          </div>
        )
      )}
    </>
  );
}