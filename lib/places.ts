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
// 3 rows x 6 tiles: every entry is shown in exactly one row, and no asset is used elsewhere on the site.
export const places: Place[] = [
  {
    label: "Bedroom",
    image: "/clips/07-folding-towel-pov.jpg",
    clip: "/clips/07-folding-towel-pov.mp4",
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
  { label: "Tea garden", image: "/media/ai-data-collection-india-collage-4.jpg" },
  { label: "Artisan's home", image: "/media/ai-data-collection-india-collage-2.jpg" },
  { label: "School classroom", image: "/media/ai-data-collection-india-collage-3.jpg" },
  { label: "Yarn shop", image: "/media/collection-partners-collage-3.jpg" },
  { label: "Hill village", image: "/media/collection-partners-collage-4.jpg" },
  { label: "College canteen", image: "/media/collection-partners-collage-2.jpg" },
];
