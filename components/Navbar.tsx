"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-10 py-4">
        {/* Logo / Name */}
        <h1 className="text-xl font-bold text-white">
          Sherin Perera
        </h1>

        {/* Navigation Links */}
        <ul className="flex gap-8 text-white text-sm font-medium">
          <li>
            <Link href="#home" className="hover:text-blue-400 transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="#about" className="hover:text-blue-400 transition">
              About
            </Link>
          </li>
          <li>
            <Link href="#projects" className="hover:text-blue-400 transition">
              Projects
            </Link>
          </li>
          <li>
            <Link href="#contact" className="hover:text-blue-400 transition">
              Contact
            </Link>
          </li>
        </ul>
      </div>

      {/* Glass blur effect */}
      <div className="absolute inset-0 -z-10 bg-[#162B5B]/70 backdrop-blur-md" />
    </nav>
  );
}
