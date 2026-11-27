import type { Metadata } from "next";
import { PageController } from "@/controllers/PageController";
import { AboutView } from "@/views/AboutView";

export const metadata: Metadata = PageController.getInstance().getAboutMetadata();

export default function AboutPage() {
  const content = PageController.getInstance().getAboutViewModel();
  return <AboutView content={content} />;
}
