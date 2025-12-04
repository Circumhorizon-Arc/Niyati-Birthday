import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Timeline } from "@/components/Timeline";
import { Gallery } from "@/components/Gallery";
import { Guestbook } from "@/components/Guestbook";
import { GiftIdeas } from "@/components/GiftIdeas";
import { Surprise } from "@/components/Surprise";
import { Footer } from "@/components/Footer";
import { AudioPlayer } from "@/components/AudioPlayer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Hero />
      <Intro />
      <Gallery />
      <Timeline />
      <Guestbook />
      <GiftIdeas />
      <Surprise />
      <Footer />
      <AudioPlayer />
    </main>
  );
}
