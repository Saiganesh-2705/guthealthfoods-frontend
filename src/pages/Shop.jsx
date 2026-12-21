import { useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ProductBrowser from '../components/ProductBrowser';
import TrustStrip from '../components/TrustStrip';
import BulkBanner from '../components/BulkBanner';
import { CATEGORIES } from '../lib/config';

export default function Shop() {
  const [params] = useSearchParams();
  const wanted = params.get('category');
  const initial = CATEGORIES.some((c) => c.id === wanted) ? wanted : 'all';

  return (
    <>
      <PageHeader
        eyebrow="Shop"
        title="Roasted, never fried"
        videoSrc="/shop-video.mp4"
        images={[
          { src: '/images/prod-pepper-cashew-pumpkin.jpg', label: 'Pepper Cashew & Pumpkin Seeds' },
          { src: '/images/prod-peanut-laddu.jpg', label: 'No-Added-Sugar Seed Laddus' },
          { src: '/images/cat-sprouted.jpg', label: 'Sprouted Dry Green Gram Mix' },
          { src: '/images/prod-pepper-cashew.jpg', label: 'Dry-Roasted Pepper Cashews' },
        ]}
      >
        Nuts, seed mixtures and no-added-sugar laddus. Choose a pack size, add to cart, and order here or on WhatsApp.
      </PageHeader>
      <section className="bg-cream py-14 sm:py-16">
        <div className="container-x">
          {/* key forces a fresh filter when the category link in the URL changes */}
          <ProductBrowser key={initial} initialCategory={initial} />
        </div>
      </section>
      <TrustStrip />
      <BulkBanner />
    </>
  );
}
