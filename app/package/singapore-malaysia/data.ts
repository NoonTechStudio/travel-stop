// Content for the Singapore–Malaysia package, cleaned up from the current site.
// In production this would come from the CMS / WooCommerce product.

export const WHATSAPP_NUMBER = "918000403090"; // MeridianGrid for now. TODO: replace with Travel Stop's WhatsApp number
export const PHONE_NUMBER = "+91 80004 03090"; // MeridianGrid for now. TODO: replace with Travel Stop's phone number

export const pkg = {
  title: "Singapore & Malaysia",
  tagline:
    "City lights, island fun and Kuala Lumpur's skyline — flights, visas and hotels sorted in one easy package.",
  image: "/images/singapore-malaysia.jpg",
  nights: 5,
  days: 6,
  price: 54999,
  mrp: 70000,
  bookBy: "15 Dec",
  minTravellers: 2,
  from: "Mumbai",
  highlights: [
    { icon: "plane", label: "Return flights", sub: "Mumbai ⇄ SIN / KUL" },
    { icon: "passport", label: "Visas included", sub: "Singapore + Malaysia" },
    { icon: "hotel", label: "5 nights hotel", sub: "2N Singapore · 3N KL" },
    { icon: "bus", label: "All transfers", sub: "Airport, coach & tours" },
  ],
};

export type IncludeGroup = {
  title: string;
  flag?: string;
  items: { text: string; note?: string }[];
};

export const inclusions: IncludeGroup[] = [
  {
    title: "Flights & visas",
    flag: "✈️",
    items: [
      { text: "Mumbai → Singapore flight" },
      { text: "Kuala Lumpur → Mumbai flight" },
      { text: "Singapore visa & Malaysia visa" },
    ],
  },
  {
    title: "Singapore",
    flag: "🇸🇬",
    items: [
      { text: "2 nights at Hotel Sandpiper / Value Hotel or similar" },
      { text: "Airport transfer" },
      {
        text: "Half-day Singapore city tour (SIC)",
        note: "Merlion, Marina Bay, Esplanade, Helix Bridge, Chinatown, Civic District, Raffles Hotel, Suntec City & more",
      },
      { text: "Hotel → bus stop transfer" },
      { text: "Singapore → Kuala Lumpur by coach" },
    ],
  },
  {
    title: "Malaysia",
    flag: "🇲🇾",
    items: [
      { text: "3 nights at My Hotel Bukit Bintang / Arena Star or similar" },
      { text: "Daily breakfast" },
      { text: "Bus stop → hotel transfer" },
      { text: "Half-day Kuala Lumpur city tour" },
      { text: "Airport transfer" },
    ],
  },
];

export const exclusions = ["Dinner", "Tourism tax (approx. ₹300)", "Anything not listed under inclusions"];

export const itinerary = [
  {
    day: 1,
    title: "Arrive in Singapore",
    place: "Singapore",
    text: "Fly from Mumbai to Singapore. On arrival at Changi Airport, clear immigration and transfer to your hotel. Evening free. Overnight in Singapore.",
    tags: ["Flight", "Airport transfer"],
  },
  {
    day: 2,
    title: "Singapore panoramic city tour",
    place: "Singapore",
    text: "Half-day city tour covering the Merlion, Suntec City, Fountain of Wealth, Orchard Road, Little India and Chinatown. Rest of the day at leisure — add Sentosa or Gardens by the Bay. Overnight in Singapore.",
    tags: ["City tour"],
  },
  {
    day: 3,
    title: "Singapore to Kuala Lumpur by coach",
    place: "Singapore → Kuala Lumpur",
    text: "Check out and board a comfortable coach to Kuala Lumpur. Transfer to your hotel in Bukit Bintang. Overnight in Kuala Lumpur.",
    tags: ["Coach", "Transfer"],
  },
  {
    day: 4,
    title: "Kuala Lumpur city tour",
    place: "Kuala Lumpur",
    text: "Photo stop at the Petronas Twin Towers, drive past KL Tower and the Lake Gardens, visit the National Monument and National Mosque, and see the historic KL Railway Station (1886). Overnight in Kuala Lumpur.",
    tags: ["City tour", "Breakfast"],
  },
  {
    day: 5,
    title: "Leisure day",
    place: "Kuala Lumpur",
    text: "A free day for shopping in Bukit Bintang — or add Genting Highlands with cable car and Batu Caves.",
    tags: ["Free day", "Breakfast"],
  },
  {
    day: 6,
    title: "Fly home to Mumbai",
    place: "Kuala Lumpur → Mumbai",
    text: "After breakfast, check out and transfer to the airport for your flight back to Mumbai.",
    tags: ["Breakfast", "Flight"],
  },
];

