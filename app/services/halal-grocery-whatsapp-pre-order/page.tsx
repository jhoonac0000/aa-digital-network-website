import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WhatsApp Pre-Order System for Halal Grocers & Butchers | AA Digital Network",
  description: "WhatsApp Pre-Order System for halal grocers and butchers — catalog by cut and weight, Ramadan slots, templates and counter QR. Done for you.",
  alternates: { canonical: `https://aa-digital-network-website.pages.dev/services/halal-grocery-whatsapp-pre-order` },
  openGraph: { title: "WhatsApp Pre-Order System for Halal Grocers & Butchers | AA Digital Network", description: "WhatsApp Pre-Order System for halal grocers and butchers — catalog by cut and weight, Ramadan slots, templates and counter QR. Done for you.", url: `https://aa-digital-network-website.pages.dev/services/halal-grocery-whatsapp-pre-order`, type: "website", siteName: "AA Digital Network", images: [`https://aa-digital-network-website.pages.dev/og.png`] },
};

import ServicePage from "@/components/ServicePage";
import { getService } from "@/data/services";

const service = getService("halal-grocery-whatsapp-pre-order")!;

export default function Page() {
  return <ServicePage service={service} />;
}
