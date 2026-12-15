"use client";

const field = "min-h-[48px] w-full rounded-2xl border border-fg/20 bg-raised px-5 text-sm outline-none focus:border-accent";
const button = "min-h-[48px] rounded-full bg-accent px-7 text-sm font-medium text-white hover:bg-accent-hover";

// ponytail: opens the visitor's mail app, so nothing is stored or lost. Add a server endpoint when there is somewhere to send to.
function send(subject: string, e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const body = [...new FormData(e.currentTarget)].map(([k, v]) => `${k}: ${v}`).join("\n");
  location.href = `mailto:contact@adagard.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function Scheduler() {
  return (
    <form onSubmit={(e) => send("Scoping call request", e)} className="mt-10 grid max-w-xl gap-4 sm:grid-cols-2">
      <label className="label">Date<input name="Date" type="date" required className={`mt-2 ${field}`} /></label>
      <label className="label">Time (30 minutes)
        <select name="Time" required className={`mt-2 ${field}`}>
          {["09:00", "10:30", "13:00", "15:30"].map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className="label sm:col-span-2">Name<input name="Name" required className={`mt-2 ${field}`} /></label>
      <button className={`sm:col-span-2 ${button}`}>Request this slot →</button>
    </form>
  );
}

export function Message() {
  return (
    <form onSubmit={(e) => send("Inquiry", e)} className="mt-10 grid max-w-xl gap-4">
      <label className="label">Name<input name="Name" required className={`mt-2 ${field}`} /></label>
      <label className="label">Message<textarea data-lenis-prevent name="Message" required rows={5} className={`mt-2 py-3 ${field}`} /></label>
      <button className={button}>Send message →</button>
    </form>
  );
}
