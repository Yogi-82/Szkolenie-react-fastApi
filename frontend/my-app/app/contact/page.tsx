import type { Metadata } from "next";
import { PageController } from "@/controllers/PageController";
import { ContactView } from "@/views/ContactView";

export const metadata: Metadata =
  PageController.getInstance().getContactMetadata();

export default function ContactPage() {
  const content = PageController.getInstance().getContactViewModel();
  return <ContactView content={content} />;
}
