import Image from "next/image";
import { industries, services } from "../content";

const explore = [["Services", "/services"], ["Industries", "/industries"], ["Projects", "/projects"], ["Blog", "/blog"], ["Signature engineering", "/signature-engineering"], ["About", "/about"]];
const company = [["Contact", "/contact"], ["contact@adagard.com", "mailto:contact@adagard.com"], ["Capabilities", "/capabilities"], ["Privacy", "/privacy"]];

export default function Footer() {
  return (
    <footer className="section-rule bg-base px-5 pb-8 pt-16 sm:px-10">
      <div className="mx-auto w-full max-w-[1320px]">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div>
            <Image src="/adagard-wording-2.png" alt="Adagard" width={1479} height={365} sizes="220px" className="h-12 w-auto" />
            <p className="mt-6 max-w-sm text-fg-dim">
              Electronics and software product development. Concept to production.
            </p>
            <a href="mailto:contact@adagard.com?subject=Scoping%20call" className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-accent px-6 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover">
              Book a scoping call →
            </a>
            <p className="mt-4 text-sm text-fg-dim">Contact: <a href="mailto:contact@adagard.com" className="text-accent underline underline-offset-4 hover:text-accent-hover">contact@adagard.com</a></p>
          </div>
          <FooterList title="Services" items={services.map((x) => [x.title, `/services/${x.id}`])} />
          <FooterList title="Industries" items={industries.map((x) => [x.title, `/industries/${x.id}`])} />
          <FooterList title="Explore" items={explore} />
          <FooterList title="Company" items={company} />
        </div>

        <div className="label mt-16 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
          <p>© 2026 Adagard. All rights reserved.</p>
          <p className="flex items-center gap-2"><span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-live" />Sense the unseen</p>
          <a href="#" className="transition-colors hover:text-fg">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: string[][] }) {
  return (
    <nav aria-label={title}>
      <p className="label">{title}</p>
      <ul className="mt-5 space-y-3">
        {items.map(([t, h]) => (
          <li key={h}><a href={h} className="text-fg-dim transition-colors hover:text-accent">{t}</a></li>
        ))}
      </ul>
    </nav>
  );
}
