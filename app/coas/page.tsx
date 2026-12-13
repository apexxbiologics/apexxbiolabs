"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  Clock3,
  FileText,
  Search,
  ShieldCheck,
} from "lucide-react";

type PreviousCOA = {
  batch: string;
  laboratory?: string;
  date?: string;
  purity?: string;
  content?: string;
  totalContent?: string;
  coa: string;
};

type ProductCOA = {
  name: string;
  batch: string;
  status: "Verified" | "Awaiting Testing";
  laboratory?: string;
  report?: string;
  date?: string;
  purity?: string;
  content?: string;
  totalContent?: string;
  coa?: string;
  previousCoas?: PreviousCOA[];
};

type StatusFilter = "All" | "Verified" | "Pending";

export default function COAsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [openProduct, setOpenProduct] = useState<string | null>(null);
  const [openPreviousCoas, setOpenPreviousCoas] = useState<string | null>(
    null,
  );

  const products: ProductCOA[] = [
{
  name: "APX-2 30mg",
  batch: "APX22609-WHT",
  status: "Verified",
  purity: "99.78%",
  content: "38.46 mg",
  coa: "/images/coas/apx2-30mg-coa.pdf",
},
{
  name: "MITO-X 120mg",
  batch: "T-NEX-0099",
  status: "Verified",
  purity: "99.83%",
  content: "124.67 mg",
  coa: "/images/coas/10-7-mitox-120mg-axiom-coa.pdf",
},
{
  name: "NEURO-X 48mg",
  batch: "NX482611-RED",
  status: "Verified",
  purity: "99.53%",
  content: "48.09 mg",
  coa: "/images/coas/neuro-x-48mg-coa11-14.pdf",
},
{
  name: "Glutathione 1500mg",
  batch: "GLTE15002609-PRPL-AB-GLUP-0916",
  status: "Verified",
  purity: "99.91%",
  content: "1657.83 mg",
  coa: "/images/coas/9-18-glutathione-coa.pdf",
},
{
  name: "SS-31 10mg",
  batch: "SS102609-WHT",
  status: "Verified",
  purity: "99.39%",
  content: "13.57 mg",
  coa: "/images/coas/ss31-10mg-ss102609-wht-09-04-2026.pdf",
},
{
  name: "SS-31 50mg",
  batch: "T-SS3-0017",
  status: "Verified",
  purity: "99.74%",
  content: "51.98 mg",
  coa: "/images/coas/SS-31_50mg_COA_Axiom_3pages.pdf",
},
    {
      name: "APX-3 10mg",
      batch: "Blue Cap-1",
      status: "Verified",
      purity: "99.89%",
      content: "13.24 mg",
      coa: "/images/coas/apx3-10mg-blue-cap-1-coa.pdf",
    },
{
  name: "APX-3 20mg",
  batch: "APX202608-BLK",
  status: "Verified",
  purity: "99.85%",
  content: "22.90 mg",
  coa: "/images/coas/apx3-20mg-apx202608-blk-08-29-2026.pdf",
  previousCoas: [
    {
      batch: "Blue Cap-1",
      purity: "99.92%",
      content: "23.89 mg",
      coa: "/images/coas/apx3-20mg-blue-cap-coa.pdf",
    },
  ],
},
{
  name: "APX-3 30mg",
  batch: "APX3302611-CLR",
  status: "Verified",
  purity: "99.93%",
  content: "33.04 mg",
  coa: "/images/coas/apx3-30mg-coa11-14.pdf",
},
{
  name: "BPC-157 10mg",
  batch: "T-BPC-0032",
  status: "Verified",
  purity: "99.57%",
  content: "10.47 mg",
  coa: "/images/coas/BPC-157_10mg_Axiom_COA_3pages.pdf",
  previousCoas: [
    {
      batch: "BPC102608-CBLU",
      purity: "99.80%",
      content: "10.18 mg",
      coa: "/images/coas/bpc157-10mg-bpc102608-cblu-09-07-2026.pdf",
    },
    {
      batch: "Blue Cap-2",
      purity: "99.72%",
      content: "11.78 mg",
      coa: "/images/coas/bpc157coa7-10-26.pdf",
    },
    {
      batch: "Black Cap-1",
      purity: "99.33%",
      content: "11.58 mg",
      coa: "/images/coas/bpc-157-10mg-black-cap-coa.pdf",
    },
  ],
},
    {
      name: "TB-500 10mg",
      batch: "Yellow Cap-2",
      status: "Verified",
      purity: "99.95%",
      content: "13.47 mg",
      coa: "/images/coas/tb500.pdf",
      previousCoas: [
        {
          batch: "Blue Cap-1",
          purity: "99.47%",
          content: "11.83 mg",
          coa: "/images/coas/tb500-10mg-blue-cap-coa.pdf",
        },
      ],
    },
    {
      name: "KPV 10mg",
      batch: "KPV102609-BLU-AB-KPVB-0916",
      status: "Verified",
      purity: "99.79%",
      content: "11.09 mg",
      coa: "/images/coas/9-18-kpv-coa.pdf",
      previousCoas: [
        {
          batch: "Purple Cap-1",
          purity: "99.60%",
          content: "10.41 mg",
          coa: "/images/coas/6-26-kpv-coa.pdf",
        },
      ],
    },
    {
      name: "GHK-Cu 100mg",
      batch: "Red Cap-1",
      status: "Verified",
      purity: "99.74%",
      content: "114.96 mg",
      coa: "/images/coas/ghkcucoa7-10-26.pdf",
    },
  {
  name: "Pinealon 10mg",
  batch: "PIN102612-GRY",
  status: "Verified",
  laboratory: "Freedom Diagnostics",
  report: "2612073238",
  date: "December 9, 2026",
  purity: "99.70%",
  content: "11.12 mg",
  coa: "/images/coas/pinealon12-9-26.pdf",
},
{
  name: "Selank 10mg",
  batch: "T-SEL-0079",
  status: "Verified",
  purity: "99.45%",
  content: "10.47 mg",
  coa: "/images/coas/Axiom_Analytics_Selank_Combined_COA.pdf",
  previousCoas: [
    {
      laboratory: "Janoshik",
      batch: "SEL1005192026-08",
      purity: "99.62%",
      content: "11.36 mg",
      coa: "/images/coas/selank-10mg-brown-green-coa.pdf",
    },
  ],
},
{
  name: "Semax 10mg",
  batch: "T-SEM-0091",
  status: "Verified",
  purity: "99.7%",
  content: "10.49 mg",
  coa: "/images/coas/10-7-semax-10mg-axiom-coa.pdf",
  previousCoas: [
    {
      batch: "SEMX1005182026-10",
      purity: "99.33%",
      content: "11.71 mg",
      coa: "/images/coas/semax-10mg-coa.pdf",
    },
  ],
},
{
  name: "Epithalon 10mg",
  batch: "EPIT102612-BLU",
  status: "Verified",
  laboratory: "Freedom Diagnostics",
  report: "2612073236",
  date: "December 9, 2026",
  purity: "99.76%",
  content: "11.38 mg",
  coa: "/images/coas/epithalon12-9-26.pdf",
},
{
  name: "Cartalax 20mg",
  batch: "CARTX202612-YLW",
  status: "Verified",
  laboratory: "Freedom Diagnostics",
  report: "2612073230",
  date: "December 9, 2026",
  purity: "99.76%",
  content: "23.85 mg",
  coa: "/images/coas/cartalax12-9-26.pdf",
},
{
  name: "MOTS-c 10mg",
  batch: "MSC102609-RED",
  status: "Verified",
  purity: "99.62%",
  content: "13.04 mg",
  coa: "/images/coas/mots-c-10mg-msc102609-red-09-04-2026.pdf",
  previousCoas: [
    {
      batch: "Blue Cap-2",
      purity: "99.75%",
      content: "12.42 mg",
      coa: "/images/coas/motsccoa.pdf",
    },
    {
      batch: "Light Purple Cap-1",
      purity: "99.48%",
      content: "13.94 mg",
      coa: "/images/coas/6-26-motsc-coa.pdf",
    },
  ],
},
{
  name: "MOTS-C 20mg",
  batch: "MSC202609-BLK",
  status: "Verified",
  purity: "99.78%",
  content: "25.77 mg",
  coa: "/images/coas/mots-c-20mg-msc202609.pdf",
},
    {
      name: "ARA-290 10mg",
      batch: "Pending",
      status: "Awaiting Testing",
    },
    {
      name: "PE-22-28 10mg",
      batch: "Pending",
      status: "Awaiting Testing",
    },
{
  name: "Adamax 10mg",
  batch: "T-ADA-0018",
  status: "Verified",
  purity: "99.92%",
  content: "10.29 mg",
  coa: "/images/coas/Adamax_1032_10mg_COA_3pages.pdf",
  previousCoas: [
    {
      batch: "Black Cap-1",
      purity: "99.21%",
      content: "13.71 mg",
      coa: "/images/coas/adamaxcoa7-20-26.pdf",
    },
  ],
},
{
  name: "CJC/IPA 10mg",
  batch: "CJC/IPA102609-PRPL-AB-CJIP-0916",
  status: "Verified",
  purity: "99.74%",
  content: "5.31 mg CJC-1295 / 5.27 mg Ipamorelin — 10.58 mg Total",
  coa: "/images/coas/9-18-cjcipa-coa.pdf",
  previousCoas: [
    {
      batch: "CJCIPA504292026-09",
      purity: "",
      content: "5.23 mg CJC-1295 / 5.25 mg Ipamorelin — 10.48 mg Total",
      coa: "/images/coas/cjc-ipa-no-dac-coa.pdf",
    },
  ],
},
    {
      name: "Tesamorelin 5mg",
      batch: "Red Cap-1",
      status: "Verified",
      purity: "99.89%",
      content: "5.48 mg",
      coa: "/images/coas/tesamorelincoa7-10-26.pdf",
    },
    {
      name: "Tesamorelin 10mg",
      batch: "TSM102609-BL-AB-TESB-0921",
      status: "Verified",
      purity: "99.86%",
      content: "10.94 mg",
      coa: "/images/coas/9-22-tesamorelin-coa.pdf",
      previousCoas: [
        {
          batch: "TESA2608-01",
          purity: "99.99%",
          content: "9.968 mg",
          coa: "/images/coas/tesamorelin-10mg-8-26-26.pdf",
        },
      ],
    },

    {
  name: "Tesamorelin 20mg",
  batch: "TESA202610-RED",
  status: "Verified",
  purity: "99.56%",
  content: "22.19 mg",
  coa: "/images/coas/11-14tesamorelin-20mg-coa.pdf",
},

    {
      name: "NAD+ 1000mg",
      batch: "Black Cap-1",
      status: "Verified",
      purity: "99.95%",
      content: "1119.71 mg",
      coa: "/images/coas/nadcoa7-20-26.pdf",
    },
    {
      name: "AOD-9604 10mg",
      batch: "RED CAP -1",
      status: "Verified",
      purity: "99.27%",
      content: "15.32 mg",
      coa: "/images/coas/8-16-aod9604-coa.pdf",
    },
{
  name: "PT-141 10mg",
  batch: "PT102612-PNK",
  status: "Verified",
  laboratory: "Freedom Diagnostics",
  report: "2612073234",
  date: "December 9, 2026",
  purity: "99.80%",
  content: "11.42 mg",
  coa: "/images/coas/pt14112-9-26.pdf",
},
{
  name: "5-Amino-1MQ 50mg",
  batch: "T-5AM-0015",
  status: "Verified",
  purity: "99.84%",
  content: "53.42 mg",
  coa: "/images/coas/Apexx_5-Amino-1MQ_COA_3pages.pdf",
  previousCoas: [
    {
      batch: "Orange Cap",
      purity: "99.90%",
      content: "59.02 mg",
      coa: "/images/coas/7-31-5-amino-1mq-coa.pdf",
    },
  ],
},
{
  name: "Kisspeptin-10 10mg",
  batch: "KS102609-GRN-AB-KISG-0921",
  status: "Verified",
  purity: "99.73%",
  content: "10.25 mg",
  coa: "/images/coas/9-22-kisspeptin-coa.pdf",
},
{
  name: "MIC (Lipo-C/B12)",
  batch: "MIC102612-CLR",
  status: "Verified",
  laboratory: "Freedom Diagnostics",
  report: "2612073232",
  date: "December 9, 2026",
  content:
    "Arginine: 2.41 mg/mL / Inositol: 5.75 mg/mL / Choline: 4.82 mg/mL / Carnitine: 5.52 mg/mL / Pyridoxine (B6): 2.35 mg/mL / Methionine: 2.75 mg/mL / Dexpanthenol (B5): 3.13 mg/mL / Cyanocobalamin (B12): 0.12 mg/mL",
  coa: "/images/coas/mic12-9-26.webp",
},
{
  name: "KLOW 80mg",
  batch: "KLOW802609-BLK",
  status: "Verified",
  purity: "99.80%",
  content: "90.16 mg",
  coa: "/images/coas/9-19-klow-coa.pdf",
  previousCoas: [
    {
      batch: "Dark Blue Cap",
      purity: "99.82%",
      content: "94.48 mg",
      coa: "/images/coas/7-31-klow-coa.pdf",
    },
  ],
},

{
  name: "Wolverine 20mg",
  batch: "T-BPC-0025",
  status: "Verified",
  laboratory: "Axiom Analytics Laboratories",
  report: "AX-2026-4260-BT48",
  date: "October 19, 2026",
  purity: "99.85%",
  content: "10.49 mg BPC-157 / 10.57 mg TB-500",
  totalContent: "21.06 mg",
  coa: "/images/coas/BPC157_TB500_Wolverine_Axiom_COA_4pages.pdf",

  previousCoas: [
    {
      batch: "WOLV202609-BLU-AB-WOLB-0911",
      laboratory: "Freedom Diagnostics",
      date: "September 14, 2026",
      purity: "99.38%",
      content: "11.10 mg BPC-157 / 10.14 mg TB-500",
      totalContent: "21.24 mg",
      coa: "/images/coas/9-14-wolverine-coa.pdf",
    },
    {
      batch: "Clear Cap / Blue Crimp",
      laboratory: "Freedom Diagnostics",
      date: "July 31, 2026",
      purity: "99.34%",
      content: "24.77 mg",
      totalContent: "24.77 mg",
      coa: "/images/coas/7-31-wolverine-coa.pdf",
    },
  ],
},
];

  const verifiedCount = products.filter(
    (product) => product.status === "Verified",
  ).length;

  const pendingCount = products.filter(
    (product) => product.status === "Awaiting Testing",
  ).length;

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return products
      .filter((product) => {
        const matchesSearch =
          !normalizedSearch ||
          product.name.toLowerCase().includes(normalizedSearch) ||
          product.batch.toLowerCase().includes(normalizedSearch);

        const matchesStatus =
          statusFilter === "All" ||
          (statusFilter === "Verified" && product.status === "Verified") ||
          (statusFilter === "Pending" &&
            product.status === "Awaiting Testing");

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        if (a.status !== b.status) {
          return a.status === "Verified" ? -1 : 1;
        }

        return a.name.localeCompare(b.name);
      });
  }, [search, statusFilter]);

  function toggleProduct(productName: string) {
    setOpenProduct((current) =>
      current === productName ? null : productName,
    );

    if (openProduct === productName) {
      setOpenPreviousCoas(null);
    }
  }

  function togglePreviousCoas(productName: string) {
    setOpenPreviousCoas((current) =>
      current === productName ? null : productName,
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#081526] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 pb-16 pt-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(96,165,250,0.15),transparent_52%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-300/50 to-transparent" />

        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-500/10 px-5 py-3">
            <ShieldCheck size={16} className="text-blue-300" />
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-blue-200">
              Quality Assurance
            </span>
          </div>

          <h1 className="mb-7 text-5xl font-black tracking-tight text-white md:text-7xl">
            Certificates of Analysis
          </h1>

          <p className="mx-auto max-w-3xl text-base leading-relaxed text-white/60 md:text-lg">
            Browse current third-party analytical results, batch information,
            purity data, content verification, and previous test records.
          </p>

          <p className="mt-6 text-xs uppercase tracking-[0.22em] text-white/35">
            Last Updated December 13, 2026
          </p>

          {/* SUMMARY */}
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] backdrop-blur-sm">
            <div className="border-r border-white/10 px-4 py-5">
              <p className="text-2xl font-black text-white">
                {products.length}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/40">
                Products
              </p>
            </div>

            <div className="border-r border-white/10 px-4 py-5">
              <p className="text-2xl font-black text-green-300">
                {verifiedCount}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/40">
                Verified
              </p>
            </div>

            <div className="px-4 py-5">
              <p className="text-2xl font-black text-white/70">
                {pendingCount}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/40">
                Pending
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH + FILTERS */}
      <section className="relative border-b border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xl">
            <Search
              size={18}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-white/35"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search product or batch..."
              className="w-full rounded-full border border-white/10 bg-white/[0.04] py-4 pl-13 pr-5 text-sm text-white outline-none transition-all placeholder:text-white/30 focus:border-blue-400/50 focus:bg-white/[0.06]"
              style={{ paddingLeft: "3.25rem" }}
            />
          </div>

          <div className="flex w-full gap-2 overflow-x-auto lg:w-auto">
            {(["All", "Verified", "Pending"] as StatusFilter[]).map(
              (filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setStatusFilter(filter)}
                  className={`whitespace-nowrap rounded-full px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] transition-all ${
                    statusFilter === filter
                      ? "bg-white text-[#081526]"
                      : "border border-white/10 bg-white/[0.04] text-white/50 hover:border-blue-400/40 hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ACCORDION LIST */}
      <section className="relative px-6 py-14 md:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(96,165,250,0.06),transparent_60%)]" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="text-xs uppercase tracking-[0.24em] text-white/35">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "Result" : "Results"}
            </p>

            <p className="hidden text-xs text-white/30 sm:block">
              Select a product to view test details
            </p>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025] shadow-[0_30px_100px_rgba(0,0,0,0.20)]">
            {filteredProducts.map((product, index) => {
              const isVerified = product.status === "Verified";
              const isOpen = openProduct === product.name;
              const hasPreviousCoas =
                Array.isArray(product.previousCoas) &&
                product.previousCoas.length > 0;
              const isPreviousOpen =
                openPreviousCoas === product.name;

              return (
                <article
                  key={product.name}
                  className={
                    index !== filteredProducts.length - 1
                      ? "border-b border-white/10"
                      : ""
                  }
                >
                  {/* COLLAPSED ROW */}
                  <button
                    type="button"
                    onClick={() => toggleProduct(product.name)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center gap-4 px-5 py-5 text-left transition-all hover:bg-white/[0.045] sm:px-7 sm:py-6"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${
                        isVerified
                          ? "border-green-500/20 bg-green-500/10"
                          : "border-white/10 bg-white/[0.04]"
                      }`}
                    >
                      {isVerified ? (
                        <ShieldCheck
                          size={19}
                          className="text-green-300"
                        />
                      ) : (
                        <Clock3
                          size={19}
                          className="text-white/35"
                        />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                        <h2 className="truncate text-lg font-bold text-white sm:text-xl">
                          {product.name}
                        </h2>

                        <span
                          className={`w-fit rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] ${
                            isVerified
                              ? "border-green-500/20 bg-green-500/10 text-green-300"
                              : "border-white/10 bg-white/[0.04] text-white/35"
                          }`}
                        >
                          {isVerified ? "Verified" : "Pending"}
                        </span>
                      </div>

                      <p className="mt-1 truncate text-xs text-white/35">
                        {isVerified
                          ? `Batch ${product.batch}${
                              product.purity
                                ? ` • ${product.purity} purity`
                                : ""
                            }`
                          : "Third-party testing pending"}
                      </p>
                    </div>

                    {isVerified && product.purity && (
                      <div className="hidden text-right md:block">
                        <p className="text-lg font-bold text-white">
                          {product.purity}
                        </p>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-white/30">
                          Purity
                        </p>
                      </div>
                    )}

                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-white/35 transition-transform duration-300 group-hover:text-white/70 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* EXPANDED CONTENT */}
                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-white/10 bg-[#06111f]/55 px-5 py-6 sm:px-7 sm:py-7">
                        {isVerified ? (
                          <>
                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/30">
                                  Batch
                                </p>
                                <p className="text-sm font-semibold text-white/85">
                                  {product.batch}
                                </p>
                              </div>

                              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/30">
                                  Status
                                </p>
                                <p className="text-sm font-semibold text-green-300">
                                  Third-Party Verified
                                </p>
                              </div>

                              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/30">
                                  Purity
                                </p>
                                <p className="text-sm font-semibold text-white/85">
                                  {product.purity || "—"}
                                </p>
                              </div>

                              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/30">
                                  Total mg Content
                                </p>
                                <p className="text-sm font-semibold text-blue-200">
                                  {product.totalContent ||
                                    product.content ||
                                    "—"}
                                </p>
                              </div>
                            </div>

                            {product.totalContent && product.content && (
                              <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/30">
                                  Component Content
                                </p>
                                <p className="text-sm leading-relaxed text-white/65">
                                  {product.content}
                                </p>
                              </div>
                            )}

                            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                              {product.coa && (
                                <a
                                  href={product.coa}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(event) =>
                                    event.stopPropagation()
                                  }
                                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#081526] transition-all hover:bg-blue-100"
                                >
                                  <FileText size={16} />
                                  {hasPreviousCoas
                                    ? "View Latest COA"
                                    : "View COA"}
                                </a>
                              )}

                              {hasPreviousCoas && (
                                <button
                                  type="button"
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    togglePreviousCoas(
                                      product.name,
                                    );
                                  }}
                                  aria-expanded={
                                    isPreviousOpen
                                  }
                                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white/70 transition-all hover:border-blue-400/40 hover:bg-white/[0.07] hover:text-white"
                                >
                                  {isPreviousOpen
                                    ? "Hide Previous COAs"
                                    : `Previous COAs (${product.previousCoas?.length || 0})`}
                                  <ChevronDown
                                    size={16}
                                    className={`transition-transform duration-300 ${
                                      isPreviousOpen
                                        ? "rotate-180"
                                        : ""
                                    }`}
                                  />
                                </button>
                              )}
                            </div>

                            {hasPreviousCoas && (
                              <div
                                className={`grid transition-all duration-300 ${
                                  isPreviousOpen
                                    ? "mt-5 grid-rows-[1fr] opacity-100"
                                    : "grid-rows-[0fr] opacity-0"
                                }`}
                              >
                                <div className="overflow-hidden">
                                  <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-4 sm:p-5">
                                    <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.22em] text-white/35">
                                      Previous Test Results
                                    </p>

                                    <div className="space-y-3">
                                      {product.previousCoas?.map(
                                        (
                                          previousCoa,
                                          previousIndex,
                                        ) => (
                                          <div
                                            key={`${product.name}-${previousCoa.batch}-${previousIndex}`}
                                            className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#081526]/65 p-4 sm:flex-row sm:items-center sm:justify-between"
                                          >
                                            <div className="grid flex-1 grid-cols-3 gap-4">
                                              <div>
                                                <p className="mb-1 text-[9px] uppercase tracking-[0.18em] text-white/30">
                                                  Batch
                                                </p>
                                                <p className="text-xs text-white/75">
                                                  {
                                                    previousCoa.batch
                                                  }
                                                </p>
                                              </div>

                                              <div>
                                                <p className="mb-1 text-[9px] uppercase tracking-[0.18em] text-white/30">
                                                  Purity
                                                </p>
                                                <p className="text-xs text-white/75">
                                                  {
                                                    previousCoa.purity
                                                  }
                                                </p>
                                              </div>

                                              <div>
                                                <p className="mb-1 text-[9px] uppercase tracking-[0.18em] text-white/30">
                                                  Total mg
                                                </p>
                                                <p className="text-xs text-white/75">
                                                  {
                                                    previousCoa.content
                                                  }
                                                </p>
                                              </div>
                                            </div>

                                            <a
                                              href={
                                                previousCoa.coa
                                              }
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              onClick={(event) =>
                                                event.stopPropagation()
                                              }
                                              className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-white/60 transition-all hover:border-blue-400/40 hover:text-white"
                                            >
                                              View
                                            </a>
                                          </div>
                                        ),
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="flex flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-white/10 bg-white/[0.02] px-6 py-9 text-center">
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                              <Clock3
                                size={20}
                                className="text-white/35"
                              />
                            </div>

                            <h3 className="text-base font-bold text-white/80">
                              COA Coming Soon
                            </h3>

                            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/35">
                              Third-party analytical testing is
                              pending. Results will be published here
                              when available.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.03] px-6 py-14 text-center">
              <Search
                size={26}
                className="mx-auto mb-4 text-white/25"
              />
              <p className="text-lg font-semibold text-white/70">
                No COAs found
              </p>
              <p className="mt-2 text-sm text-white/35">
                Try another product name, batch, or status filter.
              </p>
            </div>
          )}

          <div className="mt-10 rounded-[1.5rem] border border-white/10 bg-white/[0.025] px-6 py-5 text-center">
            <p className="text-xs leading-relaxed text-white/35">
              Certificates are displayed for research transparency and
              quality documentation. Testing status and batch records may
              be updated as new analytical results become available.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
