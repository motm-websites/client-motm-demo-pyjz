import React, { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import ComingSoon from "@/components/layout/ComingSoon";
import { Helmet } from "react-helmet-async";

export default function ServicesPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  
  return (
    <Layout>
      <Helmet>
        <title>Our Services | MOTM Technologies</title>
      </Helmet>
      <ComingSoon 
        pageName="Services & Capabilities" 
        description="Detailed breakdowns of our Lead Generation, Sales Outsourcing, ABM, and Omnichannel strategies." 
      />
    </Layout>
  );
}