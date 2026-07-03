import { rooms } from "@/data/rooms";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RoomCard } from "@/components/rooms/RoomCard";

export function FeaturedRooms() {
  return (
    <AnimatedSection className="bg-light">
      <Container>
        <SectionHeading
          eyebrow="Accommodation"
          title="Comfortable Hostel Room Options"
          subtitle="Choose from practical hostel accommodation options. No fake prices are shown; room availability is confirmed directly by Ambassador Hostel."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </Container>
    </AnimatedSection>
  );
}
