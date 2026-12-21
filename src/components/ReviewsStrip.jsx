import { Quote, Star } from 'lucide-react';
import { FadeUp, Stagger, StaggerItem } from './Motion';

const REVIEWS = [
  {
    name: 'Priya S.',
    city: 'Anna Nagar, Chennai',
    item: 'Pepper Cashew & Pumpkin Seed',
    quote: 'You genuinely cannot tell there is zero oil. My whole family finished the 200g pack in two evenings.',
  },
  {
    name: 'Karthik R.',
    city: 'RS Puram, Coimbatore',
    item: 'Peanut Ball & Seeds Laddu',
    quote: 'Finally a sweet snack I feel good handing to my parents. Just dates, nuts and real crunch.',
  },
  {
    name: 'Meena V.',
    city: 'KK Nagar, Madurai',
    item: 'Sprouted Dry Green Gram Mix',
    quote: 'So light after my evening tea — no heavy fried feeling at all. Reordered twice this month.',
  },
  {
    name: 'Arun M.',
    city: 'Koramangala, Bengaluru',
    item: 'Corporate Gift Hampers',
    quote: 'We ordered 40 hampers for our team meetup. Everyone asked where the pepper cashews came from.',
  },
];

export default function ReviewsStrip() {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="container-x">
        <FadeUp className="mb-10 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#C45328]">
              Happy Snackers
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Real notes from real kitchens
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white px-4 py-2 text-xs font-bold text-forest-dark shadow-sm">
            <span className="flex text-gold-deep" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
            Loved by families &amp; teams
          </div>
        </FadeUp>

        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((r) => (
            <StaggerItem key={r.name}>
              <figure className="flex h-full flex-col rounded-3xl border border-forest/10 bg-white p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="flex items-center justify-between">
                  <div className="flex text-gold-deep" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-forest/15" aria-hidden />
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-roast/90">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-auto border-t border-forest/10 pt-4">
                  <p className="font-display text-sm font-extrabold text-forest-dark">{r.name}</p>
                  <p className="text-[11px] font-medium text-roast/65">{r.city}</p>
                  <span className="mt-2 inline-block rounded-full bg-[#E4EFE0] px-2.5 py-0.5 text-[10px] font-bold text-forest">
                    {r.item}
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
