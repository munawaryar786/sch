import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HotelImage } from "@/components/ui/HotelImage";

export function AboutPreview() {
  return (
    <AnimatedSection className="bg-white">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-soft">
          <HotelImage src="/images/ambassador-hostel/lounge-tv-area.jpg" alt="Ambassador Hostel lounge and TV sitting area" />
        </div>
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.14em] text-accent">About Ambassador Hostel</span>
          <h2 className="mt-4 text-3xl font-bold text-primary sm:text-4xl">Practical, Peaceful Hostel Living in Lahore</h2>
          <p className="mt-5 leading-8 text-muted">
            Ambassador Hostel is designed for comfortable, practical, and peaceful living. The hostel focuses on essential facilities, clean spaces, RO mineral water support, hot water in winters, quality mess, and a guest-friendly environment.
          </p>
          <p className="mt-4 leading-8 text-muted">
            The experience is student-friendly and parent-friendly: clear inquiry support, comfortable rooms, shared sitting spaces, and direct call or WhatsApp contact for availability.
          </p>
          <ButtonLink href="/about" className="mt-7">
            Learn More
          </ButtonLink>
        </div>
      </Container>
    </AnimatedSection>
  );
}
