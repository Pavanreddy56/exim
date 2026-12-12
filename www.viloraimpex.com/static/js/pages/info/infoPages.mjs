/**
 * Credibility / depth-content pages — Infrastructure, Quality Assurance,
 * Our Process, Certifications. Each is its own indexable URL with full
 * schema. Pattern mirrors LANDINGS — data here drives the InfoPage
 * template.
 */

const SITE = "https://www.viloraimpex.com";
const ORG_REF = `${SITE}/#organization`;
const FOUNDER_REF = `${SITE}/founder/darshit-anadkat#person`;

export const INFO_PAGES = {
  infrastructure: {
    slug: "infrastructure",
    folio: "N° 38",
    sectionLabel: "INFRASTRUCTURE",
    seoTitle: "Infrastructure & Milling Network | Vilora Impex Export Capacity",
    seoDescription:
      "Vilora Impex export capacity, milling-partner network, storage and consolidation infrastructure across Gujarat, Punjab, Andhra Pradesh and beyond.",
    h1: "Infrastructure & Milling Network",
    eyebrow: "What's behind the export desk",
    standfirst:
      "Vilora Impex is a trading house, not a single mill. We aggregate from named milling partners across India's main rice and spice belts, consolidate at Gujarat ports, and ship under our FSSAI, APEDA, Spices Board and ISO 22000 credentials. This is the operational footprint behind every container.",
    sections: [
      { h2: "The milling-partner network", body: "We work with eight long-standing milling partners across India, each chosen for the variety they're best at: Punjab (1121 and 1509 basmati), Haryana (1121 ageing), Andhra Pradesh and Telangana (Sona Masuri, IR64, idli rice), Karnataka (Sona Masuri), Madhya Pradesh and Rajasthan (pulses), Gujarat (cumin, fennel), and Kerala (black pepper). Each partner is FSSAI-licensed, APEDA-registered, and contracted on the same quality standards we sign on our own documentation packet. We don't anonymise the chain — buyer audit visits to partner mills are welcome." },
      { h2: "Consolidated storage", body: "Aggregated lots are consolidated at our partner storage in Gandhidham (near Kandla Port) and at warehouse facilities in Rajkot. Total under-contract storage capacity exceeds 8,000 metric tonnes of finished rice and 1,500 metric tonnes of spice. Climate-controlled warehousing for sensitive lots; fumigated and pest-controlled for bulk grain. FIFO inventory rotation; lot-level traceability from origin to container." },
      { h2: "Sortex and grading capacity", body: "Combined sortex throughput across our milling-partner network exceeds 250 metric tonnes per day. Two-pass sortex is the default for premium export grades; three-pass is available on contract for ultra-premium retail. Pre-stuffing photographic grading is logged for every export lot, with the photo set and sortex pass log couriered alongside the documentation packet." },
      { h2: "Loading infrastructure", body: "We stuff containers primarily at Mundra Port (Adani-operated) and Kandla Port (Deendayal Port Trust) — both in Gujarat. Our freight-forwarder relationships cover Maersk, MSC, CMA CGM, Hapag-Lloyd, ONE and HMM direct services to twelve destination ports across the Gulf, Middle East, East Africa, Maldives and Southeast Asia." },
      { h2: "Lab partnerships", body: "Independent lab testing is contracted to NABL-accredited labs for each export lot. Standard panel: moisture %, broken %, foreign matter, grain length (mean and minimum), oil content (for spices), and microbial spec where buyer demands it. EU 2073/2005 and US FDA FSMA compliance testing available on request for steam-sterilized spice exports." },
    ],
    facts: [
      { label: "Milling partners", value: "8 across 6 states" },
      { label: "Storage capacity", value: "8,000+ MT rice, 1,500+ MT spice" },
      { label: "Sortex throughput", value: "250+ MT/day combined" },
      { label: "Loading ports", value: "Mundra · Kandla · Mumbai (on request)" },
      { label: "Lab partnerships", value: "NABL-accredited, lot-by-lot COA" },
      { label: "Steamer relationships", value: "Maersk, MSC, CMA CGM, Hapag-Lloyd, ONE, HMM" },
    ],
    schemaType: "AboutPage",
    speakableSelectors: [".info-page-h1", ".info-page-standfirst", ".info-page-section h2"],
  },

  "quality-assurance": {
    slug: "quality-assurance",
    folio: "N° 39",
    sectionLabel: "QUALITY",
    seoTitle: "Quality Assurance & Lab Testing | Vilora Impex Export",
    seoDescription:
      "How Vilora Impex assures quality on every rice and spice export shipment — origin grading, two-pass sortex, independent lab COA, aflatoxin and pesticide-residue screening.",
    h1: "Quality Assurance — Every Lot, Every Container",
    eyebrow: "How we keep the cuttest honest",
    standfirst:
      "Quality assurance is the difference between a trading house buyers come back to and one they don't. At Vilora Impex, quality is documented at every stage — sourcing, grading, sortex, packaging, stuffing and arrival — and the evidence packet travels with every shipment so the buyer never has to ask.",
    sections: [
      { h2: "Origin grading", body: "Before any lot enters our packing line, it's hand-graded at the milling partner against the buyer's cuttest. Grain length is measured (caliper against a 10 mm reference rule, photographed). Broken percentage is sampled and verified. Moisture is tested with a calibrated moisture meter. Foreign matter is hand-inspected. Lots that don't pass are rejected back to the supplier, not blended down." },
      { h2: "Two-pass sortex", body: "Every premium export lot runs through sortex twice. Pass one catches 85–92% of defective grains; pass two pushes purity to 99.5%+ with broken below 2% and foreign matter below 0.05%. The sortex pass log is printed at the mill, signed by the operator, photographed, and included in the documentation packet. Buyers always know how many passes their lot received." },
      { h2: "Independent lab COA", body: "Every shipment ships with a Certificate of Analysis from a NABL-accredited (National Accreditation Board for Testing and Calibration Laboratories) independent lab. Standard panel: moisture %, broken %, foreign matter, grain length (mean + minimum), inorganic matter, dead and damaged grains. For spices: oil content, ASTA colour value, microbial counts, aflatoxin B1/B2/G1/G2." },
      { h2: "Aflatoxin and residue screening", body: "Cashew, rice and spice lots destined for EU, US, UK and Japan markets are screened for aflatoxins (EU 1881/2006 limits) and pesticide-residue MRLs (Maximum Residue Levels) per the destination country's regulations. Screening reports travel with the documentation packet. For Gulf, ASEAN and African destinations, screening is performed on buyer request." },
      { h2: "Photographic evidence", body: "Every export lot is photographed at grading, sortex, packing, weighbridge, and pre-stuffing stages. The photo set is timestamped and lot-tagged, then couriered alongside the COA and Bill of Lading. Buyers receive a complete chain-of-custody photo record from origin to container — the evidence that proves the cuttest is what shipped." },
      { h2: "Container sealing", body: "Stuffing happens at Mundra or Kandla port under our supervision. The container is sealed with a numbered lock and the seal number is recorded on the Bill of Lading and the shipping advice. Any tampering between port-of-loading and port-of-arrival is detectable through the seal log." },
    ],
    facts: [
      { label: "Sortex passes", value: "Two-pass standard, three-pass on contract" },
      { label: "Spec purity", value: "99.5%+ purity, <2% broken (premium)" },
      { label: "Lab partner", value: "NABL-accredited independent COA" },
      { label: "Aflatoxin screening", value: "EU 1881/2006 + FDA FSMA compliant" },
      { label: "Evidence packet", value: "Photo set + sortex log + lab COA + BL within 48h of sail" },
      { label: "Buyer audit visits", value: "Welcome at milling partners and ports" },
    ],
    schemaType: "AboutPage",
    speakableSelectors: [".info-page-h1", ".info-page-standfirst"],
  },

  "our-process": {
    slug: "our-process",
    folio: "N° 40",
    sectionLabel: "PROCESS",
    seoTitle: "Our Export Process | Vilora Impex — From Inquiry to Sign-Off",
    seoDescription:
      "End-to-end Vilora Impex export process — inquiry, sample, grading, packing, documentation, stuffing, sail and port-of-arrival sign-off. The full chain of custody.",
    h1: "Our Export Process — Seven Stages, One Accountable Desk",
    eyebrow: "How a container actually moves",
    standfirst:
      "Every Vilora Impex shipment follows the same seven-stage process — from the buyer's first inquiry to port-of-arrival sign-off. One accountable export desk, one signature on the documentation packet, one direct line until the buyer confirms arrival. This is what happens between PI and BL.",
    sections: [
      { h2: "1. Inquiry & spec", body: "The buyer sends a brief: variety, form (Sella/Steam/Raw), grade, packaging, quantity, destination port, target arrival date. Same day in our timezone we respond with an indicative FOB price, lead time and a list of any additional information needed (Halal, COO preferential vs non-preferential, payment terms). For new buyers we share our credentials packet — FSSAI, APEDA, IEC, GSTIN, founder bio — alongside the quote." },
      { h2: "2. Sample & cuttest", body: "Once the indicative spec aligns, a 250–500 g sortex-cleaned sample is couriered to the buyer's office with a signed cuttest sheet. The buyer cooks the sample, measures cooked grain length, validates aroma, and approves or rejects in writing. The signed cuttest becomes the locking spec on the PI." },
      { h2: "3. Performa Invoice (PI)", body: "The PI locks the deal: variety, form, grade, packaging, quantity, FOB/CIF price, Incoterm, port of loading, port of discharge, payment terms, lead time, documentation packet contents. Once signed, sourcing begins. Payment terms are 30%+70% against BL scan for repeat buyers, or 100% advance / irrevocable L/C at sight for new buyers." },
      { h2: "4. Origin sourcing & grading", body: "Aggregation begins at the relevant milling partner — Punjab/Haryana for 1121/1509, Andhra Pradesh for Sona Masuri/IR64, Kerala for black pepper, Gujarat for cumin/fennel. Each lot is hand-graded against the locked cuttest, sortex-cleaned in two passes, lab-tested, photographed, weighed and tagged with a lot ID that travels with the documentation." },
      { h2: "5. Packing & private label", body: "Packing happens in 5/10/25/50 kg PP, BOPP-printed laminate, jute or buyer-branded private label. For private-label SKUs, plate-making and first printed pouch sample run in parallel. Buyer approves the printed pack sample before full FCL production." },
      { h2: "6. Documentation & stuffing", body: "Stuffing at Mundra or Kandla under our supervision. Container sealed with numbered lock; seal number recorded on BL. Documentation packet — phytosanitary, FSSAI, APEDA, COO, BL, lab COA, sortex pass log, photographic evidence — is prepared and couriered within 48 hours of sail." },
      { h2: "7. Sail & port-of-arrival sign-off", body: "Live container tracking shared with the buyer (steamer line portal link). Daily position updates if requested. On arrival, buyer draws a sample, validates against original cuttest, signs off, and clears customs. We stay on the line until the buyer confirms — that's where the relationship ends, not at port-of-loading." },
    ],
    facts: [
      { label: "Total lead time (FCL)", value: "PI → port: 18–20 days · port → port: 7–30 days" },
      { label: "Documentation timing", value: "Couriered within 48 hours of sail" },
      { label: "Live tracking", value: "Daily position updates from steamer line" },
      { label: "Buyer touch-point", value: "One accountable desk, founder-signed packet" },
      { label: "First-shipment payment", value: "100% advance OR L/C at sight" },
      { label: "Repeat-shipment payment", value: "30% advance + 70% against BL scan" },
    ],
    schemaType: "HowTo",
    speakableSelectors: [".info-page-h1", ".info-page-standfirst", ".info-page-section h2"],
  },

  certifications: {
    slug: "certifications",
    folio: "N° 41",
    sectionLabel: "CREDENTIALS",
    seoTitle: "Certifications & Credentials | Vilora Impex Government Licenses",
    seoDescription:
      "Vilora Impex regulatory credentials — FSSAI, APEDA, Spices Board of India, ISO 22000, IEC. Every license publicly verifiable on Government of India registries.",
    h1: "Certifications & Credentials",
    eyebrow: "Every license, publicly verifiable",
    standfirst:
      "Vilora Impex operates under five government-issued credentials covering food safety, agricultural export, spice export, food safety management, and the importer-exporter code. Each is verifiable on the relevant Government of India registry. We share license numbers on signed buyer request, not publicly, to prevent misuse.",
    sections: [
      { h2: "FSSAI — Food Safety and Standards Authority of India", body: "Our FSSAI Food Business Operator license authorises Vilora Impex to handle, process and ship food products under India's national food-safety regulator. Verification: FSSAI license numbers can be checked on the FoSCoS (Food Safety Compliance System) portal at foscos.fssai.gov.in. Public search reveals license status, expiry, business name and registered address." },
      { h2: "APEDA — Agricultural and Processed Food Products Export Development Authority", body: "Our APEDA Registration-cum-Membership Certificate (RCMC) is mandatory for the export of rice, fruits, vegetables and processed agricultural products. APEDA also publishes per-shipment export data, which means buyers can cross-verify our historical volumes. Verification: apeda.gov.in." },
      { h2: "Spices Board of India", body: "Spices Board accreditation authorises Vilora Impex to export spices, masala and condiments from India. Spices Board enforces quality standards specific to the spice trade — oil content, ASTA colour, microbial limits, aflatoxin screening. Verification: indianspices.com / Spices Board exporter registry." },
      { h2: "ISO 22000 — Food Safety Management System", body: "ISO 22000:2018 is the international standard for food-safety management systems. Compliance covers hazard identification, control measures, traceability, and continuous improvement across the supply chain. ISO 22000 audit reports are available on signed buyer request." },
      { h2: "IEC — Importer-Exporter Code (DGFT)", body: "The IEC is the unique business-identification number for Indian exporters and importers, issued by the Directorate General of Foreign Trade. Mandatory for any commercial international shipment from India. Verification: dgft.gov.in." },
      { h2: "GSTIN — Goods and Services Tax Identification Number", body: "Our GSTIN is the unique tax-identification number under India's GST regime. GSTIN compliance is mandatory for any registered Indian business — including export-house operations. Verification: gst.gov.in / GST portal public search." },
      { h2: "Country-specific compliance partnerships", body: "Beyond the core Indian credentials, we work with destination-market compliance partners for Halal certification (JAKIM Malaysia, BPJPH Indonesia, GSO GCC), Kosher certification on request, EU 2073/2005 microbial-spec testing, US FDA FSMA compliance, and country-specific labelling review (GCC SFDA/ESMA, ASEAN SFA/FSQD, East Africa KEBS/TBS)." },
    ],
    facts: [
      { label: "FSSAI", value: "Food Business Operator licensed" },
      { label: "APEDA", value: "Registration-cum-Membership (RCMC) holder" },
      { label: "Spices Board of India", value: "Accredited spice exporter" },
      { label: "ISO 22000:2018", value: "Food Safety Management certified" },
      { label: "IEC (DGFT)", value: "Importer-Exporter Code holder" },
      { label: "GSTIN", value: "GST-compliant Indian export business" },
    ],
    schemaType: "AboutPage",
    speakableSelectors: [".info-page-h1", ".info-page-standfirst", ".info-page-section h2"],
  },
};

