"use client";

import * as React from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export interface GalleryGridProps {
  images: string[];
  className?: string;
  imgClassName?: string;
}

export const GalleryGrid: React.FC<GalleryGridProps> = ({
  images,
  className = "",
  imgClassName = "",
}) => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <div
        className={
          "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 " + className
        }
      >
        {images.map((src, i) => (
          <motion.button
            key={src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="group relative w-full overflow-hidden rounded-lg border border-border bg-muted/30"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <img
              src={src}
              alt={`Gallery image ${i + 1}`}
              className={
                "block w-full h-auto transition-transform duration-300 group-hover:scale-110 " +
                imgClassName
              }
              loading={i < 8 ? "eager" : "lazy"}
            />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setOpenIndex(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Dialog */}
            <motion.div
              className="relative z-10 max-h-[90vh] max-w-[90vw]"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
            >
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpenIndex(null)}
                className="absolute -top-12 right-0 inline-flex items-center gap-2 rounded-full bg-primary/90 text-primary-foreground px-3 py-1.5 text-sm hover:bg-primary transition-colors duration-200"
              >
                <X className="size-4" aria-hidden />
                Close
              </button>
              <motion.img
                src={images[openIndex]}
                alt={`Preview ${openIndex + 1}`}
                className="block max-h-[90vh] max-w-[90vw] rounded-lg border border-border bg-muted shadow-2xl"
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1 }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GalleryGrid;