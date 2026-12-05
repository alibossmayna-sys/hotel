export const photos = {
  hero: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&crop=entropy&w=2400&h=1500&q=85",
  story: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=82",
  deluxe: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1500&q=82",
  executive: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1500&q=82",
  ocean: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1500&q=82",
  family: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=82",
  villa: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1500&q=82",
  royal: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1500&q=82",
  pool: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=1200&q=80",
  spa: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
  dining: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1500&q=82",
  rooftop: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
  beach: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  fitness: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
  coast: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1400&q=80",
  city: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=80",
  sunset: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1400&q=82",
  night: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1400&q=82",
  gallery1: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1100&q=80",
  gallery2: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1100&q=80",
  gallery3: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1100&q=80",
  gallery4: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=80",
  gallery5: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=80",
  gallery6: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1100&q=80"
};

export const rooms = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    category: "deluxe",
    eyebrow: "A quieter kind of luxury",
    description: "A considered city sanctuary, natural finishes and a private balcony make room for slower mornings.",
    image: photos.deluxe,
    photos: [photos.deluxe, photos.gallery5, photos.story],
    price: 420,
    size: "42 m²",
    bed: "King bed",
    view: "Garden courtyard",
    capacity: 2,
    amenities: ["Rain shower", "City garden view", "Breakfast"]
  },
  {
    id: "executive",
    name: "Executive Suite",
    category: "luxury",
    eyebrow: "Space to work and unwind",
    description: "A refined suite with a separate lounge, dedicated work area and a calm outlook across the gardens.",
    image: photos.executive,
    photos: [photos.executive, photos.story, photos.gallery5],
    price: 560,
    size: "58 m²",
    bed: "King bed",
    view: "Garden and city view",
    capacity: 3,
    amenities: ["Separate lounge", "Work desk", "Club breakfast"]
  },
  {
    id: "ocean",
    name: "Ocean View Suite",
    category: "luxury",
    eyebrow: "The horizon, all yours",
    description: "Expansive windows, a generous living room and uninterrupted Mediterranean views.",
    image: photos.gallery3,
    photos: [photos.gallery3, photos.ocean, photos.coast],
    price: 680,
    size: "68 m²",
    bed: "King bed",
    view: "Ocean view",
    capacity: 3,
    amenities: ["Living room", "Soaking tub", "Airport transfer"]
  },
  {
    id: "family",
    name: "Family Suite",
    category: "family",
    eyebrow: "Time together, thoughtfully arranged",
    description: "Two restful sleeping areas, flexible living space and thoughtful details for shared family stays.",
    image: photos.family,
    photos: [photos.family, photos.deluxe, photos.gallery5],
    price: 920,
    size: "96 m²",
    bed: "King bed",
    view: "Garden and pool view",
    capacity: 5,
    amenities: ["Two bedrooms", "Family lounge", "Kids welcome kit"]
  },
  {
    id: "presidential",
    name: "Presidential Suite",
    category: "premium",
    eyebrow: "An extraordinary stay",
    description: "SOLÉRA's signature residence with a private terrace, dining room and panoramic coastal outlook.",
    image: photos.royal,
    photos: [photos.royal, photos.ocean, photos.gallery3],
    price: 1850,
    size: "180 m²",
    bed: "Two bedrooms",
    view: "Sea and skyline",
    capacity: 6,
    amenities: ["Private terrace", "Dining room", "Butler service"]
  },
  {
    id: "villa",
    name: "Private Pool Villa",
    category: "premium",
    eyebrow: "A world of your own",
    description: "A secluded hideaway with its own pool, sun-warmed terrace and the freedom to set your own pace.",
    image: photos.villa,
    photos: [photos.villa, photos.pool, photos.gallery5],
    price: 1120,
    size: "125 m²",
    bed: "King bed + daybed",
    view: "Private garden",
    capacity: 4,
    amenities: ["Private pool", "Garden terrace", "Villa host"]
  }
];

