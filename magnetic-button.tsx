"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "ghost" | "ink";
};

const styles = {
  solid:
    "bg-[#d9c148] text-[#004553] border border-[#d9c148] hover:bg-[#004553] hover:border-[#004553] hover:text-[#d9c148]",
  ghost:
    "border border-[#004553] text-[#004553] hover:bg-[#004553] hover:text-[#e3e8e3]",
  ink: "bg-[#004553] text-[#e3e8e3] border border-[#004553] hover:bg-[#d9c148] hover:border-[#d9c148] hover:text-[#004553]",
};

export function MagneticButton({ href, children, variant = "solid" }: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 18 });
  const springY = useSpring(y, { stiffness: 180, damping: 18 });

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.16);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.16);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="inline-flex"
    >
      <Link
        href={href}
        className={`group inline-flex min-h-12 items-center gap-3 rounded-full px-6 text-base font-semibold uppercase tracking-wide transition-colors duration-300 ${styles[variant]}`}
      >
        <span>{children}</span>
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </Link>
    </motion.div>
  );
}
