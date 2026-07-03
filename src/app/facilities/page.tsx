import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HotelImage } from "@/components/ui/HotelImage";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { facilities } from "@/data/facilities";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Facilities | Ambassador Hostel",
  "Facilities at Ambassador Hostel include comfortable rooms, RO mineral water support, hot water in winters, quality mess, lounge and TV sitting area, and clean bathroom facilities."
);

const sections = [
  {
    title: "Comfortable Hostel Rooms",
    image: "/images/ambassador-hostel/hostel-room-03.jpg",
    text: "Comfortable room options are designed for practical and peaceful hostel living. Room preference and availability can be confirmed before booking."
  },
  {
    title: "Lounge / TV Sitting Area",
    image: "/images/ambassador-hostel/lounge-tv-area-02.jpg",
    text: "Shared sitting areas with TV provide a simple place to relax. Facility availability can be confirmed before booking."
  },
  {
    title: "Bathroom and Daily Convenience",
    image: "/images/ambassador-hostel/bathroom-02.jpg",
    text: "Bathroom facilities are available for daily comfort and convenience, with hot water support available during winter season."
  }
];

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Facilities"
        title="Hostel Facilities for Comfortable Living"
        subtitle="Ambassador Hostel focuses on practical guest comfort: RO mineral water support, hot water in winters, quality mess, lounge space, clean bathrooms, and direct room inquiry support."
        image="/images/ambassador-hostel/ro-water-plant-poster.jpg"
      />
      <AnimatedSection className="bg-light">
        <Container>
          <SectionHeading title="Facilities at a Glance" subtitle="Only confirmed or image-supported facilities are presented. Facility availability can be confirmed before booking." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {facilities.map((item) => (
              <article key={item.title} className="rounded-lg border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-accent/70 hover:shadow-soft">
                <Icon name={item.icon} className="h-6 w-6 text-secondary" />
                <h2 className="mt-4 font-bold text-primary">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </AnimatedSection>
      <AnimatedSection className="bg-white">
        <Container className="grid gap-6 lg:grid-cols-3">
          {sections.map((section) => (
            <article key={section.title} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <div className="relative aspect-[4/3]">
                <HotelImage src={section.image} alt={section.title} />
              </div>
              <div className="p-5">
                <h2 className="text-xl font-bold text-primary">{section.title}</h2>
                <p className="mt-3 leading-7 text-muted">{section.text}</p>
              </div>
            </article>
          ))}
        </Container>
      </AnimatedSection>
      <section className="bg-cream py-14">
        <Container className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-primary">Confirm Facilities Before Booking</h2>
            <p className="mt-2 max-w-3xl leading-7 text-muted">
              Room availability, mess details, hot water support, and other facility details can be confirmed through call, WhatsApp, or the demo inquiry form.
            </p>
          </div>
          <ButtonLink href="/booking">Submit Inquiry</ButtonLink>
        </Container>
      </section>
    </>
  );
}
