"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV, OPPORTUNITIES, SITE, SOCIALS } from "@/content/site";
import { FORMSPREE_ENDPOINT, openMailApp, sendToFormspree } from "@/lib/formspree";
import { scrollTopIfCurrent } from "@/lib/scroll";

export default function Footer() {
  const pathname = usePathname();
  const [signup, setSignup] = useState<"idle" | "sending" | "sent" | "mailto" | "error">("idle");

  return (
    <footer className="bg-teal-deep text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold">{SITE.name}</p>
          <p className="mt-1 text-sm text-cream/70">{SITE.tagline}</p>
          <p className="mt-4 text-sm text-cream/80">{SITE.doctor}</p>
          <p className="text-sm text-cream/80">{SITE.city}</p>
          <a
            href={SITE.phoneHref}
            className="mt-3 inline-block rounded-full bg-gold px-4 py-2 text-sm font-semibold text-ink"
          >
            {SITE.phone}
          </a>
          <div className="mt-4 flex gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-cream/70 underline-offset-4 hover:text-gold hover:underline"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold tracking-wide uppercase text-cream/70">
            Explore
          </p>
          <ul className="mt-3 space-y-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={(e) => scrollTopIfCurrent(e, item.href, pathname)}
                  className="text-sm text-cream/85 hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm font-semibold tracking-wide uppercase text-cream/70">
            Opportunities
          </p>
          <ul className="mt-3 space-y-2">
            {OPPORTUNITIES.map((o) => (
              <li key={o.href}>
                <a
                  href={o.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-cream/85 hover:text-gold"
                >
                  {o.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold tracking-wide uppercase text-cream/70">
            Stay Connected
          </p>
          <p className="mt-3 text-sm text-cream/80">
            Join the mailing list for news, updates, and exclusive discounts.
          </p>
          <form
            className="mt-4 flex gap-2"
            onSubmit={async (e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const data = new FormData(form);
              const email = data.get("email");

              if (!FORMSPREE_ENDPOINT) {
                // No Formspree id configured yet: fall back to the visitor's email app.
                openMailApp("Mailing list signup", `Please add ${email} to the mailing list.`);
                setSignup("mailto");
                return;
              }

              data.set("_subject", "Mailing list signup");
              data.set("form", "newsletter");
              setSignup("sending");
              const ok = await sendToFormspree(data);
              if (ok) form.reset();
              setSignup(ok ? "sent" : "error");
            }}
          >
            <input
              name="email"
              type="email"
              required
              placeholder="Email address"
              className="w-full rounded-full border border-cream/30 bg-cream/10 px-4 py-2 text-sm text-cream placeholder:text-cream/50 focus:border-gold focus:outline-none"
            />
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <button
              type="submit"
              disabled={signup === "sending"}
              className="shrink-0 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-ink disabled:opacity-60"
            >
              {signup === "sending" ? "Joining…" : "Join"}
            </button>
          </form>
          <p role="status" aria-live="polite" className="mt-2 min-h-[1.25rem] text-xs text-cream/80">
            {signup === "sent" && "Thank you! You're on the list."}
            {signup === "mailto" && "Your email app should have opened. Just hit send there."}
            {signup === "error" &&
              `Sorry, that didn't go through. Please try again or email ${SITE.email}.`}
          </p>
        </div>
      </div>
      <div className="border-t border-cream/15">
        <p className="mx-auto max-w-6xl px-4 pt-5 text-xs leading-relaxed text-cream/70 sm:px-6">
          The information on this website is for educational purposes only and is not medical
          advice. Using this website or contacting the office through it does not create a
          doctor–patient relationship. In an emergency, call 911.{" "}
          <Link href="/disclaimer" className="underline hover:text-gold">
            Medical Disclaimer
          </Link>
        </p>
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-cream/60 sm:flex-row sm:px-6">
          <p>
            Copyright © {SITE.doctor}. All Rights Reserved.
            <span aria-hidden="true"> · </span>
            <Link href="/disclaimer" className="hover:text-gold">
              Medical Disclaimer
            </Link>
          </p>
          <p>Rebuilt with care from the original site archive.</p>
        </div>
      </div>
    </footer>
  );
}
