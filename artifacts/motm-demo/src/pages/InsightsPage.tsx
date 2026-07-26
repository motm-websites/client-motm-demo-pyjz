import React, { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import ComingSoon from "@/components/layout/ComingSoon";
import { Helmet } from "react-helmet-async";

export default function InsightsPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  
  return (
    <Layout>
      <Helmet>
        <title>Growth Insights | MOTM Technologies</title>
      </Helmet>
      <ComingSoon 
        pageName="Growth Insights" 
        description="Read our latest tactical guides on B2B lead generation, ABM implementation, and sales strategy." 
      />
    </Layout>
  );
}