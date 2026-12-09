"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { normalizeAnnouncementLink, PUBLIC_ANNOUNCEMENT_REFRESH_MS } from "@/lib/announcement-links";
import { hasSupabaseConfig } from "@/lib/supabase/config";

type AnnouncementKind = "popup" | "banner";
type AnnouncementScope = "site" | "home";
type ButtonVariant = "primary" | "secondary";

type AnnouncementButton = {
  label: string;
  href: string;
  variant: ButtonVariant;
  newTab: boolean;
};

export type WebsiteAnnouncement = {
  kind: AnnouncementKind;
  is_enabled: boolean;
  scope: AnnouncementScope;
  title: string;
  body: string;
  buttons: AnnouncementButton[] | null;
  allow_dont_show_again: boolean;
  updated_at: string;
};

const DISMISS_PREFIX = "gea_website_announcement";

function isButtonVariant(value: string): value is ButtonVariant {
  return value === "primary" || value === "secondary";
}

function normalizeButtons(value: unknown): AnnouncementButton[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((button) => {
      if (!button || typeof button !== "object") return null;
      const candidate = button as Record<string, unknown>;
      const label = typeof candidate.label === "string" ? candidate.label.trim() : "";
      const href = typeof candidate.href === "string" ? normalizeAnnouncementLink(candidate.href) : null;
      const variant = typeof candidate.variant === "string" && isButtonVariant(candidate.variant)
        ? candidate.variant
        : "secondary";
      const newTab = Boolean(candidate.newTab);
      if (!label || !href) return null;
      return { label, href, variant, newTab };
    })
    .filter((button): button is AnnouncementButton => button !== null);
}

function buttonClasses(variant: ButtonVariant) {
  if (variant === "primary") {
    return "bg-forest text-accent hover:bg-forestdeep";
  }
  return "border border-forest/15 text-forest hover:bg-forest/[0.04]";
}

function storageKey(announcement: WebsiteAnnouncement) {
  return `${DISMISS_PREFIX}:${announcement.kind}:${announcement.updated_at}`;
}

