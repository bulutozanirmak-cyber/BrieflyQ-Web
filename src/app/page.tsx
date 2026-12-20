import HeroMemo from "@/app/_components/hero-memo";
import DossierArchive from "@/app/_components/dossier-archive";
import Newsletter from "@/app/_components/newsletter";
import AdSlot from "@/app/_components/ad-slot";
import { getAllPosts } from "@/lib/api";
import { SITE_URL } from "@/lib/constants";

export default function Index() {
  const allPosts = getAllPosts();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What does BrieflyQ cover?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "BrieflyQ publishes briefs on U.S. securities enforcement and antitrust actions, built from the official releases of the SEC and the FTC. Every brief links to the release it quotes.",
        },
      },
      {
        "@type": "Question",
        name: "How often is BrieflyQ intelligence updated?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "New briefs appear when the SEC or the FTC publishes a release that meets BrieflyQ's editorial checks.",
        },
      },
      {
        "@type": "Question",
        name: "Who are the primary readers of BrieflyQ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "BrieflyQ is engineered for General Counsel, corporate board members, private equity transaction partners, merger arbitrageurs, and institutional asset managers.",
        },
      },
    ],
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Atmospheric Obsidian Radial Mesh Lighting */}
      <div className="absolute inset-0 pointer-events-none -z-10 obsidian-ambient-mesh" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[550px] bg-gradient-to-b from-[#D4AF37]/[0.05] via-[#10B981]/[0.02] to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-[800px] right-0 w-[600px] h-[600px] bg-radial from-[#38BDF8]/[0.025] to-transparent blur-3xl pointer-events-none -z-10" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Editorial Desk Telemetry Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-[#1E2536]/80 text-xs text-[#8E95A5]">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] font-bold text-[10px] uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></span>
              Editorial Desk
            </span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="font-mono text-[#BAC1D2] text-[11px] hidden sm:inline">
              SEC • FTC • OFFICIAL RELEASES
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-medium text-[#7A8294]">
            <span className="hidden md:inline">Source-Linked Briefing</span>
            <span className="text-slate-600 hidden md:inline">•</span>
            <span className="text-[#D4AF37] font-semibold tracking-wide">Primary Source Links</span>
          </div>
        </div>

        {allPosts.length === 0 ? (
          <>
            <section className="mb-14 rounded-2xl border border-[#1E2536] bg-[#0B0E14] p-8 sm:p-12">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] font-bold text-[10px] uppercase tracking-wider">
                Editorial Desk
              </span>
              <h1 className="mt-5 font-serif text-3xl sm:text-4xl font-bold text-[#F2F4F8] leading-tight">
                Source-linked briefs are on their way
              </h1>
              <p className="mt-4 max-w-2xl text-[#BAC1D2] leading-relaxed">
                BrieflyQ is rebuilding its daily briefing so that every item links to the court opinion, filing or agency release it describes. New briefs will appear here as they are verified.
              </p>
            </section>
            <Newsletter />
          </>
        ) : (
        <>
        {/* 2-Column Institutional Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14">
          <HeroMemo post={allPosts[0]} slug={allPosts[0]?.slug} />
        </div>

        {/* Institutional Underwriting / Placement Slot */}
        <AdSlot slotType="leaderboard" className="mb-14" />

        {/* Complete Executive Dossiers Index with Instant Search & Category Filter */}
        <DossierArchive />

        {/* Newsletter Syndicate */}
        <Newsletter />
        </>
        )}
      </main>
    </div>
  );
}
