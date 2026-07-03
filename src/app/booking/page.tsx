import Image from "next/image";
import type { Metadata } from "next";
import { BookingForm } from "@/components/forms/BookingForm";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { phoneHref, whatsappUrl } from "@/lib/utils";

export const metadata: Metadata = pageMetadata(
  "Book Your Room | Ambassador Hostel",
  "Send a frontend-only demo room inquiry to Ambassador Hostel for hostel room availability, room preference, move-in date, and stay duration."
);

export default function BookingPage() {
  return (
    <>
      <PageHero
        eyebrow="Booking Inquiry"
        title="Book Your Room at Ambassador Hostel"
        subtitle="This frontend-only demo inquiry form collects room preference and move-in details. Ambassador Hostel team confirms final availability directly."
        image="/images/ambassador-hostel/hostel-room-02.jpg"
      />
      <AnimatedSection className="bg-light">
        <Container className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <BookingForm />
          <aside className="rounded-lg border border-slate-200 bg-white p-6 shadow-soft">
            <div className="relative h-20 w-20 overflow-hidden rounded-full border border-slate-200 bg-white">
              <Image src={site.logo} alt="Ambassador Hostel logo" fill className="object-cover" sizes="80px" />
            </div>
            <Icon name="MessageCircle" className="mt-6 h-8 w-8 text-secondary" />
            <h2 className="mt-4 text-2xl font-bold text-primary">Prefer WhatsApp or Call?</h2>
            <p className="mt-3 leading-7 text-muted">
              Use the prefilled WhatsApp message or call directly to ask about room availability, room preference, mess details, RO water support, and move-in timing.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <ButtonLink href={whatsappUrl(site.bookingMessage)}>WhatsApp Inquiry</ButtonLink>
              <ButtonLink href={phoneHref(site.phone)} variant="outline">Call Now</ButtonLink>
            </div>
          </aside>
        </Container>
      </AnimatedSection>
    </>
  );
}
