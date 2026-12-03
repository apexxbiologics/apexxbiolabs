
"use client";

import {
  FlaskConical,
  ShieldCheck,
  ClipboardCheck,
  Microscope,
  FileText,
  Clock,
  ArrowLeft,
} from "lucide-react";

/* =========================================================
   PRODUCT
========================================================= */

const product = {
  id: "mitox2",
  name: "MITO-X 2.0",
  strength: "600 mg",
  image: "/images/mitox2blue.png",
  path: "/products/mitox2",
};

/* =========================================================
   BLEND COMPOSITION
========================================================= */

const composition = [
  {
    name: "NAD+",
    amount: "500 mg",
    fullName: "Nicotinamide Adenine Dinucleotide",
    percentage: 83.33,
  },
  {
    name: "MOTS-C",
    amount: "50 mg",
    fullName: "Mitochondrial-Derived Peptide",
    percentage: 8.33,
  },
  {
    name: "5-Amino-1MQ",
    amount: "50 mg",
    fullName: "5-Amino-1-Methylquinolinium",
    percentage: 8.33,
  },
];

/* =========================================================
   PAGE
========================================================= */

export default function MitoX2Page() {
  return (
    <main className="min-h-screen bg-[#081526] text-white overflow-hidden">

      {/* =====================================================
          PRODUCT HERO
      ===================================================== */}

      <section className="relative px-5 md:px-10 py-10 md:py-14 overflow-hidden">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(96,165,250,0.10),transparent_55%)]" />

        <div className="relative z-10 max-w-7xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-10 items-start">

            {/* PRODUCT IMAGE */}

            <div className="flex items-center justify-center">

              <div className="relative w-full max-w-[520px] aspect-square rounded-[32px] md:rounded-[42px] overflow-hidden border border-blue-400/10 bg-white/[0.03] shadow-[0_0_30px_rgba(96,165,250,0.15)]">

                <img
                  src={product.image}
                  alt={`${product.name} ${product.strength}`}
                  className="w-full h-full object-cover"
                />

              </div>

            </div>

            {/* PRODUCT INFORMATION */}

            <div className="rounded-[28px] md:rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-sm p-6 md:p-8">

              <p className="uppercase tracking-[0.3em] text-[#A5D8FF] text-xs mb-3">
                Laboratory Research Blend
              </p>

              <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
                {product.name}
              </h1>

              <p className="text-white/60 leading-relaxed mb-5">
                A three-component laboratory research blend
                containing NAD+, MOTS-C, and 5-Amino-1MQ,
                with a combined nominal content of 600 mg.
                Intended strictly for laboratory research
                and analytical applications.
              </p>

              {/* PRODUCT BADGES */}

              <div className="flex flex-wrap items-center gap-3 mb-6">

                <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#A5D8FF]">
                  600 mg
                </span>

                <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-bold uppercase tracking-widest">
                  3 Components
                </span>

                <span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-xs font-semibold text-yellow-200">
                  COA Pending
                </span>

              </div>

              <div className="h-px bg-white/10 mb-6" />

              {/* BLEND COMPOSITION */}

              <p className="uppercase tracking-[0.25em] text-[#A5D8FF] text-xs mb-4">
                Blend Composition
              </p>

              <div className="space-y-3">

                {composition.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4"
                  >

                    <div className="min-w-0">

                      <h3 className="text-white font-bold text-base">
                        {item.name}
                      </h3>

                      <p className="text-white/40 text-xs mt-1">
                        {item.fullName}
                      </p>

                    </div>

                    <p className="shrink-0 text-[#A5D8FF] font-black text-lg">
                      {item.amount}
                    </p>

                  </div>
                ))}

              </div>

              {/* TOTAL CONTENT */}

              <div className="flex items-center justify-between mt-5 pt-5 border-t border-white/10">

                <p className="uppercase tracking-widest text-white/50 text-xs">
                  Total Nominal Content
                </p>

                <p className="text-2xl font-black text-white">
                  600 mg
                </p>

              </div>

              {/* COMPOSITION BAR */}

              <div className="flex h-2 rounded-full overflow-hidden gap-1 mt-5">

                <div className="w-[83.33%] bg-blue-400 rounded-full" />

                <div className="w-[8.33%] bg-blue-200 rounded-full" />

                <div className="w-[8.33%] bg-white/70 rounded-full" />

              </div>

              {/* DOCUMENTATION NOTICE */}

              <div className="rounded-xl border border-blue-400/20 bg-blue-500/10 px-4 py-3 mt-6">

                <p className="text-center text-blue-100 text-xs font-semibold uppercase tracking-wider">
                  Analytical Documentation Pending
                </p>

              </div>

              <a
                href="#certificate"
                className="block text-center mt-5 text-xs uppercase tracking-widest text-[#A5D8FF] hover:text-white transition-all"
              >
                View Documentation Status ↓
              </a>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          CERTIFICATE OF ANALYSIS
      ===================================================== */}

      <section
        id="certificate"
        className="px-5 md:px-10 pb-10 scroll-mt-24"
      >

        <div className="max-w-7xl mx-auto rounded-[28px] border border-white/10 bg-white/[0.04] p-6 md:p-8">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            <div>

              <p className="uppercase tracking-[0.3em] text-[#A5D8FF] text-xs mb-2">
                Analytical Documentation
              </p>

              <h2 className="text-2xl font-black text-white mb-3">
                Certificate of Analysis
              </h2>

              <p className="text-white/55 text-sm leading-relaxed max-w-2xl">
                The Certificate of Analysis for MITO-X 2.0
                is currently pending. Analytical documentation
                will be published once laboratory testing
                is completed and the results are available.
              </p>

            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-yellow-400/15 bg-yellow-400/[0.06] px-5 py-4">

              <Clock
                size={22}
                className="text-yellow-200"
              />

              <div>

                <p className="text-yellow-200 font-bold text-sm">
                  Testing Pending
                </p>

                <p className="text-white/40 text-xs mt-1">
                  COA not yet available
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          PRODUCT SPECIFICATIONS
      ===================================================== */}

      <section className="px-5 md:px-10 pb-10">

        <div className="max-w-7xl mx-auto rounded-[28px] border border-white/10 bg-white/[0.04] p-6 md:p-8">

          <p className="uppercase tracking-[0.3em] text-[#A5D8FF] text-xs mb-3">
            Product Specifications
          </p>

          <h2 className="text-2xl md:text-3xl font-black text-white mb-6">
            Technical Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            {[
              {
                label: "Product Name",
                value: "MITO-X 2.0",
              },
              {
                label: "Nominal Content",
                value: "600 mg",
              },
              {
                label: "Form",
                value: "Lyophilized Blend",
              },
              {
                label: "Analytical Status",
                value: "Pending",
              },
            ].map((item) => (

              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >

                <p className="uppercase tracking-widest text-white/40 text-[10px] mb-2">
                  {item.label}
                </p>

                <p className="text-white font-bold text-lg">
                  {item.value}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          QUALITY AND DOCUMENTATION
      ===================================================== */}

      <section className="px-5 md:px-10 pb-10">

        <div className="max-w-7xl mx-auto rounded-[28px] border border-white/10 bg-white/[0.04] p-6 md:p-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {[
            {
              Icon: FlaskConical,
              title: "Research Use Only",
              description:
                "Intended strictly for laboratory research.",
            },
            {
              Icon: Microscope,
              title: "Three Components",
              description:
                "NAD+, MOTS-C, and 5-Amino-1MQ.",
            },
            {
              Icon: ClipboardCheck,
              title: "COA Pending",
              description:
                "Analytical results are not yet available.",
            },
            {
              Icon: ShieldCheck,
              title: "Documentation",
              description:
                "Verified results will be published when available.",
            },
          ].map(({ Icon, title, description }) => (

            <div key={title} className="flex gap-4">

              <Icon
                className="text-[#A5D8FF] shrink-0"
                size={28}
              />

              <div>

                <h3 className="text-white uppercase tracking-widest font-bold text-xs">
                  {title}
                </h3>

                <p className="text-white/50 text-sm mt-1">
                  {description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* =====================================================
          RESEARCH PROFILE
      ===================================================== */}

      <section className="px-5 md:px-10 pb-12">

        <div className="max-w-7xl mx-auto rounded-[32px] border border-white/10 bg-white/[0.04] p-6 md:p-8">

          <p className="uppercase tracking-[0.3em] text-[#A5D8FF] text-xs mb-3">
            Research Profile
          </p>

          <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
            MITO-X 2.0 Research Overview
          </h2>

          <p className="text-white/65 leading-relaxed max-w-4xl mb-7">
            MITO-X 2.0 contains three distinct research
            compounds associated with different areas
            of biochemical investigation. The properties
            of the individual compounds do not establish
            the safety, efficacy, stability, or biological
            activity of the combined formulation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {[
              {
                title: "NAD+",
                subtitle: "500 mg",
                description:
                  "A cellular coenzyme involved in oxidation-reduction reactions and biochemical energy metabolism.",
              },
              {
                title: "MOTS-C",
                subtitle: "50 mg",
                description:
                  "A mitochondrial-derived peptide investigated in experimental studies of cellular signaling and metabolic regulation.",
              },
              {
                title: "5-Amino-1MQ",
                subtitle: "50 mg",
                description:
                  "An experimental small molecule investigated for its interaction with nicotinamide N-methyltransferase (NNMT).",
              },
            ].map((item) => (

              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >

                <div className="flex items-center justify-between gap-3 mb-3">

                  <h3 className="text-white font-bold">
                    {item.title}
                  </h3>

                  <span className="text-[#A5D8FF] text-xs font-semibold">
                    {item.subtitle}
                  </span>

                </div>

                <p className="text-white/55 text-sm leading-relaxed">
                  {item.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          RESEARCH USE NOTICE
      ===================================================== */}

      <section className="px-5 md:px-10 pb-10">

        <div className="max-w-7xl mx-auto rounded-[26px] border border-white/10 bg-white/[0.04] p-6">

          <div className="flex items-center gap-3 mb-3">

            <FileText
              size={20}
              className="text-[#A5D8FF]"
            />

            <h3 className="text-[#A5D8FF] font-bold uppercase tracking-[0.25em] text-xs">
              Research Use Notice
            </h3>

          </div>

          <p className="text-white/55 text-sm leading-relaxed">
            This material is intended strictly for lawful
            laboratory research purposes. It is not intended
            for human or veterinary consumption, medical use,
            diagnosis, treatment, cure, or prevention of disease.
            No dosing instructions, medical recommendations,
            or guidance regarding human use are provided.
          </p>

        </div>

      </section>

      {/* =====================================================
          FDA DISCLAIMER
      ===================================================== */}

      <section className="px-5 md:px-10 pb-10">

        <div className="max-w-7xl mx-auto rounded-[26px] border border-white/10 bg-white/[0.04] p-6">

          <h3 className="text-[#A5D8FF] font-bold uppercase tracking-[0.25em] text-xs mb-3">
            FDA Disclaimer
          </h3>

          <p className="text-white/55 text-sm leading-relaxed">
            These statements have not been evaluated by
            the U.S. Food and Drug Administration.
            This material is not intended to diagnose,
            treat, cure, or prevent any disease.
          </p>

        </div>

      </section>

      {/* =====================================================
          BACK NAVIGATION
      ===================================================== */}

      <section className="px-5 md:px-10 pb-14">

        <div className="max-w-7xl mx-auto">

          <a
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white/70 hover:text-white hover:border-blue-400/40 transition-all"
          >

            <ArrowLeft size={15} />

            Back to Products

          </a>

        </div>

      </section>

    </main>
  );
}
