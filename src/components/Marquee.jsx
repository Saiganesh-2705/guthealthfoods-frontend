const PHRASES = ['100% Natural', 'Oil-Free', 'Zero Deep Fry', 'No Added Sugar', 'Gut Friendly'];

// Endless ticker: the list is rendered twice and the track slides -50% on loop.
export default function Marquee() {
  const row = [...PHRASES, ...PHRASES, ...PHRASES];
  return (
    <div className="overflow-hidden bg-gold py-3 text-forest-dark" aria-label={PHRASES.join(', ')}>
      <div className="flex w-max animate-marquee will-change-transform" aria-hidden>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((p, i) => (
              <span key={`${k}-${i}`} className="flex items-center font-display text-sm font-bold uppercase tracking-wider">
                <span className="px-6">{p}</span>
                <span className="text-forest/60">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
