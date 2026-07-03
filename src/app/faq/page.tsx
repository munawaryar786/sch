import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "FAQ | Ambassador Hostel",
  "Frequently asked questions about Ambassador Hostel booking, rooms, RO mineral water, hot water in winters, mess facility, WhatsApp contact, and location placeholder."
);

export default function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        subtitle="Helpful answers about Ambassador Hostel, room inquiries, facilities, RO water, hot water in winters, mess support, WhatsApp contact, and location details."
        image="/images/ambassador-hostel/dining-lounge-area.jpg"
      />
      <AnimatedSection className="bg-light">
        <Container>
          <SectionHeading title="Before You Book" subtitle="Confirm exact room availability, room preference, mess details, and facility availability before booking." />
          <div className="mx-auto grid max-w-4xl gap-4">
            {faqs.map((item) => (
              <details key={item.question} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <summary className="cursor-pointer text-base font-bold text-primary">
                  <span className="mr-2 text-secondary">{item.category}</span>
                  {item.question}
                </summary>
                <p className="mt-3 leading-7 text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </AnimatedSection>
    </>
  );
}
