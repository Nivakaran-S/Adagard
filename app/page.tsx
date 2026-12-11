import Header from "./components/Header";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Approach from "./components/Approach";
import Teaser from "./components/Teaser";
import Waitlist from "./components/Waitlist";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Approach />
        <Teaser />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
