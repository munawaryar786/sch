import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HotelImage } from "@/components/ui/HotelImage";

export function MessDiningSection() {
  return (
    <AnimatedSection className="bg-light">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.14em] text-accent">Mess / Dining</span>
          <h2 className="mt-4 text-3xl font-bold text-primary sm:text-4xl">Quality Mess for Daily Convenience</h2>
          <p className="mt-5 leading-8 text-muted">
            Ambassador Hostel provides mess support for daily food convenience. The dining and sitting areas are designed for practical hostel living and shared use.
          </p>
          <p className="mt-4 leading-8 text-muted">
            Mess details, timing, and facility availability can be confirmed before booking so students and guests know what to expect.
          </p>
          <ButtonLink href="/booking" className="mt-7">
            Ask About Mess
          </ButtonLink>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-soft">
          <HotelImage src="/images/ambassador-hostel/dining-area.jpg" alt="Dining area at Ambassador Hostel" />
        </div>
      </Container>
    </AnimatedSection>
  );
}
