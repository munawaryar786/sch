import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HotelImage } from "@/components/ui/HotelImage";
import { Icon } from "@/components/ui/Icon";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { site } from "@/data/site";

const nearby = ["Nearby places will be added after the final address is confirmed", "Easy ride-hailing details can be updated later", "Students can call or WhatsApp before visiting", "Room availability should be confirmed before arrival"];

export function LocationPreview() {
  return (
    <AnimatedSection className="bg-white">
      <Container className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.14em] text-accent">Location</span>
          <h2 className="mt-4 text-3xl font-bold text-primary sm:text-4xl">Ambassador Hostel Location</h2>
          <p className="mt-5 leading-8 text-muted">{site.address}. The final address and nearby places can be updated when provided.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {nearby.map((place) => (
              <div key={place} className="flex items-center gap-3 rounded-md border border-slate-200 p-3">
                <Icon name="MapPin" className="h-4 w-4 text-secondary" />
                <span className="text-sm font-semibold text-secondary">{place}</span>
              </div>
            ))}
          </div>
          <ButtonLink href="/location" className="mt-7">
            View Location
          </ButtonLink>
        </div>
        <div className="grid gap-4">
          <MapEmbed title="Ambassador Hostel Lahore map placeholder" />
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg shadow-soft">
            <HotelImage src="/images/ambassador-hostel/courtyard-entrance.jpg" alt="Ambassador Hostel courtyard entrance" />
          </div>
        </div>
      </Container>
    </AnimatedSection>
  );
}
