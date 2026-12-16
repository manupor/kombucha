import StoryScroll from "@/components/StoryScroll";
import { Closing, FindUs, Origin } from "@/components/HomeSections";

export default function Home() {
  return (
    <main>
      <StoryScroll />
      <Origin />
      <FindUs />
      <Closing />
    </main>
  );
}
