import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HotelImage } from "@/components/ui/HotelImage";
import { Icon } from "@/components/ui/Icon";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { phoneHref, whatsappUrl } from "@/lib/utils";

export const metadata: Metadata = pageMetadata(
  "Location | Ambassador Hostel",
  "Find Ambassador Hostel location details. The full address placeholder will be updated when the final Ambassador Hostel address is provided."
);

const landmarks = ["Nearby places placeholder", "Transport access placeholder", "Food and market access placeholder", "Student area guidance placeholder"];
const tips = ["Call or WhatsApp before visiting.", "Confirm room availability before arrival.", "Use the final address once provided for ride-hailing apps.", "Ask about room preference, mess details, and facility availability."];

export default function LocationPage() {
  return (
    <>
      <PageHero
        eyebrow="Location"
        title="Ambassador Hostel Location"
        subtitle="The final address will be added when provided. Until then, use the placeholder address and direct call or WhatsApp support for visit guidance."
        image="/images/ambassador-hostel/courtyard-entrance.jpg"
      />
      <AnimatedSection className="bg-white">
        <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-soft">
            <Icon name="MapPin" className="h-8 w-8 text-secondary" />
            <h2 className="mt-4 text-2xl font-bold text-primary">Address</h2>
            <p className="mt-3 leading-7 text-muted">{site.address}</p>
            <div className="mt-6 flex flex-col gap-3">
              <ButtonLink href={site.mapUrl}>Get Directions</ButtonLink>
              <ButtonLink href={phoneHref(site.phone)} variant="outline">
                Call Now
              </ButtonLink>
              <ButtonLink href={whatsappUrl(site.bookingMessage)} variant="outline">
                WhatsApp Inquiry
              </ButtonLink>
            </div>
          </div>
          <MapEmbed />
        </Container>
      </AnimatedSection>
      <AnimatedSection className="bg-light">
        <Container className="grid gap-8 lg:grid-cols-3">
          <Info title="Nearby Places" items={landmarks} />
          <Info title="Map Placeholder" items={["Google map placeholder is ready", "Replace the address when provided", "Directions button uses Ambassador Hostel Lahore search"]} />
          <Info title="Visit Tips" items={tips} />
        </Container>
      </AnimatedSection>
      <section className="bg-white py-14">
        <Container className="grid items-center gap-8 lg:grid-cols-2">
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg shadow-soft">
            <HotelImage src="/images/ambassador-hostel/exterior-building.jpg" alt="Ambassador Hostel exterior building" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-primary">Visit Before Booking</h2>
            <p className="mt-3 leading-7 text-muted">You can contact Ambassador Hostel before visiting to confirm room availability, room preference, mess details, and facility availability.</p>
            <ButtonLink href="/contact" className="mt-6">
              Contact Ambassador Hostel
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}

function Info({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6">
      <h2 className="text-xl font-bold text-primary">{title}</h2>
      <ul className="mt-4 grid gap-3 text-muted">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <Icon name="CheckCircle2" className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
