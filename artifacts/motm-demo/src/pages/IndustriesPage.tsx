import React, { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import ComingSoon from "@/components/layout/ComingSoon";
import { Helmet } from "react-helmet-async";

export default function IndustriesPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  
  return (
    <Layout>
      <Helmet>
        <title>Industries We Serve | MOTM Technologies</title>
      </Helmet>
      <ComingSoon 
        pageName="Industries" 
        description="Explore how we partner with Industrial Manufacturing, Engineering, Automation, and EPC businesses." 
      />
    </Layout>
  );
}