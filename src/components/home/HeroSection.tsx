"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HotelImage } from "@/components/ui/HotelImage";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/data/site";
import { phoneHref, whatsappUrl } from "@/lib/utils";

const quickInfo = [
  ["BedDouble", "Comfortable Rooms"],
  ["Droplets", "RO Mineral Water Plant"],
  ["Bath", "Hot Water in Winters"],
  ["Utensils", "Quality Mess"],
  ["ShieldCheck", "Peaceful Environment"]
];

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-[760px] overflow-hidden bg-primary text-white">
      <div className="absolute inset-0">
        <HotelImage src={site.heroImage} alt="Ambassador Hostel exterior building" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-secondary/35" />
      </div>
      <Container className="relative flex min-h-[760px] items-center pb-28 pt-20">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <span className="inline-flex items-center gap-3 rounded-full border border-accent/40 bg-white/10 px-4 py-2 text-sm font-semibold text-accent backdrop-blur">
            <span className="relative h-8 w-8 overflow-hidden rounded-full bg-white">
              <Image src={site.logo} alt="Ambassador Hostel logo" fill className="object-cover" sizes="32px" />
            </span>
            Ambassador Hostel - Excellence in Hospitality
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-normal sm:text-5xl lg:text-6xl">
            Comfortable Hostel Living at Ambassador Hostel
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">
            Ambassador Hostel offers comfortable rooms, a peaceful environment, essential facilities, RO mineral water support, hot water in winters, quality mess, and easy booking inquiry for students and guests.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/booking">Book Your Room</ButtonLink>
            <ButtonLink href={phoneHref(site.phone)} variant="light">
              Call Now
            </ButtonLink>
            <ButtonLink href={whatsappUrl(site.bookingMessage)} variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white hover:text-primary">
              WhatsApp Inquiry
            </ButtonLink>
            <ButtonLink href="/location" variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white hover:text-primary">
              View Location
            </ButtonLink>
          </div>
          <div className="mt-10 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {quickInfo.map(([icon, label]) => (
              <div key={label} className="rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur transition hover:-translate-y-1 hover:border-accent/70">
                <Icon name={icon} className="h-5 w-5 text-accent" />
                <p className="mt-3 text-sm font-semibold">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
