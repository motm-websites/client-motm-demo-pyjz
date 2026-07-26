import React, { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import ComingSoon from "@/components/layout/ComingSoon";
import { Helmet } from "react-helmet-async";

export default function AboutPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  
  return (
    <Layout>
      <Helmet>
        <title>About MOTM | MOTM Technologies</title>
      </Helmet>
      <ComingSoon 
        pageName="About MOTM" 
        description="Learn about our team of engineers, our transparent processes, and our mission to build predictable growth systems." 
      />
    </Layout>
  );
}