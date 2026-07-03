import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Gallery | Ambassador Hostel",
  "View Ambassador Hostel logo, exterior, rooms, lounge, bathroom, dining, and facility images."
);

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Ambassador Hostel Gallery"
        subtitle="Browse Ambassador Hostel branding, exterior, accommodation, lounge, dining, bathroom, and facility visuals."
        image="/images/ambassador-hostel/exterior-building.jpg"
      />
      <AnimatedSection className="bg-light">
        <Container>
          <SectionHeading title="View Hostel Images" subtitle="Filter by category and open images in a keyboard-accessible lightbox." />
          <GalleryGrid />
        </Container>
      </AnimatedSection>
    </>
  );
}
