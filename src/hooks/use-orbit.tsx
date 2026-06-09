"use client";

import { useGSAP } from "@gsap/react";

import gsap from "gsap";

export function useOrbit() {
  useGSAP(() => {
    gsap.to(".orbit", {
      rotation: 360,

      duration: 25,

      repeat: -1,

      ease: "none",

      transformOrigin: "center center",
    });
  });
}