export const departures: { month: string; dates: string[] }[] = [
  { month: "January", dates: ["21 Jan – 26 Jan", "29 Jan – 03 Feb"] },
  {
    month: "February",
    dates: [
      "01 Feb – 06 Feb",
      "02 Feb – 07 Feb",
      "03 Feb – 08 Feb",
      "04 Feb – 09 Feb",
      "05 Feb – 10 Feb",
      "06 Feb – 11 Feb",
      "07 Feb – 12 Feb",
      "08 Feb – 13 Feb",
      "10 Feb – 15 Feb",
      "11 Feb – 16 Feb",
      "17 Feb – 22 Feb",
      "18 Feb – 23 Feb",
      "19 Feb – 24 Feb",
      "20 Feb – 25 Feb",
      "21 Feb – 26 Feb",
      "25 Feb – 02 Mar",
      "26 Feb – 03 Mar",
    ],
  },
];

export type AddOn = { id: string; name: string; price: number; emoji: string; country: "Singapore" | "Malaysia" };

export const addOns: AddOn[] = [
  { id: "sentosa", name: "Sentosa Island", price: 5500, emoji: "🏝️", country: "Singapore" },
  { id: "gardens", name: "Gardens by the Bay", price: 3500, emoji: "🌿", country: "Singapore" },
  { id: "skypark", name: "Marina Bay Sands SkyPark", price: 3000, emoji: "🏙️", country: "Singapore" },
  { id: "uss", name: "Universal Studios", price: 7500, emoji: "🎢", country: "Singapore" },
  { id: "safari", name: "Night Safari", price: 4500, emoji: "🐆", country: "Singapore" },
  { id: "genting", name: "Genting Highlands (one-way cable car) + Batu Caves", price: 3500, emoji: "🚡", country: "Malaysia" },
  { id: "twin", name: "Petronas Twin Towers ticket + transfer", price: 4000, emoji: "🏢", country: "Malaysia" },
  { id: "kltower", name: "KL Tower + transfer", price: 2500, emoji: "🗼", country: "Malaysia" },
];

export type HotelOption = { id: string; name: string; price: number };

export const hotelUpgrades: { city: "Singapore" | "Kuala Lumpur"; included: string; options: HotelOption[] }[] = [
  {
    city: "Singapore",
    included: "Hotel Sandpiper / Value Hotel",
    options: [
      { id: "ibis-novena", name: "Ibis Singapore Novena", price: 5000 },
      { id: "boss", name: "Hotel Boss Singapore", price: 5500 },
      { id: "v-lavender", name: "V Hotel Lavender", price: 5000 },
    ],
  },
  {
    city: "Kuala Lumpur",
    included: "My Hotel Bukit Bintang / Arena Star",
    options: [
      { id: "ibis-fraser", name: "Ibis Styles Kuala Lumpur Fraser", price: 2000 },
      { id: "furama", name: "Furama Hotel Bukit Bintang", price: 3000 },
    ],
  },
];

export const related = [
  { name: "Maldives Deluxe", place: "Maldives", price: 49999, mrp: 59999, image: "/images/maldives.jpg" },
  { name: "Malaysia", place: "Kuala Lumpur", price: 29999, mrp: 39999, image: "/images/malaysia.jpg" },
  { name: "Phu Quoc & Da Nang", place: "Vietnam", price: 79999, mrp: 100000, image: "/images/vietnam.jpg" },
  { name: "Bali", place: "Indonesia", price: 70000, image: "/images/bali.jpg" },
];

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
