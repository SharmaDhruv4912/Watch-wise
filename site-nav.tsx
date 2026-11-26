"use client";

import Link from "next/link";
import { Menu, Search, UserRound, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";

const nav = [
  ["Finder", "/finder"],
  ["Guides", "/guides"],
  ["Compare", "/compare"],
  ["Encyclopedia", "/encyclopedia"],
  ["Consult", "/consultation"],
];

const pill =
  "inline-flex h-10 items-center gap-2 rounded-full border border-[#004553]/25 px-4 text-sm uppercase text-[#004553] transition hover:bg-[#004553] hover:text-[#e3e8e3]";

export function SiteNav() {
  const { isSignedIn, isLoaded } = useUser();
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-0 z-50 bg-[#e3e8e3]/90 backdrop-blur-md"
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#004553] text-lg text-[#d9c148] editorial">
            W
          </span>
          <span className="editorial text-3xl leading-none text-[#004553]">Watchwise</span>
        </Link>

        <div className="hidden items-center gap-8 text-base uppercase text-[#004553] lg:flex">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="relative transition after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[#004553] after:transition-all hover:after:w-full">
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link href="/guides" className="grid h-10 w-10 place-items-center rounded-full border border-[#004553]/25 text-[#004553] transition hover:bg-[#004553] hover:text-[#e3e8e3]" aria-label="Search guides">
            <Search className="h-4 w-4" />
          </Link>
          {isLoaded && isSignedIn ? (
            <Link href="/community" className={`hidden sm:inline-flex ${pill}`}>
              <UserRound className="h-4 w-4" />
              Community
            </Link>
          ) : null}
          {isLoaded && !isSignedIn ? (
            <SignInButton mode="modal">
              <button className={`hidden sm:inline-flex ${pill}`}>
                <UserRound className="h-4 w-4" />
                Sign in
              </button>
            </SignInButton>
          ) : null}
          {isLoaded && isSignedIn ? (
            <UserButton appearance={{ elements: { avatarBox: "h-10 w-10 border border-[#004553]/25" } }} />
          ) : null}
          <Link href="/finder" className="hidden h-10 items-center rounded-full bg-[#d9c148] px-5 text-sm font-semibold uppercase text-[#004553] transition hover:bg-[#004553] hover:text-[#d9c148] md:inline-flex">
            Find a watch
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#004553]/25 text-[#004553] lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-[#004553] lg:hidden"
          >
            <div className="grid gap-1 px-6 py-6">
              {nav.map(([label, href]) => (
                <Link key={href} href={href} onClick={() => setOpen(false)} className="editorial border-b border-[#e3e8e3]/15 py-3 text-4xl text-[#e3e8e3]">
                  {label}
                </Link>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
