"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUp } from "lucide-react";
import { Toaster } from "sonner";
import { useShop } from "@/lib/store";
import { site, whatsappLink } from "@/lib/site";
import { CartDrawer } from "@/components/shop/cart-drawer";
import { QuickView } from "@/components/shop/quick-view";
import { WhatsAppIcon } from "@/components/ui/social-icons";

/** Client-only chrome shared by every page: overlays, toasts, floating buttons. */
export function ShellExtras() {
  const { scrollYProgress, scrollY } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    useShop.persist.rehydrate();
  }, []);

  useEffect(() => scrollY.on("change", (y) => setShowTop(y > 800)), [scrollY]);

  return (
    <>
      <motion.div className="fixed inset-x-0 top-0 z-[80] h-0.5 origin-left bg-accent-500" style={{ scaleX: progress }} />
      <CartDrawer />
      <QuickView />
      <Toaster position="bottom-left" richColors closeButton />

      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="grid size-11 place-items-center rounded-full bg-white text-brand-900 shadow-lg ring-1 ring-line hover:bg-sand"
            >
              <ArrowUp className="size-5" />
            </motion.button>
          )}
        </AnimatePresence>
        <a
          href={whatsappLink(`Hello ${site.name}, I'd like to make an enquiry.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="group relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 transition hover:scale-110"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
          <WhatsAppIcon className="relative size-7" />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-brand-950 px-3 py-1.5 text-xs font-medium opacity-0 transition group-hover:opacity-100">
            Chat with us
          </span>
        </a>
      </div>
    </>
  );
}
