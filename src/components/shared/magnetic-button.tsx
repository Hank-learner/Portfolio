"use client";

import {
  useRef,
  ReactNode,
} from "react";

import gsap from "gsap";

interface Props {
  children: ReactNode;

  className?: string;

  onClick?: () => void;
}

export default function MagneticButton({
  children,
  className,
  onClick,
}: Props) {
  const ref =
    useRef<HTMLButtonElement>(null);

  const handleMove = (
    e: React.MouseEvent
  ) => {
    if (!ref.current) return;

    const rect =
      ref.current.getBoundingClientRect();

    const x =
      e.clientX -
      rect.left -
      rect.width / 2;

    const y =
      e.clientY -
      rect.top -
      rect.height / 2;

    gsap.to(ref.current, {
      x: x * 0.25,
      y: y * 0.25,
      duration: 0.3,
    });
  };

  const reset = () => {
    if (!ref.current) return;

    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.4,
    });
  };

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={onClick}
      className={className}
    >
      {children}
    </button>
  );
}