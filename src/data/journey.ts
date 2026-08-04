export interface JourneyStop {
  id: string;
  city: string;
  country: string;
  storeName: string;
  address: string;
  hours: { weekday: string; weekend: string };
  review: { text: string; rating: number };
  image: string;
}

export const JOURNEY_STOPS: JourneyStop[] = [
  {
    id: "london",
    city: "London",
    country: "United Kingdom",
    storeName: "BRIM Shoreditch",
    address: "142 Curtain Road, London EC2A 3AT",
    hours: { weekday: "11:00 – 23:00", weekend: "11:00 – 00:00" },
    review: { text: "Best smash burger in London.", rating: 5 },
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1400",
  },
  {
    id: "berlin",
    city: "Berlin",
    country: "Germany",
    storeName: "BRIM Kreuzberg",
    address: "Oranienstraße 34, 10999 Berlin",
    hours: { weekday: "12:00 – 23:00", weekend: "12:00 – 01:00" },
    review: { text: "Flame-charred perfection.", rating: 5 },
    image: "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?q=80&w=1400",
  },
  {
    id: "new-york",
    city: "New York",
    country: "United States",
    storeName: "BRIM Williamsburg",
    address: "184 Bedford Ave, Brooklyn, NY 11249",
    hours: { weekday: "11:00 – 23:00", weekend: "11:00 – 01:00" },
    review: { text: "Juicier than anything on this block.", rating: 5 },
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=1400",
  },
  {
    id: "dubai",
    city: "Dubai",
    country: "United Arab Emirates",
    storeName: "BRIM JBR",
    address: "The Walk, Jumeirah Beach Residence, Dubai",
    hours: { weekday: "12:00 – 00:00", weekend: "12:00 – 01:00" },
    review: { text: "Halal done properly, finally.", rating: 5 },
    image: "https://images.unsplash.com/photo-1615297928064-24977384d0da?q=80&w=1400",
  },
  {
    id: "sydney",
    city: "Sydney",
    country: "Australia",
    storeName: "BRIM Surry Hills",
    address: "412 Crown Street, Surry Hills NSW 2010",
    hours: { weekday: "11:30 – 22:00", weekend: "11:30 – 23:00" },
    review: { text: "Worth the queue, every time.", rating: 5 },
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1400",
  },
  {
    id: "tokyo",
    city: "Tokyo",
    country: "Japan",
    storeName: "BRIM Shibuya",
    address: "2-24-12 Shibuya, Shibuya City, Tokyo",
    hours: { weekday: "11:00 – 22:30", weekend: "11:00 – 23:30" },
    review: { text: "The smash technique is unmatched.", rating: 5 },
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=1400",
  },
];
