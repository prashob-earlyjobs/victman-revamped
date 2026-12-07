export type PlaceAnnotation = {
  label: string;
  left: number;
  top: number;
  width: number;
  height: number;
};

export type Place = {
  label: string;
  image?: string;
  clip?: string;
  /** Optional accent box; omit for photo-only tiles (no face / no clear target). */
  annotation?: PlaceAnnotation;
};

// Locations and capture environments shown in the home “Where we collect” marquee.
export const places: Place[] = [
  {
    label: "Bedroom",
    image: "/clips/07-folding-towel-pov.jpg",
    clip: "/clips/07-folding-towel-pov.mp4",
    annotation: { label: "Towel", left: 30, top: 25, width: 40, height: 45 },
  },
  { label: "Home kitchen", image: "/hero/01.jpg" },
  { label: "Electronics repair shop", image: "/hero/02.jpg" },
  { label: "Living room", image: "/hero/04.jpg" },
  { label: "Tailoring workshop", image: "/hero/05.jpg" },
  { label: "Robotics lab", image: "/hero/06.jpg" },
  { label: "Vegetable market", image: "/hero/08.jpg" },
  { label: "Factory line", image: "/hero/09.jpg" },
  { label: "Village porch", image: "/hero/10.jpg" },
  { label: "Apartment kitchen", image: "/hero/11.jpg" },
  { label: "Office desk", image: "/hero/13.jpg" },
  { label: "Kirana store", image: "/hero/14.jpg" },
];
