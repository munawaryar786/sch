import type { Metadata } from "next";
import { RoomFilters } from "@/components/rooms/RoomFilters";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Rooms & Accommodation | Ambassador Hostel",
  "Explore hostel room and accommodation options at Ambassador Hostel, including standard hostel rooms, shared rooms, comfortable rooms, and guest rooms."
);

export default function RoomsPage() {
  return (
    <>
      <PageHero
        eyebrow="Accommodation"
        title="Available Room Options at Ambassador Hostel"
        subtitle="Browse comfortable hostel room options and send an inquiry for current room availability. Prices are not shown as fake rates; Ambassador Hostel confirms availability directly."
        image="/images/ambassador-hostel/hostel-room-01.jpg"
      />
      <AnimatedSection className="bg-light">
        <Container>
          <SectionHeading title="Choose a Room Preference" subtitle="All options are inquiry-only. Contact Ambassador Hostel for room availability and facility confirmation." />
          <RoomFilters />
        </Container>
      </AnimatedSection>
    </>
  );
}
