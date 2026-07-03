import { AboutPreview } from "@/components/home/AboutPreview";
import { FacilitiesPreview } from "@/components/home/FacilitiesPreview";
import { FAQPreview } from "@/components/home/FAQPreview";
import { FeaturedRooms } from "@/components/home/FeaturedRooms";
import { FinalCTA } from "@/components/home/FinalCTA";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { HeroSection } from "@/components/home/HeroSection";
import { HighlightsStrip } from "@/components/home/HighlightsStrip";
import { LocationPreview } from "@/components/home/LocationPreview";
import { MessDiningSection } from "@/components/home/MessDiningSection";
import { QuickBooking } from "@/components/home/QuickBooking";
import { ROWaterSection } from "@/components/home/ROWaterSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickBooking />
      <HighlightsStrip />
      <AboutPreview />
      <FeaturedRooms />
      <WhyChooseUs />
      <FacilitiesPreview />
      <MessDiningSection />
      <ROWaterSection />
      <GalleryPreview />
      <LocationPreview />
      <FAQPreview />
      <FinalCTA />
    </>
  );
}
