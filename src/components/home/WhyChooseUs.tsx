"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const items = [
  { icon: "BedDouble", title: "Comfortable Rooms", description: "Comfortable room options designed for practical and peaceful hostel living." },
  { icon: "Droplets", title: "RO Mineral Water Plant", description: "RO mineral water support is available for clean drinking water." },
  { icon: "Bath", title: "Hot Water in Winters", description: "Hot water support is available during winter season for guest convenience." },
  { icon: "Utensils", title: "Quality Mess", description: "High-quality mess facility for daily food convenience." },
  { icon: "ShieldCheck", title: "Peaceful Environment", description: "A calm and organized environment suitable for students and guests." },
  { icon: "Tv", title: "Lounge / Sitting Area", description: "Comfortable sitting area with TV and shared space for relaxation." },
  { icon: "Bath", title: "Clean Bathrooms", description: "Bathroom facilities are available for daily comfort and convenience." },
  { icon: "MessageCircle", title: "Direct Booking Support", description: "Guests can contact directly through call or WhatsApp for room availability." }
];

export function WhyChooseUs({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className={cn("bg-white py-16 sm:py-20", className)}>
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why Choose Ambassador Hostel?"
          subtitle="Comfortable, parent-friendly, student-friendly accommodation with practical facilities and direct inquiry support."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.28), ease: "easeOut" }}
              className="group rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-accent/70 hover:shadow-lift"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-md bg-cream text-secondary transition duration-200 group-hover:-translate-y-1 group-hover:bg-accent group-hover:text-primary">
                <Icon name={item.icon} className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-primary">{item.title}</h3>
              <p className="mt-3 leading-7 text-muted">{item.description}</p>
            </motion.article>
          ))}
        </div>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/booking">Book Your Room</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact Hostel
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
