"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Children, useState } from "react";

/** Shows the first `initial` children, with a button for the rest. */
export default function ShowMore({ children, initial = 6, className }: { children: React.ReactNode; initial?: number; className?: string }) {
  const [open, setOpen] = useState(false);
  const items = Children.toArray(children);
  const extra = items.length - initial;
  return (
    <>
      <div className={className}>
        {items.slice(0, initial)}
        <AnimatePresence>
          {open &&
            items.slice(initial).map((child, i) => (
              <motion.div
                key={i}
                className="h-full"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                {child}
              </motion.div>
            ))}
        </AnimatePresence>
      </div>
      {extra > 0 && !open && (
        <div className="mt-6 flex justify-center">
          <button type="button" onClick={() => setOpen(true)} className="btn btn-plain">
            Show all {items.length} projects <ChevronDown size={17} />
          </button>
        </div>
      )}
    </>
  );
}
