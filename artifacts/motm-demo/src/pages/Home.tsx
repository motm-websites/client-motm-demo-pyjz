import React, { useEffect } from "react";
import { useLocation } from "wouter";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import { Hero } from "@/sections/home/Hero";
import { TrustStrip } from "@/sections/home/TrustStrip";
import { RealProblem } from "@/sections/home/RealProblem";
import { AssessmentTool } from "@/sections/home/AssessmentTool";
import { WhoWeHelp } from "@/sections/home/WhoWeHelp";
import { HowWeSolveIt } from "@/sections/home/HowWeSolveIt";
import { ServiceBlocks } from "@/sections/home/ServiceBlocks";
import { StatementBand } from "@/sections/home/StatementBand";
import { WhyChooseUs } from "@/sections/home/WhyChooseUs";
import { IndustriesBand } from "@/sections/home/IndustriesBand";
import { ProofAuthority } from "@/sections/home/ProofAuthority";
import { InsightsPreview } from "@/sections/home/InsightsPreview";
import { FeaturedCTA } from "@/sections/home/FeaturedCTA";
import { FinalCTABand } from "@/sections/home/FinalCTABand";

export default function Home() {
  const [location] = useLocation();

  useEffect(() => {
    // Scroll to hash if present
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <Layout>
      <Helmet>
        <title>B2B Lead Generation and Sales Outsourcing Partner | MOTM Technologies</title>
        <meta name="description" content="Generate qualified leads with MOTM's proven B2B lead generation services for engineering and manufacturing companies. Book a free strategy call today." />
        <link rel="canonical" href="https://motm.in/" />
        <meta property="og:title" content="B2B Lead Generation and Sales Outsourcing Partner | MOTM Technologies" />
        <meta property="og:description" content="Generate qualified leads with MOTM's proven B2B lead generation services for engineering and manufacturing companies. Book a free strategy call today." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/images/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="MOTM Technologies — B2B Lead Generation Partner" />
        <meta name="twitter:description" content="Generate qualified leads with MOTM's proven B2B lead generation services for engineering and manufacturing companies." />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["Organization", "LocalBusiness"],
          "name": "MOTM Technologies",
          "description": "B2B Lead Generation and Sales Outsourcing Partner for Engineering and Manufacturing Companies",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Beside Mahindra Showroom, First Floor, Reality Warehousing Pvt Ltd, Gat No.-1337/1, Pune-Nagar Road, Wagholi",
            "addressLocality": "Pune",
            "postalCode": "412207",
            "addressCountry": "IN"
          },
          "numberOfEmployees": "100+",
          "foundingDate": "2020"
        })}</script>
      </Helmet>

      <div className="flex flex-col w-full">
        <Hero />
        <TrustStrip />
        <RealProblem />
        <AssessmentTool />
        <WhoWeHelp />
        <HowWeSolveIt />
        <ServiceBlocks />
        <StatementBand />
        <WhyChooseUs />
        <IndustriesBand />
        <ProofAuthority />
        <InsightsPreview />
        <FeaturedCTA />
        <FinalCTABand />
      </div>
    </Layout>
  );
}