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
            <span className="inline-flex items-center gap-2 rounded-full bg-[#1E5C22] px-5 py-1.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-cream shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#6EE76E]" aria-hidden />
              Our Products
            </span>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Pick your crunch</h2>
            <p className="mt-2 text-sm text-roast/80 sm:text-base">Choose your pouch size, tap the eye icon for ingredients, and add to cart.</p>
          </FadeUp>
          <ProductBrowser featuredOnly limit={8} />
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
