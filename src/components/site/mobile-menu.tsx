"use client";

import { AnimatePresence, m } from "motion/react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { duration, ease, stagger } from "@/lib/motion";

/** Full-screen menu (dialog): Escape closes, focus moves in and returns, links cascade in. */
export function MobileMenu({ children }: { children: (close: () => void) => ReactNode[] }) {
  const t = useTranslations("common.nav");
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);
  // Portal target only exists on the client; false during SSR and hydration.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const f = setTimeout(() => panel.current?.querySelector<HTMLElement>("a,button")?.focus(), 50);
    const btn = trigger.current;
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      clearTimeout(f);
      btn?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="press border-line inline-flex size-9 items-center justify-center rounded-full border md:hidden"
      >
        <Menu className="size-4" strokeWidth={1.6} aria-hidden="true" />
        <span className="sr-only">{t("menu")}</span>
      </button>
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <m.div
                ref={panel}
                role="dialog"
                aria-modal="true"
                aria-label={t("menu")}
                className="glass fixed inset-0 z-50 flex flex-col px-6 pt-5 pb-10 md:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: duration.base }}
              >
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={close}
                    className="press border-line bg-card inline-flex size-10 items-center justify-center rounded-full border"
                  >
                    <X className="size-4" strokeWidth={1.6} aria-hidden="true" />
                    <span className="sr-only">{t("close")}</span>
                  </button>
                </div>
                <m.ul
                  className="mt-10 space-y-2 text-3xl font-semibold tracking-tight"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: stagger.base, delayChildren: 0.05 } },
                  }}
                >
                  {children(close).map((item, i) => (
                    <m.li
                      key={i}
                      variants={{
                        hidden: { opacity: 0, y: 18 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: duration.slow, ease: ease.outExpo },
                        },
                      }}
                    >
                      {item}
                    </m.li>
                  ))}
                </m.ul>
              </m.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
