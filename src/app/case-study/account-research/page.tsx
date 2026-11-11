import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AccountResearchClient from "./AccountResearchClient";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Case Study: Days of Account Research, Now 15 Minutes | RevWisely",
  description:
    "How Quantum Energy's sales team turned account research it never had time to finish into a sourced account file in minutes.",
  alternates: { canonical: "/case-study/account-research" },
};

export default function AccountResearchPage() {
  return (
    <>
      <Navbar />
      <AccountResearchClient />
      <Footer />
    </>
  );
}
