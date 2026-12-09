import type { Metadata } from "next";
import "./fair-price.css";
import { FairPricePage } from "@/components/FairPrice";

export const metadata: Metadata = {
  title: "Fair Price Guarantee: Country-Based Pricing | Zorfly",
  description: "How Zorfly's draft Fair Price Guarantee links pricing tiers to GDP per capita, who can apply, how to apply, and the tier for every country.",
  alternates: { canonical: "/pricing-and-plans/fair-price-guarantee" },
};

export default function Page() {
  return <FairPricePage />;
}
