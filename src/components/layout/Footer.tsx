import Image from "next/image";
import Link from "next/link";
import { navItems, site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { phoneHref, whatsappUrl } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="bg-primary pb-24 text-white lg:pb-0">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="relative h-14 w-14 overflow-hidden rounded-full border border-white/20 bg-white">
              <Image src={site.logo} alt="Ambassador Hostel logo" fill className="object-cover" sizes="56px" />
            </span>
            <div>
              <h2 className="text-2xl font-bold">{site.name}</h2>
              <p className="text-sm text-slate-300">{site.tagline}</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm leading-7 text-slate-300">
            Comfortable hostel living with practical rooms, RO mineral water support, hot water in winters, quality mess, and a peaceful environment.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/booking">Book Your Room</ButtonLink>
            <ButtonLink href={whatsappUrl(site.bookingMessage)} variant="light">
              WhatsApp Inquiry
            </ButtonLink>
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-accent">Quick Links</h3>
          <div className="mt-4 grid gap-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-slate-300 transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-accent">Contact</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <a className="flex items-center gap-2 hover:text-white" href={phoneHref(site.phone)}>
              <Icon name="Phone" className="h-4 w-4" />
              {site.phone}
            </a>
            <a className="flex items-center gap-2 hover:text-white" href={whatsappUrl(site.bookingMessage)}>
              <Icon name="MessageCircle" className="h-4 w-4" />
              {site.whatsapp}
            </a>
            <a className="flex items-start gap-2 hover:text-white" href={site.mapUrl}>
              <Icon name="MapPin" className="mt-0.5 h-4 w-4" />
              {site.address}
            </a>
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-accent">Hostel Notes</h3>
          <ul className="mt-4 grid gap-3 text-sm text-slate-300">
            {site.policies.slice(0, 4).map((policy) => (
              <li key={policy}>{policy}</li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10 py-5">
        <Container className="flex flex-col gap-2 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>Copyright {new Date().getFullYear()} Ambassador Hostel. All rights reserved.</span>
          <span>Frontend demo inquiry website. No backend, database, authentication, or payment system.</span>
        </Container>
      </div>
    </footer>
  );
}
