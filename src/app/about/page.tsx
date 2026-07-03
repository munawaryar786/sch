import type { Metadata } from "next";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HotelImage } from "@/components/ui/HotelImage";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "About Ambassador Hostel | Hostel Living in Lahore",
  "Learn about Ambassador Hostel, a comfortable and practical hostel in Lahore with rooms, RO water support, hot water in winters, quality mess, and a peaceful environment."
);

const suitableFor = ["Students", "Boys hostel accommodation", "Longer stays", "Guests seeking practical comfort", "Visitors confirming room availability", "Parent-friendly inquiries"];
const values = ["Comfortable rooms", "Clean shared spaces", "RO mineral water support", "Quality mess convenience", "Peaceful environment"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Ambassador Hostel"
        title="Comfortable, Practical Hostel Living"
        subtitle="Ambassador Hostel is designed for comfortable, practical, and peaceful living with essential facilities, clean spaces, RO mineral water support, hot water in winters, quality mess, and a guest-friendly environment."
        image="/images/ambassador-hostel/lounge-tv-area-02.jpg"
        ctaHref="/booking"
        ctaLabel="Send Room Inquiry"
      />
      <AnimatedSection className="bg-white">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-primary">Hostel Story and Positioning</h2>
            <p className="mt-5 leading-8 text-muted">
              Ambassador Hostel focuses on real hostel needs: comfortable rooms, peaceful living, direct inquiry support, RO mineral water, seasonal hot water, clean bathroom facilities, and mess convenience.
            </p>
            <p className="mt-4 leading-8 text-muted">
              The site is intentionally not styled like a luxury hotel. It presents a modern, trustworthy hostel experience for students, parents, guests, and anyone checking room availability before visiting.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/rooms">View Accommodation</ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Contact Hostel
              </ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-soft">
            <HotelImage src="/images/ambassador-hostel/courtyard-entrance.jpg" alt="Ambassador Hostel courtyard entrance" />
          </div>
        </Container>
      </AnimatedSection>
      <WhyChooseUs className="bg-light" />
      <AnimatedSection className="bg-white">
        <Container className="grid gap-8 lg:grid-cols-2">
          <section>
            <h2 className="text-3xl font-bold text-primary">Who Ambassador Hostel Is Suitable For</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {suitableFor.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-md border border-slate-200 p-4">
                  <Icon name="CheckCircle2" className="h-5 w-5 text-secondary" />
                  <span className="font-semibold text-secondary">{item}</span>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-3xl font-bold text-primary">Hostel-Focused Values</h2>
            <div className="mt-6 grid gap-3">
              {values.map((item) => (
                <div key={item} className="rounded-md bg-light p-4 font-semibold text-secondary">
                  {item}
                </div>
              ))}
            </div>
          </section>
        </Container>
      </AnimatedSection>
    </>
  );
}
