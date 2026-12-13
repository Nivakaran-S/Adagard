"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const links = [["Why", "#problem"], ["Approach", "#approach"], ["What's next", "#next"]];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 24);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b px-5 backdrop-blur-md transition-all duration-500 sm:px-10 ${scrolled ? "border-line bg-void/90 py-2" : "border-transparent bg-void/60 py-3"}`}>
      <nav aria-label="Primary" className="mx-auto flex w-full max-w-[1320px] items-center justify-between">
        <a href="#hero" aria-label="Adagard home" className="inline-flex items-center">
          <Image src="/adagard-logo.png" alt="Adagard" width={1600} height={1028} sizes="120px" priority className="h-11 w-auto" />
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map(([t, h]) => (
            <li key={h}><a href={h} className="label transition-colors duration-300 hover:text-fg">{t}</a></li>
          ))}
          <li><a href="mailto:contact@adagard.com" className="label transition-colors duration-300 hover:text-fg">Contact</a></li>
        </ul>
        <a href="#waitlist" className="inline-flex min-h-[44px] items-center rounded-full bg-accent px-5 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover">
          Join the waitlist
        </a>
      </nav>
    </header>
  );
}
