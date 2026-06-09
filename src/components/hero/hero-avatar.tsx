"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import gsap from "gsap";

import { useFloatingSkills } from "@/hooks/use-floating-skills";

import FloatingSkills from "./floating-skills";

export default function HeroAvatar() {
  const avatarRef =
    useRef<HTMLDivElement>(null);

  useFloatingSkills();

  useEffect(() => {
    if (!avatarRef.current) return;

    gsap.to(avatarRef.current, {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });
  }, []);

  return (
    <div
      className="
      relative
      h-[700px]
      flex
      items-center
      justify-center
      "
    >
      {/* Glow */}

      <div
        className="
        absolute
        h-[500px]
        w-[500px]
        rounded-full
        bg-violet-500/20
        blur-[120px]
        "
      />

      {/* NEW ROTATING RING */}

      <div
        className="
        absolute
        h-[580px]
        w-[580px]
        rounded-full
        border-2
        border-dashed
        border-violet-500/20
        animate-spin-slow
        "
      />

      {/* Outer Ring */}

      <div
        className="
        absolute
        h-[540px]
        w-[540px]
        rounded-full
        border
        border-violet-500/20
        "
      />

      {/* Inner Ring */}

      <div
        className="
        absolute
        h-[420px]
        w-[420px]
        rounded-full
        border
        border-violet-500/40
        "
      />

      {/* Avatar */}

      <div
        ref={avatarRef}
        className="
        relative
        z-20
        "
      >
        <Image
          src="/images/jerry-anime.png"
          alt="Jerry John"
          width={550}
          height={700}
          priority
          className="object-contain"
        />
      </div>

      <FloatingSkills />
    </div>
  );
}