"use client";

import { site } from "@/config/site";
import { categories } from "@/data/verses";
import { useEffect, useState } from "react";

function NavSidebar({
  categories: cats,
  activeId,
  onNavigate,
}: {
  categories: typeof categories;
  activeId: string | null;
  onNavigate: (id: string) => void;
}) {
  return (
    <nav
      className="sidebar-scroll flex flex-col gap-0.5 overflow-y-auto py-6 pr-2"
      aria-label="Section navigation"
    >
      <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-indigo-200/90">
        Sections
      </p>
      {cats.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onNavigate(cat.id)}
          className={`rounded-lg px-3 py-2 text-left text-sm font-medium transition-all duration-200 ${
            activeId === cat.id
              ? "bg-white/20 text-white shadow-inner"
              : "text-indigo-100/90 hover:bg-white/10 hover:text-white"
          }`}
        >
          {cat.title}
        </button>
      ))}
    </nav>
  );
}

export default function LandingPage() {
  const [activeId, setActiveId] = useState<string | null>(categories[0]?.id ?? null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((e) => e.isIntersecting);
        if (intersecting.length === 0) return;
        const topmost = intersecting.reduce((a, b) =>
          (a.boundingClientRect?.top ?? 0) < (b.boundingClientRect?.top ?? 0) ? a : b
        );
        setActiveId(topmost.target.id);
      },
      { rootMargin: "-15% 0px -60% 0px", threshold: 0 }
    );
    categories.forEach((cat) => {
      const el = document.getElementById(cat.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-amber-50/30 to-indigo-50/40">
      {/* Left sidebar - fixed, scrollable */}
      <aside className="fixed left-0 top-0 z-30 h-screen w-64 shrink-0 border-r border-indigo-200/50 bg-gradient-to-b from-indigo-900 to-indigo-800 shadow-xl">
        <div className="flex h-full flex-col">
          <div className="border-b border-indigo-500/30 px-4 py-4">
            <h2 className="font-serif text-lg font-bold tracking-tight text-white">
              Rightly Dividing
            </h2>
            <p className="mt-0.5 text-xs text-indigo-200/80">2 Timothy 2:15</p>
          </div>
          <NavSidebar
            categories={categories}
            activeId={activeId}
            onNavigate={scrollToSection}
          />
        </div>
      </aside>

      {/* Main content */}
      <main className="min-h-screen flex-1 pl-64">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-indigo-100 bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500/90 px-8 py-16 text-white shadow-lg">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.08)_25%,transparent_25%,transparent_75%,rgba(255,255,255,.08)_75%)] bg-[length:24px_24px]" />
          <div className="relative mx-auto max-w-4xl">
            <h1 className="font-serif text-3xl font-bold tracking-tight drop-shadow sm:text-4xl md:text-5xl">
              Rightly Dividing the Word of Truth
            </h1>
            <p className="mt-4 text-lg text-white/95 sm:text-xl">
              KJV only · 흠정역 한글성경전서 · 95+ verses · 11 categories
            </p>
            <blockquote className="mt-8 rounded-xl bg-white/15 px-6 py-4 backdrop-blur-sm">
              <p className="font-serif text-lg italic leading-relaxed">
                &ldquo;Study to shew thyself approved unto God, a workman that needeth not to be
                ashamed, rightly dividing the word of truth.&rdquo;
              </p>
              <cite className="mt-2 block text-sm not-italic text-white/90">
                — 2 Timothy 2:15 (KJV)
              </cite>
            </blockquote>
          </div>
        </section>

        {/* Verse sections */}
        <div className="space-y-10 px-8 py-10">
          {categories.map((category, index) => (
            <section
              key={category.id}
              id={category.id}
              className="scroll-mt-6"
              data-section
            >
              <div
                className={`rounded-2xl border bg-white/90 p-6 shadow-md backdrop-blur-sm transition hover:shadow-lg ${
                  index % 3 === 0
                    ? "border-amber-200/80"
                    : index % 3 === 1
                      ? "border-indigo-200/80"
                      : "border-emerald-200/80"
                }`}
              >
                <div className="mb-4 flex items-baseline gap-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      index % 3 === 0
                        ? "bg-amber-100 text-amber-800"
                        : index % 3 === 1
                          ? "bg-indigo-100 text-indigo-800"
                          : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <h2 className="font-serif text-xl font-bold text-slate-800 md:text-2xl">
                    {category.title}
                  </h2>
                </div>
                <p className="mb-6 text-sm text-slate-600">{category.description}</p>

                <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-inner">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50">
                        <th className="w-[9rem] shrink-0 px-4 py-3 text-left font-serif text-xs font-bold uppercase tracking-wider text-slate-600">
                          Reference
                        </th>
                        <th className="px-4 py-3 text-left font-serif text-xs font-bold uppercase tracking-wider text-slate-600">
                          KJV
                        </th>
                        <th className="px-4 py-3 text-left font-serif text-xs font-bold uppercase tracking-wider text-slate-600">
                          흠정역 한글성경전서
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {category.verses.map((verse, idx) => (
                        <tr
                          key={`${verse.ref}-${idx}`}
                          className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50/80"
                        >
                          <td className="align-top px-4 py-3 font-serif text-sm font-semibold text-indigo-800">
                            {verse.ref}
                          </td>
                          <td className="align-top px-4 py-3 font-serif text-[15px] leading-relaxed text-slate-800">
                            {verse.kjv}
                          </td>
                          <td className="align-top px-4 py-3 text-[15px] leading-relaxed text-slate-700">
                            {verse.korean}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-slate-50/80 px-8 py-6 text-center text-sm text-slate-500">
          English: King James Version (KJV). Korean: 흠정역 한글성경전서. No other sources used.
        </footer>
      </main>

      {/* GitHub link - fixed bottom right */}
      <a
        href={site.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-slate-800 text-white shadow-lg transition hover:scale-110 hover:bg-slate-900 hover:shadow-xl"
        aria-label="Open on GitHub"
      >
        <svg
          className="h-6 w-6"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden
        >
          <path
            fillRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            clipRule="evenodd"
          />
        </svg>
      </a>
    </div>
  );
}
