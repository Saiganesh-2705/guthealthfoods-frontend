import { Leaf, HeartPulse, Smile, FlameKindling } from 'lucide-react';
import { Stagger, StaggerItem } from './Motion';

const ITEMS = [
  { Icon: Leaf, title: 'Natural', text: 'Whole nuts, seeds and dates. Nothing artificial.' },
  { Icon: HeartPulse, title: 'Healthy', text: 'Fibre, protein and good fats in every handful.' },
  { Icon: Smile, title: 'Tasty', text: 'Dry-roasted crunch you will keep reaching for.' },
  { Icon: FlameKindling, title: 'No Oil & No Deep Fry', text: 'Roasted dry. Never fried.' },
];

export default function TrustStrip() {
  return (
    <section className="bg-cream-warm py-10">
      <Stagger className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ Icon, title, text }) => (
          <StaggerItem key={title} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-soft">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-forest text-gold">
              <Icon className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-base font-bold">{title}</h3>
              <p className="text-sm text-roast/80">{text}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
