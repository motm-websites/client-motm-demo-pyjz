import React, { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import ComingSoon from "@/components/layout/ComingSoon";
import { Helmet } from "react-helmet-async";

export default function ContactPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  
  return (
    <Layout>
      <Helmet>
        <title>Contact Us | MOTM Technologies</title>
      </Helmet>
      <ComingSoon 
        pageName="Contact & Locations" 
        description="Get in touch with our operations team in Pune or schedule a visit to our headquarters." 
      />
    </Layout>
  );
}