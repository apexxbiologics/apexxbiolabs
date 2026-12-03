
"use client";

import { useState } from "react";
import {
  FlaskConical,
  ShieldCheck,
  ClipboardCheck,
} from "lucide-react";

export default function MitoX2Page() {
  const [showPreviousCoa, setShowPreviousCoa] =
    useState(false);

  // =========================================================
  // PRODUCT INFORMATION
  // =========================================================

  const product = {
    id: "mitox2",
    name: "MITO-X 2.0",
    image: "/images/mitox2blue.png",
    path: "/products/mitox2",
    size: "600mg",
  };

  // =========================================================
  // BLEND COMPOSITION
  // =========================================================

  const composition = [
    {
      name: "NAD+",
      amount: "500mg",
    },
    {
      name: "MOTS-c",
      amount: "50mg",
    },
    {
      name: "5-Amino-1MQ",
      amount: "50mg",
    },
  ];

  // =========================================================
  // CERTIFICATES OF ANALYSIS
  // =========================================================

  const coaStatus = "Pending";

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <main className="min-h-screen bg-[#081526] text-white overflow-hidden">

      {/* =====================================================
          PRODUCT HERO
      ===================================================== */}

      <section className="relative px-5 md:px-10 py-10 md:py-14 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(96,165,250,0.10),transparent_55%)]" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 items-start">

            {/* PRODUCT IMAGE */}

            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-[520px] aspect-square rounded-[42px] overflow-hidden border border-blue-400/10 bg-white/[0.03] shadow-[0_0_30px_rgba(96,165,250,0.15)]">

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />

              </div>
            </div>

            {/* PRODUCT CARD */}

            <div className="rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-sm p-6 md:p-8">

              <p className="uppercase tracking-[0.3em] text-[#A5D8FF] text-xs mb-3">
                Research Blend
              </p>

              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-3">

                <h1 className="text-4xl md:text-5xl font-black text-white">
                  {product.name}
                </h1>

              </div>

              <p className="text-white/60 leading-relaxed mb-5">
                MITO-X 2.0 is a research blend containing NAD+,
                MOTS-c, and 5-Amino-1MQ. These individual
                compounds are studied in laboratory models
                involving mitochondrial-derived signaling,
                cellular redox processes, metabolic pathways,
                and NNMT-associated biochemical mechanisms.
                Analytical verification of the combined
                formulation is pending.
              </p>

              {/* PRODUCT BADGES */}

              <div className="flex flex-wrap items-center gap-3 mb-5">

                <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-bold uppercase tracking-widest">
                  {product.size}
                </span>

                <span className="rounded-full border border-blue-300/25 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#A5D8FF]">
                  Research Blend
                </span>

                <span className="text-yellow-300 text-sm font-semibold">
                  COA Pending
                </span>

              </div>

              <div className="h-px bg-white/10 mb-5" />

              {/* =================================================
                  BLEND COMPOSITION
              ================================================= */}

              <div className="mb-5">

                <div className="flex items-center justify-between gap-4 mb-3">

                  <p className="uppercase tracking-widest text-white/45 text-xs">
                    Blend Composition
                  </p>

                  <p className="text-[#A5D8FF] text-xs font-semibold">
                    600mg Total
                  </p>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">

                  {composition.map((item) => (

                    <div
                      key={item.name}
                      className="relative min-h-[92px] rounded-[18px] border border-white/10 bg-white/[0.025] px-2 py-3 flex flex-col items-center justify-center"
                    >

                      <p className="font-black text-white text-sm">
                        {item.name}
                      </p>

                      <p className="text-[#A5D8FF] font-semibold text-sm mt-1">
                        {item.amount}
                      </p>

                      <p className="text-[9px] uppercase tracking-[0.14em] text-white/40 mt-1">
                        Nominal Content
                      </p>

                    </div>

                  ))}

                </div>

              </div>

              {/* DOCUMENTATION STATUS */}

              <div className="rounded-xl border border-blue-400/20 bg-blue-500/10 px-4 py-3 mb-5">

                <p className="text-center text-blue-100 text-xs font-semibold uppercase tracking-wider">
                  Certificate of Analysis Pending
                </p>

              </div>

              {/* COA LINK */}

              <a
                href="#certificate-of-analysis"
                className="block text-center mt-4 text-xs uppercase tracking-widest text-[#A5D8FF] hover:text-white transition-all"
              >
                View Certificate of Analysis Status →
              </a>

            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CERTIFICATE OF ANALYSIS
          LATEST + PREVIOUS HISTORY
          MATCHING ORIGINAL MITO-X DESIGN
      ===================================================== */}

      <section
        id="certificate-of-analysis"
        className="px-6 md:px-10 pb-12 scroll-mt-24"
      >

        <div className="max-w-7xl mx-auto rounded-[28px] border border-white/10 bg-white/[0.04] p-6">

          {/* =================================================
              LATEST MITO-X 2.0 COA
          ================================================= */}

          <div className="grid md:grid-cols-[1fr_auto] gap-5 items-center">

            <div>

              <p className="uppercase tracking-[0.3em] text-[#A5D8FF] text-xs mb-2">
                Analytical Documentation
              </p>

              <h3 className="text-2xl font-black text-white mb-4">
                Latest Certificate of Analysis
              </h3>

              <div className="flex flex-wrap gap-2">

                <span className="px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 text-sm font-semibold">
                  Testing Pending
                </span>

                <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#A5D8FF] text-sm font-semibold">
                  600mg Nominal Content
                </span>

                <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#A5D8FF] text-sm font-semibold">
                  NAD+: 500mg
                </span>

                <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#A5D8FF] text-sm font-semibold">
                  MOTS-c: 50mg
                </span>

                <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#A5D8FF] text-sm font-semibold">
                  5-Amino-1MQ: 50mg
                </span>

              </div>

              <p className="text-white/50 text-sm leading-relaxed mt-4">
                The Certificate of Analysis for MITO-X 2.0
                is currently pending. The amounts listed
                above represent nominal formulation content,
                not independently measured analytical results.
                Verified laboratory documentation will be
                published when available.
              </p>

            </div>

            <div className="md:text-right">

              <p className="text-4xl font-black text-[#A5D8FF]">
                {coaStatus}
              </p>

              <p className="uppercase tracking-widest text-white/40 text-xs">
                Analytical Results
              </p>

              <span className="inline-flex mt-3 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-white/40 text-sm font-semibold">
                COA Not Yet Available
              </span>

            </div>

          </div>

          {/* =================================================
              COA HISTORY — EXPANDABLE
          ================================================= */}

          <div className="mt-6 border-t border-white/10 pt-5">

            <button
              type="button"
              aria-expanded={showPreviousCoa}
              onClick={() =>
                setShowPreviousCoa((prev) => !prev)
              }
              className="w-full rounded-full border border-white/10 bg-white/[0.04] py-3 text-xs uppercase tracking-widest text-white/80 hover:border-blue-400/50 hover:bg-white/[0.07] transition-all"
            >

              {showPreviousCoa
                ? "Hide Previous COAs"
                : "View Previous COAs"}

            </button>

            {showPreviousCoa && (

              <div className="mt-5 space-y-4">

                {/* ===========================================
                    PREVIOUS MITO-X 2.0 COAs
                =========================================== */}

                <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">

                  <div className="grid md:grid-cols-[1fr_auto] gap-5 items-center">

                    <div>

                      <p className="uppercase tracking-[0.3em] text-[#A5D8FF] text-xs mb-2">
                        Certificate History
                      </p>

                      <h3 className="text-xl font-black text-white mb-4">
                        Previous Certificates of Analysis
                      </h3>

                      <p className="text-white/50 text-sm">
                        No previous MITO-X 2.0 certificates
                        are currently available.
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            )}

          </div>

        </div>

      </section>

      {/* =====================================================
          QUALITY
      ===================================================== */}

      <section className="px-6 md:px-10 pb-10">

        <div className="max-w-7xl mx-auto rounded-[28px] border border-white/10 bg-white/[0.04] p-7 grid grid-cols-1 md:grid-cols-4 gap-6">

          {[
            {
              Icon: FlaskConical,
              title: "Research Use Only",
              text:
                "Strictly for laboratory research.",
            },
            {
              Icon: ShieldCheck,
              title: "Testing Pending",
              text:
                "Independent analytical results are not yet available.",
            },
            {
              Icon: ClipboardCheck,
              title: "Batch Documentation",
              text:
                "Lot-specific analytical documentation is pending.",
            },
            {
              Icon: ShieldCheck,
              title: "600mg Blend",
              text:
                "Three research compounds with a combined nominal content of 600mg.",
            },
          ].map(({ Icon, title, text }) => (

            <div key={title} className="flex gap-4">

              <Icon
                className="text-[#A5D8FF]"
                size={28}
              />

              <div>

                <h3 className="text-white uppercase tracking-widest font-bold text-xs">
                  {title}
                </h3>

                <p className="text-white/50 text-sm mt-1">
                  {text}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* =====================================================
          RESEARCH PROFILE
      ===================================================== */}

      <section className="px-6 md:px-10 pb-14">

        <div className="max-w-7xl mx-auto rounded-[32px] border border-white/10 bg-white/[0.04] p-8">

          <p className="uppercase tracking-[0.3em] text-[#A5D8FF] text-xs mb-3">
            Research Profile
          </p>

          <h2 className="text-3xl font-black text-white mb-4">
            MITO-X 2.0 Research Overview
          </h2>

          <p className="text-white/65 leading-relaxed max-w-4xl mb-7">
            MITO-X 2.0 contains NAD+, MOTS-c, and
            5-Amino-1MQ, compounds studied individually
            in laboratory research models involving
            mitochondrial signaling, cellular redox
            reactions, metabolic regulation, and
            NNMT-associated biochemical pathways.
            Research findings concerning the individual
            compounds do not establish the properties,
            safety, or efficacy of the combined formulation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

            {[
              [
                "NAD+ Research",
                "Studied in cellular redox reactions, coenzyme activity, and metabolic pathways.",
              ],
              [
                "MOTS-c Research",
                "Evaluated in laboratory models involving mitochondrial-derived signaling and metabolic regulation.",
              ],
              [
                "5-Amino-1MQ Research",
                "Investigated in experimental models involving NNMT-associated biochemical pathways.",
              ],
              [
                "Storage",
                "Follow the manufacturer's verified storage instructions. Product-specific stability data have not been established here.",
              ],
            ].map(([title, text]) => (

              <div
                key={title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >

                <h3 className="text-white font-bold mb-2">
                  {title}
                </h3>

                <p className="text-white/55 text-sm leading-relaxed">
                  {text}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          INDIVIDUAL BLEND COMPONENTS
      ===================================================== */}

      <section className="px-6 md:px-10 pb-14">

        <div className="max-w-7xl mx-auto">

          <p className="uppercase tracking-[0.3em] text-[#A5D8FF] text-xs mb-2">
            Blend Composition
          </p>

          <h2 className="text-3xl font-black text-white mb-6">
            Individual Research Compounds
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            {[
              {
                name: "NAD+",
                amount: "500mg",
                image: "/images/nadblue.png",
                text:
                  "Research involving cellular redox reactions, coenzyme activity, and metabolic pathways.",
              },
              {
                name: "MOTS-c",
                amount: "50mg",
                image: "/images/motscblue.png",
                text:
                  "Studied in laboratory models involving mitochondrial-derived signaling and metabolic regulation.",
              },
              {
                name: "5-Amino-1MQ",
                amount: "50mg",
                image: "/images/5amino1mqblue.png",
                text:
                  "Investigated in research involving NNMT-associated biochemical pathways.",
              },
            ].map((item) => (

              <div
                key={item.name}
                className="group rounded-[26px] border border-white/10 bg-white/[0.04] p-4"
              >

                <div className="rounded-[22px] overflow-hidden mb-4 bg-[#93C5FD] h-[200px]">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain p-4"
                  />

                </div>

                <div className="flex items-center justify-between gap-3 mb-2">

                  <h3 className="text-xl font-black text-white">
                    {item.name}
                  </h3>

                  <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1 text-[#A5D8FF] text-xs font-bold">
                    {item.amount}
                  </span>

                </div>

                <p className="text-white/55 text-sm leading-relaxed">
                  {item.text}
                </p>

                <span className="inline-block mt-3 text-white/40 text-xs uppercase tracking-widest">
                  Nominal Formulation Content
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          DISCLAIMERS
      ===================================================== */}

      {[
        {
          title: "FDA Disclaimer",
          text:
            "These statements have not been evaluated by the U.S. Food and Drug Administration. This material is not intended to diagnose, treat, cure, or prevent any disease. It is intended strictly for lawful laboratory research use only and is not for human or veterinary consumption.",
        },
        {
          title: "Research Use Notice",
          text:
            "This material is intended solely for lawful laboratory research purposes and is not intended for human consumption, veterinary use, medical use, diagnosis, treatment, cure, or prevention of disease. Apexx Biolabs does not provide dosing instructions, treatment recommendations, medical advice, or guidance regarding human use.",
        },
      ].map((section) => (

        <section
          key={section.title}
          className="px-6 md:px-10 pb-10"
        >

          <div className="max-w-7xl mx-auto rounded-[26px] border border-white/10 bg-white/[0.04] p-6">

            <h3 className="text-[#A5D8FF] font-bold uppercase tracking-[0.25em] text-xs mb-3">
              {section.title}
            </h3>

            <p className="text-white/55 text-sm leading-relaxed">
              {section.text}
            </p>

          </div>

        </section>

      ))}

    </main>
  );
}
