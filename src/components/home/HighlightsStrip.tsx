import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";

const items = [
  ["BedDouble", "Comfortable Rooms", "Practical room options for peaceful hostel living."],
  ["Droplets", "RO Mineral Water Plant", "Clean drinking water support for daily convenience."],
  ["Bath", "Hot Water in Winters", "Seasonal hot water support for guest comfort."],
  ["Utensils", "Quality Mess", "Daily food convenience with mess facility support."]
];

export function HighlightsStrip() {
  return (
    <AnimatedSection className="bg-light pt-32">
      <Container>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {items.map(([icon, title, description]) => (
            <article key={title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-accent/60 hover:shadow-soft">
              <Icon name={icon} className="h-7 w-7 text-secondary" />
              <h3 className="mt-4 font-bold text-primary">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
            </article>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  );
}
