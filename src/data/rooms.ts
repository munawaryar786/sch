export type Room = {
  id: string;
  slug: string;
  category: "standard" | "shared" | "comfortable" | "guest";
  title: string;
  subtitle: string;
  description: string;
  image: string;
  gallery: string[];
  capacity: string;
  bedType: string;
  size: string;
  amenities: string[];
  priceLabel: string;
  recommendedFor: string[];
  policies: string[];
};

export const rooms: Room[] = [
  {
    id: "standard-hostel-room",
    slug: "standard-hostel-room",
    category: "standard",
    title: "Standard Hostel Room",
    subtitle: "Practical room option for peaceful hostel living",
    description: "A comfortable hostel room option for students and guests who want a calm environment, essential facilities, and direct room availability support.",
    image: "/images/ambassador-hostel/hostel-room-01.jpg",
    gallery: ["/images/ambassador-hostel/hostel-room-01.jpg", "/images/ambassador-hostel/bathroom-01.jpg", "/images/ambassador-hostel/lounge-tv-area.jpg"],
    capacity: "Capacity to be confirmed",
    bedType: "Hostel room setup",
    size: "Room size to be confirmed",
    amenities: ["Comfortable room", "Clean bathroom access", "RO water support", "Hot water in winters"],
    priceLabel: "Contact for Room Availability",
    recommendedFor: ["Students", "Longer stays", "Guests seeking practical comfort"],
    policies: ["Inquiry only", "Room availability can be confirmed before booking", "Facility availability can be confirmed before booking"]
  },
  {
    id: "shared-room",
    slug: "shared-room",
    category: "shared",
    title: "Shared Room",
    subtitle: "Hostel-style shared living arrangement",
    description: "A shared room option for practical hostel living with room inquiry support, mess convenience, and access to common facilities where available.",
    image: "/images/ambassador-hostel/shared-room-01.jpg",
    gallery: ["/images/ambassador-hostel/shared-room-01.jpg", "/images/ambassador-hostel/dining-area.jpg", "/images/ambassador-hostel/bathroom-02.jpg"],
    capacity: "Shared capacity to be confirmed",
    bedType: "Shared bed setup",
    size: "Room size to be confirmed",
    amenities: ["Shared room setup", "Quality mess", "RO water support", "Lounge / sitting area"],
    priceLabel: "Contact for Room Availability",
    recommendedFor: ["Students", "Budget-conscious guests", "Longer hostel stays"],
    policies: ["Inquiry only", "Shared arrangement should be confirmed", "Mess and facility availability can be confirmed before booking"]
  },
  {
    id: "comfortable-room",
    slug: "comfortable-room",
    category: "comfortable",
    title: "Comfortable Room",
    subtitle: "A calmer room option with essential comfort",
    description: "A comfortable room option suited to guests who prefer a peaceful environment, clean spaces, and a practical hostel experience.",
    image: "/images/ambassador-hostel/hostel-room-03.jpg",
    gallery: ["/images/ambassador-hostel/hostel-room-03.jpg", "/images/ambassador-hostel/lounge-tv-area-02.jpg", "/images/ambassador-hostel/dining-lounge-area.jpg"],
    capacity: "Capacity to be confirmed",
    bedType: "Comfort room setup",
    size: "Room size to be confirmed",
    amenities: ["Comfortable room", "Peaceful environment", "Lounge access", "Hot water in winters"],
    priceLabel: "Contact for Room Availability",
    recommendedFor: ["Students", "Guests", "Peaceful longer stays"],
    policies: ["Inquiry only", "Room preference should be confirmed", "Rates and availability are confirmed by the hostel team"]
  },
  {
    id: "guest-room",
    slug: "guest-room",
    category: "guest",
    title: "Guest Room",
    subtitle: "Simple accommodation for guests and visitors",
    description: "A guest-friendly room option for visitors who need practical accommodation, direct contact support, and essential hostel facilities.",
    image: "/images/ambassador-hostel/guest-room-01.jpg",
    gallery: ["/images/ambassador-hostel/guest-room-01.jpg", "/images/ambassador-hostel/courtyard-entrance.jpg", "/images/ambassador-hostel/ro-water-plant-poster.jpg"],
    capacity: "Capacity to be confirmed",
    bedType: "Guest room setup",
    size: "Room size to be confirmed",
    amenities: ["Guest-friendly room", "RO water support", "Quality mess", "Clean bathroom facilities"],
    priceLabel: "Contact for Room Availability",
    recommendedFor: ["Guests", "Visitors", "Short or extended stays"],
    policies: ["Inquiry only", "Visit before booking can be discussed", "Facility availability can be confirmed before booking"]
  }
];
