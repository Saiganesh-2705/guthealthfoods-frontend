import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Heart, Instagram, MessageCircle, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND } from '../lib/config';
import { FadeUp } from './Motion';
import TiltCard3D from './ui/TiltCard3D';

const POSTS = [
  {
    id: 'p1',
    image: '/images/gallery-roasting.jpg',
    caption: 'Morning batch on the cast iron. Zero oil, gentle heat, and the whole kitchen smells like toasted cashews.',
    tags: '#DryRoasted #OilFreeSnacks #GutHealthFoods',
    date: 'Fresh batch',
    likes: 142,
    shopTo: '/shop?category=roasted',
  },
  {
    id: 'p2',
    image: '/images/prod-peanut-laddu.jpg',
    caption: 'Hand-rolled peanut & seed laddus bound only with soft dates. No sugar syrup, no jaggery — just real bite.',
    tags: '#NoSugarLaddu #DateSweetened #HealthySweets',
    date: 'Customer favourite',
    likes: 218,
    shopTo: '/shop?category=laddu',
  },
  {
    id: 'p3',
    image: '/images/prod-pepper-cashew-pumpkin.jpg',
    caption: 'Cracked black pepper meets slow-toasted cashews and pumpkin seeds. Your 4 PM desk snack upgrade.',
    tags: '#PepperCashew #HighProtein #SmartSnacking',
    date: 'Just packed',
    likes: 186,
    shopTo: '/shop?category=roasted',
  },
  {
    id: 'p4',
    image: '/images/cat-giftbox.jpg',
    caption: 'Eco-kraft hampers tied with twine — packed to order for teams, weddings, and family celebrations.',
    tags: '#CorporateGifting #WellnessHamper #ZeroOil',
    date: 'Bulk orders open',
    likes: 164,
    shopTo: '/contact?topic=bulk',
  },
];

export default function SocialFeed() {
  const [liked, setLiked] = useState({});
  const [active, setActive] = useState(null);

  const toggleLike = (id, e) => {
    e.stopPropagation();
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="relative bg-cream-warm py-16 sm:py-20">
      <div className="container-x">
        {/* Top Instagram-style header bar (matching Image 4 layout) */}
        <FadeUp className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src="/images/logo.jpg"
              alt={BRAND.name}
              className="h-12 w-12 rounded-full bg-white object-cover shadow-sm ring-2 ring-gold/60"
            />
            <div>
              <h2 className="font-display text-xl font-extrabold text-forest-dark sm:text-2xl">
                What&apos;s fresh on Instagram?
              </h2>
              <p className="text-xs font-medium text-roast/75 sm:text-sm">
                @guthealthfoods · Behind-the-scenes roasting &amp; daily batches
              </p>
            </div>
          </div>

          <a
            href={BRAND.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#C45328] px-5 py-2.5 font-display text-xs font-bold text-cream shadow-sm transition hover:-translate-y-0.5 hover:bg-[#A6421D] sm:text-sm"
          >
            <Instagram className="h-4 w-4" />
            Follow Us
          </a>
        </FadeUp>

        {/* 4 responsive editorial post cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POSTS.map((post, i) => {
            const isLiked = !!liked[post.id];
            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
              >
                <TiltCard3D maxTilt={6} className="rounded-3xl">
                  <article
                    onClick={() => setActive(post)}
                    className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift"
                  >
                    {/* Mini card header */}
                    <div className="flex items-center justify-between px-4 py-3">
                      <div className="flex items-center gap-2">
                        <img
                          src="/images/logo.jpg"
                          alt=""
                          className="h-7 w-7 rounded-full object-cover ring-1 ring-forest/15"
                        />
                        <span className="font-display text-xs font-bold text-forest-dark">
                          guthealthfoods
                        </span>
                      </div>
                      <Instagram className="h-4 w-4 text-[#C45328]" />
                    </div>

                    {/* Square HD photo */}
                    <div className="relative aspect-square overflow-hidden bg-[#E4EFE0]">
                      <img
                        src={post.image}
                        alt={post.caption}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/25">
                        <span className="scale-90 rounded-full bg-white/90 px-3.5 py-1.5 font-display text-xs font-bold text-forest-dark opacity-0 shadow transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                          View post
                        </span>
                      </div>
                    </div>

                    {/* Actions + caption */}
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 1.35 }}
                            onClick={(e) => toggleLike(post.id, e)}
                            aria-label={isLiked ? 'Unlike post' : 'Like post'}
                            className="inline-flex items-center gap-1 text-xs font-bold text-forest-dark"
                          >
                            <Heart
                              className={`h-4 w-4 transition ${
                                isLiked ? 'fill-[#C45328] text-[#C45328]' : 'text-roast/70'
                              }`}
                            />
                            {post.likes + (isLiked ? 1 : 0)}
                          </motion.button>
                          <MessageCircle className="h-4 w-4 text-roast/60" />
                        </div>
                        <span className="text-[11px] font-medium text-roast/60">{post.date}</span>
                      </div>

                      <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-roast/85">
                        {post.caption}
                      </p>
                      <p className="mt-auto pt-2 text-[11px] font-semibold text-forest/75">
                        {post.tags}
                      </p>
                    </div>
                  </article>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-black/65 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Instagram post preview"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close preview"
                className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-forest-dark shadow hover:bg-cream"
              >
                <X className="h-4 w-4" />
              </button>

              <img
                src={active.image}
                alt={active.caption}
                className="aspect-square w-full object-cover md:h-full"
              />

              <div className="flex flex-col p-6 sm:p-8">
                <div className="flex items-center gap-2.5 border-b border-forest/10 pb-4">
                  <img
                    src="/images/logo.jpg"
                    alt=""
                    className="h-9 w-9 rounded-full object-cover ring-1 ring-gold/60"
                  />
                  <div>
                    <p className="font-display text-sm font-extrabold text-forest-dark">
                      {BRAND.name}
                    </p>
                    <p className="text-[11px] text-roast/65">@guthealthfoods</p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-roast/90">{active.caption}</p>
                <p className="mt-3 text-xs font-semibold text-forest">{active.tags}</p>

                <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
                  <Link
                    to={active.shopTo}
                    onClick={() => setActive(null)}
                    className="btn-green !px-5 !py-2.5 text-sm"
                  >
                    Shop This
                  </Link>
                  <a
                    href={BRAND.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline !px-5 !py-2.5 text-sm"
                  >
                    Instagram <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
