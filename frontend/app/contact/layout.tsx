import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — Get in Touch With Stitch Tailoring Support",
  description:
    "Contact Stitch for custom tailoring bookings, pickup and drop-off support, or studio inquiries. Find our contact number, studio address, and support hours.",
  alternates: {
    canonical: "https://stitch.org.in/contact",
  },
  openGraph: {
    title: "Contact Us — Get in Touch With Stitch Tailoring Support",
    description:
      "Contact Stitch for custom tailoring bookings, pickup and drop-off support, or studio inquiries. Find our contact number, studio address, and support hours.",
    url: "https://stitch.org.in/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
