// components/Navbar.tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full fixed top-0 left-0 z-40 backdrop-blur-md bg-black/40">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <Link
          href="/"
          className="text-white font-bold text-lg hover:text-indigo-400 transition"
        >
          Kresna<span className="text-indigo-400">Tech</span>
        </Link>

        {/* Navigation */}
        <nav className="space-x-6 text-sm">
          <a
            href="#about"
            className="text-white hover:text-indigo-400 transition"
          >
            About
          </a>
          <a
            href="#services"
            className="text-white hover:text-indigo-400 transition"
          >
            Services
          </a>
          <a
            href="#projects"
            className="text-white hover:text-indigo-400 transition"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="text-white hover:text-indigo-400 transition"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
