import Link from "next/link";
import Container from "@/app/_components/container";

export const metadata = {
  title: "About BrieflyQ | Institutional Profile & Editorial Desk",
  description:
    "BrieflyQ institutional profile, editorial desk, primary source verification doctrine, and mission covering the Delaware Court of Chancery, Wall Street M&A, and Federal Agencies.",
};

export default function AboutPage() {
  return (
    <main className="py-12">
      <Container>
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="text-[#D4AF37] hover:text-[#FAF7F2] text-xs uppercase tracking-wider font-bold inline-flex items-center gap-1.5 transition mb-8"
          >
            &larr; Return to Intelligence Dashboard
          </Link>

          <div className="border-b border-[#1E2536] pb-6 mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] block mb-2">
              Institutional Profile
            </span>
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-tight leading-tight mb-4">
              Intelligence Engineered for Legal & Capital Leaders
            </h1>
            <p className="text-sm text-[#8E95A5]">
              BrieflyQ Editorial Desk
            </p>
          </div>

          <div className="space-y-10 text-base text-[#BAC1D2] leading-relaxed">
            {/* Mission Section */}
            <section className="bg-[#0F1218] border border-[#1E2536] rounded-lg p-7 space-y-4">
              <h2 className="text-2xl font-serif font-bold text-[#EAD7BA]">
                The BrieflyQ Mandate
              </h2>
              <p className="text-sm text-[#8E95A5] leading-relaxed">
                BrieflyQ was founded on a singular premise: general counsel, corporate board directors, private equity sponsors, and arbitrage desks do not have time for secondhand wire reports, unverified speculation, or editorial filler.
              </p>
              <p className="text-sm text-[#8E95A5] leading-relaxed">
                We turn enforcement and antitrust releases from the <strong className="text-white">SEC</strong> and the <strong className="text-white">FTC</strong> into concise Bottom Line Up Front (BLUF) briefs, each quoted from the agency&apos;s own release and linked to it.
              </p>
            </section>

            {/* Editorial Desk */}
            <section className="bg-[#0F1218] border border-[#1E2536] rounded-lg p-7 space-y-4">
              <h2 className="text-2xl font-serif font-bold text-[#EAD7BA]">
                The Editorial Desk
              </h2>
              <p className="text-sm text-[#8E95A5] leading-relaxed">
                Briefs are published under the BrieflyQ Editorial Desk byline. Each brief quotes the official release it covers and ends with a table that links to that release on the agency&apos;s own website.
              </p>
            </section>

            {/* Verification & Conflict Policy */}
            <section className="bg-[#0F1218] border border-[#1E2536] rounded-lg p-7 space-y-4">
              <h2 className="text-xl font-serif font-bold text-[#EAD7BA]">
                Independence & Verification Principles
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded bg-[#141822] border border-[#232A3D]">
                  <strong className="text-white block text-sm font-semibold mb-1">
                    Primary Sourced Only
                  </strong>
                  <p className="text-xs text-[#8E95A5]">
                    No reporting on rumors. Every brief quotes an official agency release and links to it.
                  </p>
                </div>
                <div className="p-4 rounded bg-[#141822] border border-[#232A3D]">
                  <strong className="text-white block text-sm font-semibold mb-1">
                    Strict Independence
                  </strong>
                  <p className="text-xs text-[#8E95A5]">
                    BrieflyQ does not accept payment to cover, omit or reword any matter.
                  </p>
                </div>
              </div>
            </section>

            {/* Contact & Submissions */}
            <section className="border-t border-[#1E2536] pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-serif font-bold text-white mb-1">
                  Institutional Inquiries & Docket Submissions
                </h3>
                <p className="text-xs text-[#8E95A5]">
                  To submit official unsealed court filings, contact the editorial desk directly:
                </p>
              </div>
              <a
                href="mailto:contact@brieflyq.com"
                className="px-5 py-2.5 rounded bg-[#141822] border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-bold text-xs uppercase tracking-wider transition whitespace-nowrap"
              >
                contact@brieflyq.com
              </a>
            </section>
          </div>
        </div>
      </Container>
    </main>
  );
}
