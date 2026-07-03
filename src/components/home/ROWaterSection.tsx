import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HotelImage } from "@/components/ui/HotelImage";

export function ROWaterSection() {
  return (
    <AnimatedSection className="bg-white">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-lg shadow-soft sm:aspect-[4/3]">
          <HotelImage src="/images/ambassador-hostel/ro-water-plant-poster.jpg" alt="RO mineral water plant support at Ambassador Hostel" />
        </div>
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.14em] text-accent">RO Mineral Water</span>
          <h2 className="mt-4 text-3xl font-bold text-primary sm:text-4xl">Clean Drinking Water Support</h2>
          <p className="mt-5 leading-8 text-muted">
            RO mineral water support is one of the key facilities at Ambassador Hostel, helping students and guests with clean drinking water convenience.
          </p>
          <p className="mt-4 leading-8 text-muted">
            Facility availability can be confirmed before booking along with room preference, mess details, and move-in timing.
          </p>
          <ButtonLink href="/facilities" variant="outline" className="mt-7">
            View Facilities
          </ButtonLink>
        </div>
      </Container>
    </AnimatedSection>
  );
}
