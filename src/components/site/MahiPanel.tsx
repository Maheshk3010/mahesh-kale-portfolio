import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { answer, starterQuestions, type MahiAnswer } from "@/lib/mahi";
import { contact } from "@/content";

function ComposeForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [msg, setMsg] = useState("");
  const send = (e: FormEvent) => {
    e.preventDefault();
    const who = [name.trim(), company.trim()].filter(Boolean).join(", ");
    const subject = `Portfolio enquiry${who ? ` from ${who}` : ""}`;
    const body = `Hi Mahesh,\n\n${msg.trim()}\n\n${name.trim()}${company.trim() ? `\n${company.trim()}` : ""}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  const field =
    "min-h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-primary";
  return (
    <form
      onSubmit={send}
      className="mt-3 grid gap-2 rounded-md border border-border p-3"
      aria-label="Write to Mahesh"
    >
      <label className="grid gap-1 text-xs text-muted-foreground">
        Your name
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={80}
          className={field}
          autoComplete="name"
        />
      </label>
      <label className="grid gap-1 text-xs text-muted-foreground">
        Company (optional)
        <input
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          maxLength={80}
          className={field}
          autoComplete="organization"
        />
      </label>
      <label className="grid gap-1 text-xs text-muted-foreground">
        Message
        <textarea
          required
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          maxLength={1000}
          rows={3}
          className={`${field} py-2`}
        />
      </label>
      <button
        type="submit"
        className="min-h-10 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90"
      >
        Open in my email app
      </button>
      <p className="text-xs text-muted-foreground">
        Nothing is sent from this site. Your email app opens with the message ready; you press send.
      </p>
    </form>
  );
}

interface Turn {
  from: "visitor" | "mahi";
  a: MahiAnswer;
}

const intro: Turn = {
  from: "mahi",
  a: {
    text: "Hi, I'm Mahi. Ask me about Mahesh's projects, skills, certificates or education, or write him an email from here. I only answer from what is on this site, and nothing you type is saved.",
    suggestions: starterQuestions,
  },
};

export default function MahiPanel({ onClose }: { onClose: () => void }) {
  const [turns, setTurns] = useState<Turn[]>([intro]);
  const [value, setValue] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    input.current?.focus();
  }, []);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [turns]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    setTurns((t) => [...t, { from: "visitor", a: { text } }, { from: "mahi", a: answer(text) }]);
    setValue("");
    input.current?.focus();
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(value);
  };
  const last = turns[turns.length - 1];

  return (
    <section
      id="mahi-panel"
      role="dialog"
      aria-label="Mahi, portfolio guide"
      className="fixed inset-x-2 bottom-20 z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-lg border border-border-strong bg-card text-card-foreground shadow-2xl sm:inset-x-auto sm:bottom-24 sm:right-6 sm:w-[23rem]"
    >
      <header className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <img
            src="/images/mahesh-kale-480.webp"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-full object-cover object-top"
          />
          <div>
            <p className="font-display font-semibold">Mahi</p>
            <p className="text-xs text-muted-foreground">
              Portfolio guide · answers from this site only
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close guide"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-sm" aria-live="polite">
        {turns.map((t, i) => (
          <div key={i} className={t.from === "visitor" ? "flex justify-end" : ""}>
            <div
              className={
                t.from === "visitor"
                  ? "max-w-[85%] rounded-lg bg-primary px-3 py-2 text-primary-foreground"
                  : "max-w-[95%]"
              }
            >
              <p className="whitespace-pre-line leading-relaxed">{t.a.text}</p>
              {t.a.compose && i === turns.length - 1 && <ComposeForm />}
              {t.a.links && (
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  {t.a.links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        {...(l.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="inline-flex min-h-8 items-center font-semibold text-primary underline-offset-2 hover:underline"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
        <div ref={end} />
      </div>

      {last.a.suggestions && (
        <div className="flex flex-wrap gap-2 border-t border-border px-4 py-2">
          {last.a.suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => ask(s)}
              className="min-h-8 rounded-full border border-border px-3 text-xs hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={submit} className="flex gap-2 border-t border-border p-3">
        <label htmlFor="mahi-input" className="sr-only">
          Your question
        </label>
        <input
          id="mahi-input"
          ref={input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          maxLength={200}
          autoComplete="off"
          placeholder="Ask about projects, skills, contact…"
          className="min-h-10 flex-1 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-primary"
        />
        <button
          type="submit"
          className="min-h-10 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          Ask
        </button>
      </form>
    </section>
  );
}
