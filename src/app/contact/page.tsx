"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/content/site";
import { FORMSPREE_ENDPOINT, openMailApp, sendToFormspree } from "@/lib/formspree";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mailto" | "error">("idle");

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <p className="text-sm font-semibold tracking-[0.2em] text-teal uppercase">
        Get in Touch
      </p>
      <h1 className="font-display mt-2 text-4xl font-semibold text-ink sm:text-5xl">
        Contact Dr. Aruna Bakhru
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">
        Please complete the form below and your message will be sent to the office. We
        will return your email as soon as possible. Thank you!
      </p>

      <div className="mt-8 rounded-2xl border border-gold/50 bg-gold-soft p-5 text-sm leading-relaxed text-ink">
        <p className="font-semibold">Important</p>
        <p className="mt-1">
          If this is an emergency, please contact your own doctor or go to the ER.
          Contact Dr. Bakhru at {SITE.phone} in an emergency only if she is your
          established primary.
        </p>
        <p className="mt-3">
          Sending a message does not create a doctor–patient relationship, and messages are not
          a secure way to share health information. Please do not include test results or other
          private medical details; call the office instead. See our{" "}
          <Link href="/disclaimer" className="font-semibold underline">
            Medical Disclaimer
          </Link>
          .
        </p>
      </div>

      <div className="mt-10 grid gap-10 md:grid-cols-5">
        <div className="md:col-span-3">
          {status === "sent" || status === "mailto" ? (
            <div className="rounded-3xl border border-teal-soft bg-teal-soft/50 p-10 text-center">
              <p className="font-display text-2xl font-semibold text-teal-deep">
                Thank you!
              </p>
              <p className="mt-3 text-ink-soft">
                {status === "sent"
                  ? "Your message was sent to the office. We will get back to you soon."
                  : "Your email app should have opened with your message addressed to the office. Just hit send there and we will get back to you soon."}
              </p>
            </div>
          ) : (
            <form
              className="space-y-5 rounded-3xl border border-teal-soft bg-cream p-7 sm:p-8"
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const data = new FormData(form);
                const first = data.get("first");
                const last = data.get("last");
                const email = data.get("email");
                const message = data.get("message");
                const subject = `Website contact from ${first} ${last}`;

                if (!FORMSPREE_ENDPOINT) {
                  // No Formspree id configured yet: fall back to the visitor's email app.
                  openMailApp(subject, `Name: ${first} ${last}\nEmail: ${email}\n\n${message}`);
                  setStatus("mailto");
                  return;
                }

                data.set("name", `${first} ${last}`);
                data.set("_subject", subject);
                setStatus("sending");
                setStatus((await sendToFormspree(data)) ? "sent" : "error");
              }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-ink">First name *</span>
                  <input
                    name="first"
                    required
                    className="mt-1 w-full rounded-xl border border-teal-soft bg-white px-4 py-2.5 text-ink focus:border-teal focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-ink">Last name *</span>
                  <input
                    name="last"
                    required
                    className="mt-1 w-full rounded-xl border border-teal-soft bg-white px-4 py-2.5 text-ink focus:border-teal focus:outline-none"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-semibold text-ink">Email *</span>
                <input
                  name="email"
                  type="email"
                  required
                  className="mt-1 w-full rounded-xl border border-teal-soft bg-white px-4 py-2.5 text-ink focus:border-teal focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-ink">Message *</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="mt-1 w-full rounded-xl border border-teal-soft bg-white px-4 py-2.5 text-ink focus:border-teal focus:outline-none"
                />
              </label>
              {/* honeypot: people never see this, spam bots fill it in */}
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
                disabled={status === "sending"}
                className="w-full rounded-full bg-teal py-3 text-sm font-semibold text-cream hover:bg-teal-deep disabled:opacity-60 sm:w-auto sm:px-10"
              >
                {status === "sending" ? "Sending…" : "Send Message"}
              </button>
              <p role="status" aria-live="polite" className="min-h-[1.25rem] text-sm text-red-800">
                {status === "error" &&
                  `Sorry, your message could not be sent. Please try again, call ${SITE.phone}, or email ${SITE.email}.`}
              </p>
            </form>
          )}
        </div>

        <div className="md:col-span-2">
          <div className="rounded-3xl bg-teal-deep p-7 text-cream">
            <p className="text-sm font-semibold tracking-wide uppercase text-cream/70">
              Office
            </p>
            <p className="font-display mt-3 text-xl font-semibold">{SITE.doctor}</p>
            <p className="mt-1 text-cream/80">{SITE.city}</p>
            <a
              href={SITE.phoneHref}
              className="mt-4 inline-block rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink"
            >
              {SITE.phone}
            </a>
            <p className="mt-6 text-sm text-cream/70">
              Prefer email? Write to us at{" "}
              <a href={`mailto:${SITE.email}`} className="text-gold underline">
                {SITE.email}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
