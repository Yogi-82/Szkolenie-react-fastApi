import { PageController } from "@/controllers/PageController";
import { HomeView } from "@/views/HomeView";

export default function HomePage() {
  const content = PageController.getInstance().getHomeViewModel();
  return <HomeView content={content} />;
}
