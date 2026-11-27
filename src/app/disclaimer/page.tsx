import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Medical Disclaimer",
  description:
    "This website is for information and education only. It is not medical advice, and using it does not create a doctor-patient relationship.",
};

const SECTIONS = [
  {
    title: "Not medical advice",
    body: [
      "Everything on this website, including articles, videos, product descriptions, testimonials, and any other text, images, or links, is for general information and education only. It is not medical advice, and it is not meant to diagnose, treat, cure, or prevent any condition.",
      "Nothing here recommends a particular course of action for any individual, and the information may not apply to your situation. Please talk with a qualified health care professional about your own diagnosis, treatment, and health concerns, and do not delay or disregard professional advice because of something you read here.",
    ],
  },
  {
    title: "No doctor–patient relationship",
    body: [
      `Visiting this website, reading its content, sending a message through the contact form, emailing the office, or joining the mailing list does not create a doctor–patient relationship between you and ${SITE.doctor}, ${SITE.name}, or anyone associated with them.`,
      `A doctor–patient relationship begins only after the office has agreed to see you as a patient and you have been evaluated. To become a patient or to ask about an appointment, please call the office at ${SITE.phone}.`,
    ],
  },
  {
    title: "Your messages and privacy",
    body: [
      "We will never sell or give your email address to any person or company.",
      `Messages sent through this website or by email travel over the internet and, for the contact form, through a third-party form service, so they are not a secure way to share health information. Please do not include test results, symptoms, or other private medical details. Call the office at ${SITE.phone} instead.`,
    ],
  },
  {
    title: "Products, supplements, and results",
    body: [
      "No treatment method or product on this website is represented as a cure for anything. Statements about supplements and other products have not been evaluated by the Food and Drug Administration, and those products are not intended to diagnose, treat, cure, or prevent any disease.",
      "Any substance taken for health purposes, including water, carries some risk of side effects or interactions for some people. Please check with your own health care professional before starting anything new, especially if you are pregnant, nursing, taking medication, or managing a medical condition.",
    ],
  },
  {
    title: "Product links and affiliate disclosure",
    body: [
      "Some links on this website, including links to Shaklee, Young Living, Thorne, and Amazon, are affiliate or referral links. If you buy through them, the practice may earn a commission or credit at no extra cost to you.",
    ],
  },
  {
    title: "Testimonials",
    body: [
      "Testimonials are shared with the permission of the people who wrote them, and none have been paid for their accounts. Permission may be withdrawn, and the material removed, at any time. One person's experience is not a promise or guarantee of what will happen for you, and individual results vary.",
    ],
  },
  {
    title: "Articles and outside content",
    body: [
      "Many articles here were written by others or are older material, and some may be out of date. Opinions are presented as opinions, and the views of outside authors are their own. Links to other websites are provided for convenience and are not endorsements. If you find an error or something misleading, please let us know.",
    ],
  },
  {
    title: "Limitation of liability",
    body: [
      `Neither ${SITE.name}, nor ${SITE.doctor}, nor any associates, affiliates, or authors will be held liable for any damages or harm caused by the use, misuse, or misinterpretation of any material presented on this website. You use the information here at your own risk.`,
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-sm font-semibold tracking-[0.2em] text-teal uppercase">Legal</p>
      <h1 className="font-display mt-2 text-4xl font-semibold text-ink sm:text-5xl">
        Medical Disclaimer
      </h1>

      <div className="mt-8 rounded-2xl border border-gold/50 bg-gold-soft p-6 text-ink">
        <ul className="space-y-2 text-[15px] leading-relaxed">
          <li>
            <strong>For information only.</strong> This website is educational and is not medical
            advice.
          </li>
          <li>
            <strong>No doctor–patient relationship.</strong> Using this website or contacting the
            office through it does not make you a patient.
          </li>
          <li>
            <strong>Emergencies:</strong> do not use this website, email, or the contact form for a
            medical emergency. Call 911 or go to the nearest emergency room.
          </li>
        </ul>
      </div>

      <div className="mt-10 space-y-9">
        {SECTIONS.map((s) => (
          <section key={s.title}>
            <h2 className="font-display text-2xl font-semibold text-ink">{s.title}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-ink-soft">
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-12 text-sm text-ink-soft">
        Questions? <Link href="/contact" className="font-semibold text-teal underline">Contact the office</Link>{" "}
        or call {SITE.phone}. Last updated November 2026.
      </p>
    </div>
  );
}
