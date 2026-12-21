import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import TrustStrip from '../components/TrustStrip';
import CategoryTiles from '../components/CategoryTiles';
import ProductBrowser from '../components/ProductBrowser';
import OilFreeCompare from '../components/OilFreeCompare';
import WhyUs from '../components/WhyUs';
import IngredientSpotlight from '../components/IngredientSpotlight';
import Process from '../components/Process';
import BulkBanner from '../components/BulkBanner';
import ReachBanner from '../components/ReachBanner';
import ReviewsStrip from '../components/ReviewsStrip';
import SocialFeed from '../components/SocialFeed';
import FAQ from '../components/FAQ';
import { FadeUp } from '../components/Motion';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoryTiles />

      <section id="shop" className="bg-cream-warm py-16 sm:py-20">
        <div className="container-x">
          <FadeUp className="mx-auto mb-8 max-w-2xl text-center">
            <p className="font-display text-sm font-bold uppercase tracking-widest text-gold-deep">Our Products</p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Pick your crunch</h2>
            <p className="mt-3 text-roast/80">A few favourites to start with. Tap any product for ingredients and pack sizes.</p>
          </FadeUp>
          <ProductBrowser featuredOnly limit={6} />
          <div className="mt-10 text-center">
            <Link to="/shop" className="btn-outline">See the full range <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <OilFreeCompare />
      <WhyUs />
      <IngredientSpotlight />
      <Process />
      <BulkBanner />
      <ReachBanner />
      <ReviewsStrip />
      <SocialFeed />
      <FAQ />
    </>
  );
}