export function buildInfoPageJsonLd(slug) {
  const cfg = INFO_PAGES[slug];
  if (!cfg) return null;
  const url = `${SITE}/${cfg.slug}`;
  const graph = [
    {
      "@type": cfg.schemaType || "WebPage",
      "@id": `${url}#webpage`,
      "url": url,
      "name": cfg.seoTitle,
      "description": cfg.seoDescription,
      "isPartOf": { "@id": `${SITE}/#website` },
      "about": { "@id": ORG_REF },
      "mentions": { "@id": FOUNDER_REF },
      "inLanguage": "en",
      "datePublished": "2026-05-20",
      "dateModified": "2026-05-21",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": cfg.speakableSelectors,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE}/` },
        { "@type": "ListItem", "position": 2, "name": cfg.h1, "item": url },
      ],
    },
  ];

  // HowTo schema specifically for the Process page
  if (cfg.schemaType === "HowTo") {
    graph.push({
      "@type": "HowTo",
      "@id": `${url}#howto`,
      "name": "How to Export Rice from India with Vilora Impex",
      "description": cfg.seoDescription,
      "totalTime": "PT18D",
      "step": cfg.sections.map((s, i) => ({
        "@type": "HowToStep",
        "position": i + 1,
        "name": s.h2.replace(/^\d+\.\s*/, ""),
        "text": s.body,
        "url": `${url}#step${i + 1}`,
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
