import Hero from "../components/Hero/Hero";
import Promotions from "../components/Promotions/Promotions";
import CategorySlider from "../components/CategorySlider/CategorySlider";
import Trending from "../components/Trending/Trending";
import FlashDeals from "../components/FlashDeals/FlashDeals";
import Testimonials from "../components/Testimonials/Testimonials";
import Newsletter from "../components/Newsletter/Newsletter";
import Footer from "../components/Footer/Footer";
import TrustStrip from "../components/TrustStrip/TrustStrip";

function Home() {
  return (
    <div className="home-stack">
      <Hero />
      <TrustStrip />
      <Promotions />
      <CategorySlider />
      <Trending />
      <FlashDeals />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default Home;