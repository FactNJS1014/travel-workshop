import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import Explore from "@/components/Explore/Explore";
import Journal from "@/components/Journal/Journal";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  const bgImage: React.CSSProperties = {
    backgroundImage: "url('/assets/hero.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "bottom",
    backgroundRepeat: "no-repeat",
    position: "relative",
  };
  return (
    <div className="overflow-x-hidden bg-gray-950 text-white relative">
      <div style={bgImage}>
        <Navbar />
        <Hero />
        <Explore />
        <Journal />
        <Footer />
      </div>
    </div>
  );
}
