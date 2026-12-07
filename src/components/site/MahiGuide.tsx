import { lazy, Suspense, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";

// The panel and its answer logic load only when a visitor opens it.
const MahiPanel = lazy(() => import("./MahiPanel"));

export function MahiGuide() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    button.current?.focus();
  };
  return (
    <>
      {open && (
        <Suspense fallback={null}>
          <MahiPanel onClose={close} />
        </Suspense>
      )}
      <button
        ref={button}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="mahi-panel"
        className="fixed bottom-4 right-4 z-50 inline-flex min-h-12 items-center gap-2 rounded-full border border-border-strong bg-card px-4 text-sm font-semibold text-foreground shadow-lg transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:bottom-6 sm:right-6"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        {open ? "Close guide" : "Ask Mahi"}
      </button>
    </>
  );
}