export default function SiteAnnouncements({
  initialAnnouncements = [],
}: {
  initialAnnouncements?: WebsiteAnnouncement[];
}) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [rows, setRows] = useState(initialAnnouncements);
  const banner = rows.find(row => row.kind === "banner" && (row.scope === "site" || pathname === "/")) ?? null;
  const popup = rows.find(row => row.kind === "popup" && (row.scope === "site" || pathname === "/")) ?? null;
  const [popupOpen, setPopupOpen] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  useEffect(() => {
    setRows(initialAnnouncements);
  }, [initialAnnouncements]);

  useEffect(() => {
    const controller = new AbortController();
    let lastCheck = Date.now();
    async function refresh() {
      if (document.hidden || Date.now() - lastCheck < PUBLIC_ANNOUNCEMENT_REFRESH_MS) return;
      lastCheck = Date.now();
      try {
        const response = await fetch("/api/site-announcements", { signal: controller.signal });
        if (!response.ok) return;
        const next: WebsiteAnnouncement[] = await response.json();
        if (controller.signal.aborted) return;
        setRows(previous => previous.length === next.length &&
          previous.every((row, index) => row.kind === next[index].kind && row.updated_at === next[index].updated_at)
          ? previous : next);
      } catch {
        // Keep the announcements already shown if a background refresh fails.
      }
    }

    const timer = window.setInterval(refresh, PUBLIC_ANNOUNCEMENT_REFRESH_MS);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  useEffect(() => {
    setDontShowAgain(false);
    if (!popup) {
      setPopupOpen(false);
      return;
    }

    const key = storageKey(popup);
    try {
      const sessionDismissed = window.sessionStorage.getItem(key) === "1";
      const permanentDismissed = window.localStorage.getItem(key) === "1";
      setPopupOpen(!(sessionDismissed || permanentDismissed));
    } catch {
      setPopupOpen(true);
    }
  }, [popup]);

  function dismiss(persist: boolean) {
    if (!popup) return;

    const key = storageKey(popup);
    try {
      if (persist) {
        window.localStorage.setItem(key, "1");
      } else {
        window.sessionStorage.setItem(key, "1");
      }
    } catch {
      // Ignore storage errors. The modal can still close for this session.
    }

    setPopupOpen(false);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!popupOpen || !dialog) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, [popupOpen, popup]);

  const popupButtons = useMemo(() => normalizeButtons(popup?.buttons ?? []), [popup]);
  const bannerButtons = useMemo(() => normalizeButtons(banner?.buttons ?? []), [banner]);

  return (
    <>
      {banner && (
        <div className="border-b border-gold/20 bg-[#173f2c] text-paper shadow-[0_10px_30px_rgba(18,53,36,0.08)]">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent/90">
                GEA Update
              </p>
              <h2 className="mt-2 font-display text-lg text-paper sm:text-xl">{banner.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-paper/85 whitespace-pre-wrap">
                {banner.body}
              </p>
            </div>
            {bannerButtons.length > 0 && (
              <div className="flex flex-wrap gap-3 lg:justify-end">
                {bannerButtons.map((button) => (
                  <a
                    key={`${banner.kind}-${button.label}-${button.href}`}
                    href={button.href}
                    target={button.newTab ? "_blank" : undefined}
                    rel={button.newTab ? "noreferrer" : undefined}
                    className={`inline-flex min-h-11 items-center justify-center rounded-sm px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] transition ${buttonClasses(button.variant)}`}
                  >
                    {button.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {popup && popupOpen && (
        <dialog
          ref={dialogRef}
          className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-sm bg-paper p-0 shadow-2xl backdrop:bg-forestdeep/70 backdrop:backdrop-blur-sm"
          aria-modal="true"
          aria-labelledby="website-popup-title"
          aria-describedby="website-popup-description"
          onCancel={(event) => { event.preventDefault(); dismiss(false); }}
          onClick={(event) => { if (event.target === event.currentTarget) dismiss(false); }}
        >
          <div
            className="w-full max-w-2xl rounded-sm border border-paper/20 bg-paper p-6 shadow-2xl shadow-black/20 ring-1 ring-forest/10 sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                  {popup.kind === "popup" ? "Website Notice" : "Announcement"}
                </p>
                <h2 id="website-popup-title" className="mt-2 font-display text-2xl text-forest">
                  {popup.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => dismiss(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/10 text-forestdeep transition hover:border-forest/20 hover:bg-forest/[0.04]"
                aria-label="Close popup"
              >
                ×
              </button>
            </div>

            <p
              id="website-popup-description"
              className="mt-4 text-sm leading-relaxed text-graphite/80 sm:text-base whitespace-pre-wrap"
            >
              {popup.body}
            </p>

            {popupButtons.length > 0 && (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {popupButtons.map((button) => (
                  <a
                    key={`${popup.kind}-${button.label}-${button.href}`}
                    href={button.href}
                    target={button.newTab ? "_blank" : undefined}
                    rel={button.newTab ? "noreferrer" : undefined}
                    onClick={() => dismiss(false)}
                    className={`inline-flex min-h-11 items-center justify-center rounded-sm px-4 py-3 text-center font-mono text-xs uppercase tracking-[0.15em] transition ${buttonClasses(button.variant)}`}
                  >
                    {button.label}
                  </a>
                ))}
              </div>
            )}

            {popup.allow_dont_show_again && (
              <label className="mt-5 flex cursor-pointer items-center gap-3 rounded-sm bg-forest/[0.03] px-4 py-3 text-sm text-graphite/80">
                <input
                  type="checkbox"
                  checked={dontShowAgain}
                  onChange={(event) => setDontShowAgain(event.target.checked)}
                  className="h-4 w-4 rounded border-forest/65 text-forest focus:ring-gold"
                />
                <span>Don&apos;t show again</span>
              </label>
            )}

            <button
              type="button"
              onClick={() => dismiss(dontShowAgain)}
              className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-sm bg-[#C8963E] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-gray-900 transition hover:bg-goldlight"
            >
              {popup.allow_dont_show_again && dontShowAgain ? "Hide Forever" : "Not Now"}
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}
