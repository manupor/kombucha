import Header from "@/components/Header";
import StoryScroll from "@/components/StoryScroll";
import Ingredients from "@/components/Ingredients";
import Process from "@/components/Process";
import FlavorPanels from "@/components/FlavorPanels";
import Shop from "@/components/Shop";
import Reviews from "@/components/Reviews";
import Stockists from "@/components/Stockists";
import Faq from "@/components/Faq";
import Journal from "@/components/Journal";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <StoryScroll />
      <Ingredients />
      <Process />
      <FlavorPanels />
      <Shop />
      <Reviews />
      <Stockists />
      <Faq />
      <Journal />
      <Footer />
    </main>
  );
}
