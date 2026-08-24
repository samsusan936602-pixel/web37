import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about FixCraft — precision tools for every repair, born from a garage, built for every home.",
  openGraph: {
    title: "About FixCraft",
    description: "Premium home repair accessories for DIYers and professionals.",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
