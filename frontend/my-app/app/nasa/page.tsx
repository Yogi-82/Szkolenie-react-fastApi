import type { Metadata } from "next";
import { PageController } from "@/controllers/PageController";
import { NasaView } from "@/views/NasaView";

export const metadata: Metadata =
  PageController.getInstance().getNasaMetadata();

export default function NasaPage() {
  const content = PageController.getInstance().getNasaViewModel();
  return <NasaView content={content} />;
}
