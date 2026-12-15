"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [["Services", "/services"], ["Industries", "/industries"], ["Projects", "/projects"], ["Blog", "/blog"], ["About", "/about"], ["Contact", "/contact"]];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 24);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b px-5 backdrop-blur-md transition-all duration-500 sm:px-10 ${scrolled || open ? "border-line bg-void/90 py-2" : "border-transparent bg-void/60 py-3"}`}>
      <nav aria-label="Primary" className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-3">
        <Link href="/" aria-label="Adagard home" className="inline-flex items-center">
          <Image src="/adagard-wording-2.png" alt="Adagard" width={1479} height={365} sizes="160px" priority className="h-9 w-auto" />
        </Link>
        <ul id="menu" onClick={() => setOpen(false)} className={`${open ? "absolute inset-x-0 top-full flex flex-col gap-5 border-b bg-void p-5" : "hidden"} lg:static lg:flex lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0`}>
          {links.map(([t, h]) => (
            <li key={h}><Link href={h} className="label transition-colors duration-300 hover:text-fg">{t}</Link></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href="mailto:contact@adagard.com?subject=Scoping%20call" className="inline-flex min-h-[44px] items-center rounded-full bg-accent px-5 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover">
            Book a call
          </a>
          <button type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} className="label min-h-[44px] px-2 lg:hidden">{open ? "Close" : "Menu"}</button>
        </div>
      </nav>
    </header>
  );
}
