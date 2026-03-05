import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ChefSection from "@/components/ChefSection";
import MenuSection from "@/components/MenuSection";
import Reservation from "@/components/Reservation";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <ChefSection />
      <MenuSection />
      <Reservation />
      <Gallery />
      <Footer />
    </main>
  );
};

export default Index;
