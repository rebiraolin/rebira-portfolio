import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Background from "@/components/Background";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <Background />
        <Contact />
      </main>
    </>
  );
}
