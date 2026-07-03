import Image from "next/image";
import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { phoneHref, whatsappUrl } from "@/lib/utils";

export const metadata: Metadata = pageMetadata(
  "Contact Ambassador Hostel",
  "Contact Ambassador Hostel by phone, WhatsApp, inquiry form, or map placeholder for room availability and hostel facility confirmation."
);

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Ambassador Hostel"
        subtitle="Call, WhatsApp, get directions, or send a message to inquire about hostel room availability and facility details."
        image="/images/ambassador-hostel/lounge-tv-area-03.jpg"
      />
      <AnimatedSection className="bg-light">
        <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-4">
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <span className="relative h-16 w-16 overflow-hidden rounded-full border border-slate-200 bg-white">
                  <Image src={site.logo} alt="Ambassador Hostel logo" fill className="object-cover" sizes="64px" />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-primary">{site.name}</h2>
                  <p className="text-sm font-semibold text-muted">{site.tagline}</p>
                </div>
              </div>
            </div>
            <Card icon="Phone" title="Call Now" text={site.phone} href={phoneHref(site.phone)} />
            <Card icon="MessageCircle" title="WhatsApp Inquiry" text={site.whatsapp} href={whatsappUrl(site.bookingMessage)} />
            <Card icon="MapPin" title="Address" text={site.address} href={site.mapUrl} />
            <ButtonLink href="/booking" className="justify-center">Book Your Room</ButtonLink>
          </div>
          <ContactForm />
        </Container>
      </AnimatedSection>
      <section className="bg-white py-14">
        <Container className="grid gap-6 lg:grid-cols-2">
          <MapEmbed />
          <div className="rounded-lg border border-slate-200 p-6">
            <h2 className="text-2xl font-bold text-primary">Hostel Inquiry Notes</h2>
            <ul className="mt-4 grid gap-2 text-muted">
              {site.policies.map((policy) => (
                <li key={policy}>- {policy}</li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}

function Card({ icon, title, text, href }: { icon: string; title: string; text: string; href: string }) {
  return (
    <a href={href} className="focus-ring rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-accent/70 hover:shadow-soft">
      <Icon name={icon} className="h-7 w-7 text-secondary" />
      <h2 className="mt-4 text-xl font-bold text-primary">{title}</h2>
      <p className="mt-2 leading-7 text-muted">{text}</p>
    </a>
  );
}
