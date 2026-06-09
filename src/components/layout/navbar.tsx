"use client";

import Link from "next/link";

import { Download } from "lucide-react";

import ThemeToggle from "./theme-toggle";

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full backdrop-blur-xl">
      <div className="container-custom">
        <div className="flex h-20 items-center justify-between">
          <Link href="/">
            <h2 className="text-3xl font-black text-violet-500">
              JJ
            </h2>
          </Link>

          <nav className="hidden gap-10 lg:flex">
            <Link href="#about">About</Link>
            <Link href="#experience">Experience</Link>
            <Link href="#projects">Projects</Link>
            <Link href="#consulting">Consulting</Link>
            <Link href="#contact">Contact</Link>
          </nav>

          <div className="flex items-center gap-4">
            <ThemeToggle />

            <button
              className="
              rounded-xl
              border
              border-violet-500
              px-5
              py-2
              flex
              items-center
              gap-2
              "
            >
              Resume

              <Download size={16} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}