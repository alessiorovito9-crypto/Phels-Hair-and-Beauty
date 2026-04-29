import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import Services from "./components/Services";
import Reviews from "./components/Reviews";
import Gallery from "./components/Gallery";
import BookingCta from "./components/BookingCta";
import LocationSeo from "./components/LocationSeo";
import Contact from "./components/Contact";
import BlogTeaser from "./components/BlogTeaser";
import Footer from "./components/Footer";
import CallFab from "./components/CallFab";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <WhyChooseUs />
      <Services />
      <Reviews />
      <Gallery />
      <BookingCta />
      <LocationSeo />
      <Contact />
      <BlogTeaser />
      <Footer />
      <CallFab />
    </main>
  );
}
