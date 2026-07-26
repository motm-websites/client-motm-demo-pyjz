export type ImageSlot = {
  id: string;
  path: string;       // e.g. "/images/hero-poster.png" — served from public/
  fallback: string;   // CSS background for fallback panel
  alt: string;
};

export const IMAGES: Record<string, ImageSlot> = {
  "hero-poster": {
    id: "hero-poster",
    path: "/images/hero-poster.png",
    fallback: "linear-gradient(135deg, #050B16 0%, #0a1628 50%, #050B16 100%)",
    alt: "Industrial B2B growth operations",
  },
  "service-lead-gen": {
    id: "service-lead-gen",
    path: "/images/service-lead-gen.png",
    fallback: "linear-gradient(135deg, #0a1628 0%, #06243A 100%)",
    alt: "B2B lead generation for manufacturing",
  },
  "service-sales-outsourcing": {
    id: "service-sales-outsourcing",
    path: "/images/service-sales-outsourcing.png",
    fallback: "linear-gradient(135deg, #0a1628 0%, #071E30 100%)",
    alt: "Sales outsourcing and strategy development",
  },
  "service-abm": {
    id: "service-abm",
    path: "/images/service-abm.png",
    fallback: "linear-gradient(135deg, #0a1628 0%, #061A2A 100%)",
    alt: "Account-based marketing targeting",
  },
  "service-omnichannel": {
    id: "service-omnichannel",
    path: "/images/service-omnichannel.png",
    fallback: "linear-gradient(135deg, #0a1628 0%, #06243A 100%)",
    alt: "Omnichannel outreach operations",
  },
  "service-pipeline": {
    id: "service-pipeline",
    path: "/images/service-pipeline.png",
    fallback: "linear-gradient(135deg, #0a1628 0%, #071E30 100%)",
    alt: "Pipeline building and performance",
  },
  "proof-epc": {
    id: "proof-epc",
    path: "/images/proof-epc.png",
    fallback: "linear-gradient(135deg, #050B16 0%, #071E30 100%)",
    alt: "EPC company pipeline growth case study",
  },
  "proof-precision": {
    id: "proof-precision",
    path: "/images/proof-precision.png",
    fallback: "linear-gradient(135deg, #050B16 0%, #06243A 100%)",
    alt: "Precision manufacturing growth case study",
  },
  "proof-automation": {
    id: "proof-automation",
    path: "/images/proof-automation.png",
    fallback: "linear-gradient(135deg, #050B16 0%, #071E30 100%)",
    alt: "Automation company ABM case study",
  },
  "insight-1": {
    id: "insight-1",
    path: "/images/insight-1.png",
    fallback: "linear-gradient(135deg, #0a1628 0%, #06243A 100%)",
    alt: "B2B lead generation insight",
  },
  "insight-2": {
    id: "insight-2",
    path: "/images/insight-2.png",
    fallback: "linear-gradient(135deg, #0a1628 0%, #071E30 100%)",
    alt: "Industrial sales strategy insight",
  },
  "insight-3": {
    id: "insight-3",
    path: "/images/insight-3.png",
    fallback: "linear-gradient(135deg, #0a1628 0%, #061A2A 100%)",
    alt: "ABM implementation insight",
  },
  "og-image": {
    id: "og-image",
    path: "/images/og-image.png",
    fallback: "linear-gradient(135deg, #050B16 0%, #0a1628 100%)",
    alt: "MOTM Technologies — B2B Lead Generation Partner",
  },
};

// Helper: check if a file exists; components should use onError for img fallbacks
export function getImageSrc(id: string): string {
  return IMAGES[id]?.path ?? "";
}