import {
  Approach,
  Contact,
  GrocerySidekickChapter,
  Hero,
  Perspective,
  ReadMyStripChapter,
  RygerChapters,
  VeraTeachChapter,
} from "@/components/Home";

export default function Home() {
  return (
    <>
      <Hero />
      <VeraTeachChapter />
      <RygerChapters />
      <ReadMyStripChapter />
      <GrocerySidekickChapter />
      <Approach />
      <Perspective />
      <Contact />
    </>
  );
}
