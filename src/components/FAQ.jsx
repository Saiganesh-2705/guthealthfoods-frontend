import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FadeUp } from './Motion';

const QA = [
  { q: 'Are your snacks really made without oil?', a: 'Yes. Our nuts, seeds and mixtures are dry-roasted, never fried, and we do not add oil while roasting.' },
  { q: 'Do the laddus contain sugar or jaggery?', a: 'No added sugar at all. They are sweetened only by dates and raisins.' },
  { q: 'How should I store them?', a: 'Keep the pack sealed in a cool, dry place, and close it tightly after opening. Eat within a few weeks of opening for the best crunch.' },
  { q: 'How do I place an order?', a: 'Add items to your cart and either place an order on the site (cash on delivery or online) or send the cart to us on WhatsApp in one tap.' },
  { q: 'Do you take bulk or corporate orders?', a: 'Absolutely. Use the Contact page or message us on WhatsApp with your quantity and date, and we will get back with a quote.' },
  { q: 'Are the products allergen-free?', a: 'Most of our products contain nuts or seeds, and are packed in a facility that handles several of them. If you have an allergy, please check the ingredients on each product or ask us first.' },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="container-x max-w-3xl">
        <FadeUp className="mb-8 text-center">
          <p className="font-display text-sm font-bold uppercase tracking-widest text-gold-deep">Good to know</p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Questions, answered</h2>
        </FadeUp>
        <div className="space-y-3">
          {QA.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="overflow-hidden rounded-2xl bg-white shadow-soft">
                <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-4 p-5 text-left font-display font-bold text-forest-dark">
                  {item.q}
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold"><Plus className="h-4 w-4" /></motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-roast/85">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
