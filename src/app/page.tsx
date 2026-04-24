import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/ui/Hero";
import Problem from "@/components/ui/Problem";
import Features from "@/components/ui/Features";
import Pricing from "@/components/ui/Pricing";
import Footer from "@/components/ui/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Features />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
