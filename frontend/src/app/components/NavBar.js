"use client";
import Link from "next/link";
import { useState } from "react";
import { Cormorant_Garamond } from "next/font/google";
import { Menu, X } from "lucide-react";
import COLORS from "@/consts/COLORS";
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600"],
});

const links = [
  { href: "/", label: "Home" },
  { href: "/models", label: "Models" },
  { href: "/pricing", label: "Pricing" },
  { href: "/finance", label: "Finance" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const NavBar = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="w-full border-b border-[#E6E6E6]">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8 lg:px-16">
        <Link
          href="/"
          className={`${cormorant.className} text-3xl tracking-tight text-[#111111]`}
        >
          Chetak
        </Link>

        <div className="hidden  items-center gap-10 text-[13px] uppercase tracking-[0.22em] text-[#6B6B6B] md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative hover:text-black transition-colors"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-center scale-x-0 bg-[#111111] transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </Link>
          ))}
        </div>

        <button className="hidden md:flex rounded-full border border-[#111111] px-6 py-3 text-sm font-medium text-[#111111] transition-all duration-300 hover:bg-[#111111] hover:text-white">
          Book Scooter
        </button>

        <button onClick={() => setOpen(true)} className="md:hidden">
          <Menu size={26} />
        </button>

        {open && (
          <div className="fixed inset-0 z-50 bg-[#F7F5F2]">
            <div className="flex items-center justify-between border-b border-[#E6E6E6] px-8 py-6">
              <h1 className={`${cormorant.className} text-3xl`}>Chetak</h1>

              <button onClick={() => setOpen(false)}>
                <X size={28} />
              </button>
            </div>

            <div className="mt-10 flex flex-col items-center gap-8">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`text-2xl tracking-wide text-${COLORS.text}`}
                >
                  {link.label}

                  
                </Link>
              ))}

              <button className="mt-8 rounded-full border border-black px-8 py-4">
                Book Scooter
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default NavBar;
