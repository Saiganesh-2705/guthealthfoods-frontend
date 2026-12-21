import { motion } from 'framer-motion';
import { Flame, PackageCheck, Sprout } from 'lucide-react';
import { FadeUp } from './Motion';

const STEPS = [
  { Icon: Sprout, title: 'Sprouted / Sourced', text: 'We pick quality nuts and seeds, and sprout the green gram for easier digestion.' },
  { Icon: Flame, title: 'Dry Roasted', text: 'Slow dry-roasted until crunchy. No oil, no deep frying, ever.' },
  { Icon: PackageCheck, title: 'Sealed Fresh', text: 'Packed in small batches so every pack opens as crunchy as the day it was roasted.' },
];

export default function Process() {
  return (
    <section id="story" className="bg-cream py-20">
      <div className="container-x">
        <FadeUp className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-display text-sm font-bold uppercase tracking-widest text-gold-deep">Our Story</p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Made simple. Made honest.</h2>
          <p className="mt-3 text-roast/80">Three steps from farm to your snack bowl, with the oil and the sugar left out.</p>
        </FadeUp>

        <div className="relative grid gap-8 md:grid-cols-3">
          {/* Connector line that draws itself as the section scrolls into view (desktop) */}
          <div className="absolute left-[16%] right-[16%] top-10 hidden h-1 rounded bg-forest/10 md:block">
            <motion.div
              className="h-full origin-left rounded bg-gold"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.6, ease: 'easeInOut' }}
            />
          </div>

          {STEPS.map(({ Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.35 }}
              className="relative text-center"
            >
              <div className="relative mx-auto mb-5 grid h-20 w-20 place-items-center rounded-full bg-forest text-gold shadow-lift">
                <Icon className="h-9 w-9" />
                <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-gold font-display text-sm font-extrabold text-forest-dark">
                  {i + 1}
                </span>
              </div>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm text-roast/80">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
