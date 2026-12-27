"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface PageSlideProps {
  id: string;
  children: ReactNode;
  className?: string;
  initialVisible?: boolean;
}

export function PageSlide({
  id,
  children,
  className = "",
  initialVisible = false,
}: PageSlideProps) {
  return (
    <section
      id={id}
      data-slide-id={id}
      className={`relative flex min-h-[100dvh] w-full snap-start snap-always flex-col justify-center overflow-hidden ${className}`}
    >
      <motion.div
        initial={
          initialVisible
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 28, scale: 0.985 }
        }
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{
          duration: 0.72,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative flex w-full flex-1 flex-col justify-center"
      >
        {children}
      </motion.div>
    </section>
  );
}
