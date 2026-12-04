import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { getFaqs } from "@/data/faq";
import { createTranslator, localizePath } from "@/i18n";

export default function FAQSection({ locale = "en" } = {}) {
  const t = createTranslator(locale);
  const faqs = getFaqs(locale);
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-28 border-y border-line bg-beige px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <h2
          id="faq-heading"
          className="mb-10 text-center text-4xl font-semibold text-emerald md:text-5xl lg:text-6xl"
        >
          {t("Frequently Asked Questions")}
        </h2>

        <div className="space-y-4">
          {faqs.map(({ question, answer, link }) => (
            <details key={question} className="group rounded-xl border border-line bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 font-semibold text-emerald focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden sm:px-6 lg:px-7 lg:py-5 lg:text-lg">
                {question}
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 text-gold-ink group-open:rotate-180 motion-safe:transition-transform"
                />
              </summary>

              <div className="border-t border-line px-5 py-4 text-sm leading-7 text-foreground sm:px-6 lg:px-7 lg:text-base">
                <p>{answer}</p>
                <Link href={localizePath(link.href, locale)} className="mt-2 inline-block font-semibold text-emerald underline underline-offset-4">
                  {link.label}
                </Link>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
