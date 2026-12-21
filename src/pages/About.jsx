import { Link } from 'react-router-dom';
import { Heart, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Process from '../components/Process';
import IngredientSpotlight from '../components/IngredientSpotlight';
import { FadeUp, Stagger, StaggerItem } from '../components/Motion';

const VALUES = [
  { Icon: Leaf, title: 'Natural', text: 'Whole nuts, seeds, dates and spices. If we cannot explain an ingredient simply, it does not go in.' },
  { Icon: Heart, title: 'Healthy', text: 'Fibre, plant protein and good fats, without frying and without added sugar.' },
  { Icon: Sparkles, title: 'Tasty', text: 'Healthy only works if you actually want to eat it. We taste every batch before it ships.' },
  { Icon: ShieldCheck, title: 'Honest', text: 'Clear labels, clear ingredient lists, and straight answers when you ask us a question.' },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title="Snacking, the gut-friendly way"
        videoSrc="/about-video.mp4"
        images={[
          { src: '/images/gallery-packing.jpg', label: 'Packed Fresh in Small Batches' },
          { src: '/images/cat-seeds.jpg', label: 'Whole Seeds & Honest Ingredients' },
          { src: '/images/gallery-laddus.jpg', label: 'Hand-Rolled with Soft Dates' },
          { src: '/images/gallery-roasting.jpg', label: 'Slow Dry-Roasted in Cast Iron' },
        ]}
      >
        Gut Health Foods began with a simple idea: ready-to-eat nuts and seeds that are roasted, not fried, and laddus that are sweet without sugar.
      </PageHeader>

      <section className="bg-cream py-16 sm:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <FadeUp>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Why we do it this way</h2>
            <div className="mt-5 space-y-4 text-roast/85">
              <p>Most packaged snacks are deep fried or loaded with sugar, and they sit heavy afterwards. We wanted something you could reach for at 4 pm and still feel good about at 5.</p>
              <p>So we dry-roast everything, sprout the green gram before roasting, and let dates and raisins do the sweetening in our laddus. It takes a little more care, and we think you can taste it.</p>
              <p>We pack in small batches, in 100g and 200g sizes, so what reaches you is fresh and crunchy.</p>
            </div>
            <Link to="/shop" className="btn-green mt-7">Explore the range</Link>
          </FadeUp>

          {/* Pull-quote card */}
          <FadeUp delay={0.15}>
            <div className="relative rounded-3xl bg-forest p-8 text-cream shadow-lift sm:p-10">
              <span className="absolute -top-5 left-8 grid h-12 w-12 place-items-center rounded-2xl bg-gold font-display text-3xl font-extrabold text-forest-dark">“</span>
              <p className="font-display text-2xl font-bold leading-snug sm:text-3xl">Nuts and seeds as ready-to-eat mixtures — without oil and deep fry.</p>
              <p className="mt-4 text-sm text-cream/70">That is our whole promise, in one line.</p>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="bg-cream-warm py-16 sm:py-20">
        <div className="container-x">
          <FadeUp className="mb-10 text-center">
            <p className="font-display text-sm font-bold uppercase tracking-widest text-gold-deep">What we stand for</p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Four simple promises</h2>
          </FadeUp>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ Icon, title, text }) => (
              <StaggerItem key={title} className="rounded-3xl bg-white p-6 shadow-soft">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-forest text-gold"><Icon className="h-7 w-7" /></span>
                <h3 className="mt-4 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm text-roast/80">{text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <Process />
      <IngredientSpotlight />
    </>
  );
}
