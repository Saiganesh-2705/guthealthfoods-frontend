import { useSearchParams } from 'react-router-dom';
import { Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ContactForm from '../components/ContactForm';
import FAQ from '../components/FAQ';
import { BRAND } from '../lib/config';
import { whatsappHelloUrl } from '../lib/whatsapp';
import { FadeUp } from '../components/Motion';

export default function Contact() {
  const [params] = useSearchParams();
  const bulk = params.get('topic') === 'bulk';

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={bulk ? 'Bulk & corporate orders' : 'We would love to hear from you'}
        videoSrc="/contact-video.mp4"
        images={[
          { src: '/images/bulk-hamper.jpg', label: 'Custom Corporate Gift Hampers' },
          { src: '/images/cat-giftbox.jpg', label: 'Eco-Kraft Boxes Tied with Twine' },
          { src: '/images/cat-laddu.jpg', label: 'Festive Date & Dry-Fruit Laddus' },
          { src: '/images/gallery-packing.jpg', label: 'Sealed Fresh to Your Delivery Date' },
        ]}
      >
        {bulk
          ? 'Tell us what you need, how many, and by when. We will come back with a quote.'
          : 'Questions, feedback, gifting ideas or just want to say hi? Drop us a message.'}
      </PageHeader>

      <section className="bg-cream py-14 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <FadeUp>
            <div className="scallop bg-sage px-7 py-14 shadow-soft sm:px-10">
              <p className="text-center font-display text-xs font-bold uppercase tracking-[0.18em] text-forest">
                Say Hello
              </p>
              <h2 className="mt-1 text-center text-3xl font-extrabold !text-terra">Get in touch</h2>
              <ul className="mt-7 space-y-3 text-sm sm:text-base">
                <li>
                  <a
                    href="tel:+919345751785"
                    className="flex items-center gap-3 rounded-xl bg-cream/70 px-4 py-3 font-semibold text-forest-dark transition hover:bg-cream"
                  >
                    <Phone className="h-5 w-5 shrink-0 text-terra" /> {BRAND.displayPhone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="flex items-center gap-3 break-all rounded-xl bg-cream/70 px-4 py-3 font-semibold text-forest-dark transition hover:bg-cream"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-terra" /> {BRAND.email}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappHelloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl bg-cream/70 px-4 py-3 font-semibold text-forest-dark transition hover:bg-cream"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0 text-forest" /> Chat on WhatsApp
                  </a>
                </li>
                <li className="flex items-center gap-3 px-1 pt-2 text-xs font-medium text-roast/80 sm:text-sm">
                  <Clock className="h-4 w-4 shrink-0 text-forest" /> We usually reply within a day
                </li>
              </ul>
              <ul className="mt-7 space-y-2 border-t border-forest/10 pt-6 text-sm text-forest-dark/90">
                {[
                  'Product enquiries',
                  'Help with your order',
                  'Feedback on our products',
                  'Gifting, bulk and corporate orders',
                  'Collaborations and partnerships',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-terra" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h2 className="mb-6 text-3xl font-extrabold">{bulk ? 'Request a quote' : 'Send us a message'}</h2>
            <ContactForm key={bulk ? 'bulk' : 'general'} topic={bulk ? 'bulk' : 'general'} />
          </FadeUp>
        </div>
      </section>

      <FAQ />
    </>
  );
}