export const hotelFacilities = [
  { id: "reception", scene: "reception", name: "Reception", location: "Main lobby · Ground floor", hours: "24 hours", atmosphere: "calm", family: true, suggestedTime: "Any time", activities: ["Arrival assistance", "Wayfinding"], image: photos.story, destination: "hotel-3d" },
  { id: "restaurant", scene: "dining", name: "Maré Restaurant", location: "East wing · Ground floor", hours: "07:00–23:30", atmosphere: "lively in the evening", family: true, suggestedTime: "Breakfast or evening", activities: ["Breakfast", "Mediterranean dining"], image: photos.dining, destination: "hotel-3d" },
  { id: "pool", scene: "pool", name: "Infinity Pool", location: "Garden terrace · Level 1", hours: "07:00–20:00", atmosphere: "relaxed and sunny", family: true, suggestedTime: "Afternoon", activities: ["Swimming", "Poolside relaxation"], image: photos.pool, destination: "hotel-3d" },
  { id: "spa", scene: "spa", name: "SOLÉRA Spa", location: "West wing · Lower level", hours: "09:00–21:00", atmosphere: "quiet", family: false, suggestedTime: "Morning or afternoon", activities: ["Wellness treatments"], image: photos.spa, destination: "hotel-3d" },
  { id: "lounges", scene: "lounges", name: "Rooftop Lounge", location: "West tower · Roof", hours: "15:00–late", atmosphere: "lively at sunset", family: false, suggestedTime: "Sunset", activities: ["Aperitivo", "Evening views"], image: photos.rooftop, destination: "hotel-3d" },
  { id: "corridor", scene: "corridor", name: "Guest Corridor", location: "Guest floors · Levels 2–5", hours: "Always accessible", atmosphere: "quiet", family: true, suggestedTime: "Any time", activities: ["Access to guest rooms"], image: photos.gallery5, destination: "hotel-3d" },
  { id: "fitness", scene: "fitness", name: "Movement Studio", location: "East wing · Level 1", hours: "06:00–22:00", atmosphere: "active", family: false, suggestedTime: "Morning or afternoon", activities: ["Fitness"], image: photos.fitness, destination: "hotel-3d" },
  { id: "beach", scene: "beach", name: "Beach Access", location: "Coastal path · Garden level", hours: "Daylight hours", atmosphere: "relaxed", family: true, suggestedTime: "Afternoon", activities: ["Coastal walk", "Swimming"], image: photos.beach, destination: "hotel-3d" }
];

export const moments = [
  {
    id: "morning",
    name: "Morning",
    time: "07:00 — 11:00",
    title: "Let the day arrive slowly.",
    text: "Sunlight on the water. Fresh coffee on your terrace. The city still stretching awake.",
    activity: "A swim before breakfast",
    image: photos.hero,
    tone: "morning"
  },
  {
    id: "afternoon",
    name: "Afternoon",
    time: "12:00 — 16:00",
    title: "Find your own blue.",
    text: "Drift between the infinity edge and the open sea, with nowhere else you need to be.",
    activity: "Poolside, unhurried",
    image: photos.hero,
    tone: "afternoon"
  },
  {
    id: "sunset",
    name: "Sunset",
    time: "17:00 — 20:00",
    title: "Stay for the golden hour.",
    text: "The coastline turns amber, the glasses catch the light, and evening begins without a hurry.",
    activity: "Aperitivo on the roof",
    image: photos.hero,
    tone: "sunset"
  },
  {
    id: "night",
    name: "Night",
    time: "21:00 — late",
    title: "The city, softly lit.",
    text: "A late dinner, a salt-air walk, then the gentle hush of your own private retreat.",
    activity: "Dinner under the stars",
    image: photos.hero,
    tone: "night"
  }
];

export const gallery = [
  { image: photos.gallery1, alt: "The hotel framed by palms at dusk", label: "The arrival" },
  { image: photos.gallery2, alt: "Coastal village lights across the bay", label: "A place between" },
  { image: photos.gallery3, alt: "An infinity pool meeting the sea", label: "Blue on blue" },
  { image: photos.gallery4, alt: "A warmly lit dining room set for dinner", label: "At the table" },
  { image: photos.gallery5, alt: "Sculptural architecture in a sunlit suite", label: "Quiet details" },
  { image: photos.gallery6, alt: "Mediterranean coastline in the afternoon", label: "The coastline" }
];

export const faqs = [
  ["What time are check-in and check-out?", "Check-in begins at 3:00 pm and check-out is by 12:00 pm. Early arrival and late departure can be arranged, subject to availability."],
  ["Is the hotel directly on the beach?", "SOLÉRA sits above a quiet stretch of coastline. A private path leads to our beach access in just a few minutes."],
  ["Can you arrange airport transfers?", "Of course. Our concierge can arrange private transfers from the airport or city station. Please contact us before arrival."],
  ["Are children welcome?", "Absolutely. We welcome guests of all ages, with thoughtful little details and connecting room options for families."],
  ["Is the booking form connected to a reservation system?", "This website is a demonstration. The booking form lets you explore dates and guest preferences but does not create a real reservation."]
];

export const testimonials = [
  { quote: "A rare place that feels both beautifully considered and completely at ease. We came for two nights and wished for ten.", name: "A. Laurent", detail: "Demonstration guest · Paris" },
  { quote: "The sea at breakfast, the city by dinner. SOLÉRA made the in-between moments feel like the whole point.", name: "M. Chen", detail: "Demonstration guest · Singapore" },
  { quote: "Warm, unhurried hospitality and a view I still think about. It felt less like checking in and more like arriving.", name: "S. Williams", detail: "Demonstration guest · London" }
];
