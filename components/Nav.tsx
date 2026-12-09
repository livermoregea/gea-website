"use client";

import seasonal from "./seasonal-appearance.module.css";
import { SeasonalTrim, useChristmasTheme } from "./SeasonalAppearance";
import GEAOneBadge from "@/components/GEAOneBadge";

import { BUILDERS_ENABLED } from "@/lib/site-features";
import { isAcceptancePath } from "@/lib/acceptance-path";
import WorkspaceLogo from "@/components/WorkspaceLogo";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { hasSupabaseSessionCookie } from "@/lib/supabase/session-cookie";
import { hasSupabaseConfig } from "@/lib/supabase/config";

const links = [
  { href: "/", label: "Home" },
  { href: "/curriculum", label: "Curriculum" },
  { href: "/community", label: "Community" },
  { href: "/leadership", label: "Leadership" },
  ...(BUILDERS_ENABLED ? [{ href: "/builders", label: "Builders" }] : []),
  { href: "/qa", label: "Q&A" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const festive = useChristmasTheme();
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [accountError, setAccountError] = useState<string | null>(null);
  const [hasSessionCookie, setHasSessionCookie] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const pathname = usePathname();
  const showSeasonalTrim = festive && !isAcceptancePath(pathname);
  const router = useRouter();
  const accountRef = useRef<HTMLDivElement>(null);
  const accountButtonRef = useRef<HTMLButtonElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    setAccountOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!hasSupabaseConfig()) return;
    function checkCookie() {
      setHasSessionCookie(hasSupabaseSessionCookie(document.cookie.split(";").map(pair => pair.trim().split("=")[0])));
    }
    checkCookie();
    window.addEventListener("focus", checkCookie);
    return () => window.removeEventListener("focus", checkCookie);
  }, [pathname]);

  useEffect(() => {
    if (!hasSessionCookie) {
      setIsSignedIn(false);
      return;
    }

    let mounted = true;
    let unsubscribe: (() => void) | undefined;
    void import("@/lib/supabase/client").then(async ({ createClient }) => {
      if (!mounted) return;
      const supabase = createClient();
      const { data } = supabase.auth.onAuthStateChange((event: string, session: Session | null) => {
        if (mounted && event !== "INITIAL_SESSION") setIsSignedIn(Boolean(session?.user));
      });
      unsubscribe = () => data.subscription.unsubscribe();
      const { data: userData } = await supabase.auth.getUser();
      if (mounted) setIsSignedIn(Boolean(userData.user));
    }).catch(() => {
      if (mounted) setIsSignedIn(false);
    });

    return () => {
      mounted = false;
      unsubscribe?.();
    };
  }, [hasSessionCookie]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setAccountOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!open && !accountOpen) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      if (accountOpen) { setAccountOpen(false); accountButtonRef.current?.focus(); }
      if (open) { setOpen(false); mobileButtonRef.current?.focus(); }
    }
    function handleFocus(event: FocusEvent) {
      if (accountOpen && accountRef.current && !accountRef.current.contains(event.target as Node)) setAccountOpen(false);
    }
    document.addEventListener("keydown", handleEscape);
    document.addEventListener("focusin", handleFocus);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("focusin", handleFocus);
    };
  }, [open, accountOpen]);

  async function handleSignOut() {
    if (!hasSupabaseConfig() || signingOut) return;
    if (!window.dispatchEvent(new Event("gea:before-navigation", { cancelable: true }))) return;
    setSigningOut(true); setAccountError(null);
    try {
      const { createClient } = await import("@/lib/supabase/client");
      const { error } = await createClient().auth.signOut();
      if (error) { setAccountError("Could not sign out. Check your connection and try again."); return; }
      setHasSessionCookie(false); setIsSignedIn(false); setAccountOpen(false); setOpen(false);
      router.push("/"); router.refresh();
    } catch { setAccountError("Could not sign out. Check your connection and try again."); }
    finally { setSigningOut(false); }
  }

  return (
    <header className={`sticky top-0 z-40 border-b border-forest/10 bg-paper/95 backdrop-blur ${showSeasonalTrim ? seasonal.seasonalHeader : ""}`}>
      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" prefetch={false} className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
            <WorkspaceLogo />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate font-display text-sm font-medium tracking-wide text-forestdeep sm:text-base">
                Green Engineering Academy
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-graphite/80">
                Livermore High School
              </span>
            </span>
          </Link>
          <nav className="hidden shrink-0 items-center gap-6 xl:flex" aria-label="Primary">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                prefetch={false}
                aria-current={pathname === l.href || (l.href !== "/" && pathname.startsWith(`${l.href}/`)) ? "page" : undefined}
                className="inline-flex min-h-11 items-center rounded-sm font-mono text-xs uppercase tracking-[0.15em] text-forestdeep transition hover:text-forest aria-[current=page]:text-forest aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="hidden shrink-0 items-center sm:flex">
            <div ref={accountRef} className="relative">
              {isSignedIn ? (
                <>
                  <button
                    ref={accountButtonRef}
                    type="button"
                    aria-controls="account-links"
                    onClick={() => setAccountOpen((value) => !value)}
                    className="inline-flex min-h-11 items-center rounded-full transition hover:opacity-90"
                    aria-label="GEA One account menu"
                    aria-expanded={accountOpen}
                  >
                    <GEAOneBadge size="compact" />
                  </button>
                  {accountOpen && (
                    <div id="account-links" className="absolute right-0 top-full z-50 mt-2 w-56 rounded-sm border border-forest/10 bg-paper p-2 shadow-lg shadow-forest/10">
                      <Link
                        href="/account/redirect"
                        prefetch={false}
                        onClick={() => setAccountOpen(false)}
                        className="flex min-h-11 items-center rounded-sm px-3 py-2 font-mono text-xs uppercase tracking-[0.15em] text-forestdeep transition hover:bg-forest/[0.06]"
                      >
                        Head to home
                      </Link>
                      <button
                        type="button"
                        onClick={handleSignOut}
                        disabled={signingOut}
                        aria-busy={signingOut}
                        className="flex w-full items-center justify-start rounded-sm px-3 py-2 text-left font-mono text-xs uppercase tracking-[0.15em] text-red-700 transition hover:bg-red-50"
                      >
                        {signingOut ? "Signing out…" : "Sign out"}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href="/login"
                  prefetch={false}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-forest/20 px-5 py-2 font-mono text-xs uppercase tracking-[0.12em] text-forest transition hover:bg-forest/5"
                >
                  Sign in
                </Link>
              )}
            </div>
          </div>
          <button
            ref={mobileButtonRef}
            type="button"
            className="inline-flex min-h-11 items-center rounded-sm border border-forest/15 px-4 font-mono text-xs uppercase tracking-[0.15em] text-forestdeep xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            Menu
          </button>
        </div>
        {accountError && <p role="alert" className="mt-3 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{accountError}</p>}
        {open && (
          <nav
            id="mobile-nav"
            className="mt-3 grid max-h-[calc(100dvh-6rem)] gap-2 overflow-y-auto rounded-sm border border-forest/10 bg-paper p-3 xl:hidden"
            aria-label="Mobile primary"
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                prefetch={false}
                onClick={() => setOpen(false)}
                aria-current={pathname === l.href || (l.href !== "/" && pathname.startsWith(`${l.href}/`)) ? "page" : undefined}
                className="flex min-h-11 items-center justify-start rounded-sm px-3 py-2 font-mono text-xs uppercase tracking-[0.15em] text-forestdeep transition hover:bg-forest/[0.06] aria-[current=page]:bg-forest/[0.08] aria-[current=page]:font-medium aria-[current=page]:underline aria-[current=page]:underline-offset-4"
              >
                {l.label}
              </Link>
            ))}
            {isSignedIn ? (
              <>
                <Link
                  href="/account/redirect"
                  prefetch={false}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center justify-start rounded-sm px-3 py-2 font-mono text-xs uppercase tracking-[0.15em] text-forestdeep transition hover:bg-forest/[0.06]"
                >
                  Head to home
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={signingOut}
                  aria-busy={signingOut}
                  className="flex min-h-11 items-center justify-start rounded-sm px-3 py-2 text-left font-mono text-xs uppercase tracking-[0.15em] text-red-700 transition hover:bg-red-50"
                >
                  {signingOut ? "Signing out…" : "Sign out"}
                </button>
              </>
            ) : (
              <Link
                href="/login"
                prefetch={false}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center justify-start rounded-sm px-3 py-2 font-mono text-xs uppercase tracking-[0.15em] text-forestdeep transition hover:bg-forest/[0.06]"
              >
                Sign in
              </Link>
            )}
          </nav>
        )}
      </div>
      {showSeasonalTrim && <SeasonalTrim garland lights />}
    </header>
  );
}
