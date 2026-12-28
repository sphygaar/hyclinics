import type { Metadata } from "next";
import OpsRequests from "@/components/OpsRequests";

export const metadata: Metadata = { title: "Requests | HyClinics Ops", robots: { index: false, follow: false } };

export default function Page() {
  return <OpsRequests />;
}
