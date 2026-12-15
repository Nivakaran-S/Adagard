import MaskReveal from "./MaskReveal";

export default function Cta() {
  return (
    <section id="start" className="section-rule px-5 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto w-full max-w-[1320px]">
        <h2 className="font-display text-[clamp(2.5rem,8vw,6.5rem)] font-semibold leading-none tracking-[-0.04em]">
          <MaskReveal lines={["Have a device", <span key="b">to <span className="emph">build?</span></span>]} />
        </h2>
        <p className="mt-8 max-w-lg text-[clamp(1.05rem,1.5vw,1.3rem)] leading-snug text-fg-dim">Tell us what it needs to do. A short description is enough to start.</p>
        <a href="mailto:contact@adagard.com?subject=Scoping%20call" className="mt-8 inline-flex min-h-[48px] items-center rounded-full bg-accent px-7 text-sm font-medium text-white transition-colors hover:bg-accent-hover">Book a scoping call →</a>
      </div>
    </section>
  );
}
