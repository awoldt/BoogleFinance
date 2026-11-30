import { Link } from "react-router";
import type { Route } from "./+types/privacy";
import { BackIcon } from "~/components/icons";
import { FooterLinks } from "~/components/footer-links";
import { seoMeta } from "~/lib/seo";
import { Brand } from "~/components/brand";
import { ThemeToggle } from "~/components/theme-toggle";

export function meta({}: Route.MetaArgs) {
  return seoMeta({
    title: "Privacy · Boogle Finance",
    description:
      "What Boogle Finance collects, why, and the choices you have.",
  });
}

const sections = [
  {
    title: "No tracking",
    body: (
      <p>
        We don’t use analytics or tracking tools, there are no accounts, and
        there are no ads. We don’t know who you are or what you look at.
      </p>
    ),
  },
  {
    title: "Stored in your browser",
    body: (
      <p>
        Your watchlist is saved in a cookie in your browser, and your theme and
        sort order are saved in its local storage. They hold only ticker
        symbols and display preferences, and they stay on your device until you
        clear them.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <div className="min-h-screen bg-canvas">
      <main className="w-full px-4 py-6 sm:px-10 sm:py-8 md:px-[max(4rem,12vw)] xl:px-[22vw]">
        <div className="mb-4">
          <Brand compact />
        </div>
        <Link
          to="/"
          className="-ml-2 inline-flex items-center gap-1 rounded-full py-1 pr-3 pl-1 text-sm font-medium text-link hover:bg-hover"
        >
          <BackIcon className="h-5 w-5" />
          Watchlist
        </Link>

        <h1 className="mt-6 text-2xl font-normal text-ink">Privacy</h1>
        <p className="mt-2 text-sm text-faint">Last updated November 29, 2026</p>

        <div className="mt-6 rounded-2xl border border-line bg-hero p-5 shadow-[var(--shadow)]">
          <p className="text-[15px] leading-relaxed text-ink">
            We don’t really track you. Your watchlist is just stored in your
            browser.
          </p>
        </div>

        <div className="mt-8 space-y-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-base font-medium text-ink">
                {section.title}
              </h2>
              <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted">
                {section.body}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
          <FooterLinks />
          <ThemeToggle />
        </div>
      </main>
    </div>
  );
}
