import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/data/site";
import { phoneHref, whatsappUrl } from "@/lib/utils";

export function FinalCTA() {
  return (
    <section className="bg-secondary py-16 text-white">
      <Container className="text-center">
        <Icon name="BedDouble" className="mx-auto h-10 w-10 text-accent" />
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Need a Comfortable Hostel Room?</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-200">
          Send a quick inquiry and Ambassador Hostel team can confirm room availability, move-in details, facility availability, and room preference.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/booking">Book Your Room</ButtonLink>
          <ButtonLink href={whatsappUrl(site.bookingMessage)} variant="light">
            WhatsApp Inquiry
          </ButtonLink>
          <ButtonLink href={phoneHref(site.phone)} variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white hover:text-primary">
            Call Now
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
