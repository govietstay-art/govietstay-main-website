// The 15 Central Vietnam tours shown on the English homepage, with full details (itinerary, inclusions, child policy, tips).
// Moved unchanged from app/HomeClient.tsx so the B homepage and the old component read one list.
export type Tour = {
  title: string;
  image: string;
  gallery?: string[];
  duration: string;
  category: string;
  price: {
    adult: number | null;
    child: number | null;
    note: string;
  };
  description: string;
  overview: string;
  highlights: string[];
  itinerary: string[];
  included: string[];
  notIncluded: string[];
  childPolicy: string[];
  bestFor: string[];
  localTips: string[];
};

export const tours: Tour[] = [
  {
    title: "Ba Na Hills Tour & Golden Bridge From Da Nang",
    image: "/tour/bana.jpg",
    duration: "08:00 – 17:00 / 11:30 – 19:00",
    category: "Mountain • Iconic Landmark • Family Favorite",
    price: {
      adult: 1550000,
      child: 1450000,
      note: "Morning tour: Adult 1,770,000 VND, Child 1,450,000 VND. Afternoon tour: Adult 1,700,000 VND, Child 1,350,000 VND. Includes tour fee, cable car ticket and Ba Na buffet meal according to selected option.",
    },
    description:
      "Ride the world-famous cable car, walk the Golden Bridge, explore French Village and enjoy a complete Ba Na Hills day trip.",
    overview:
      "One of Central Vietnam’s most iconic experiences. This tour is designed for first-time visitors, families and couples who want a smooth day at Ba Na Hills with clear timing, hotel transfer, Golden Bridge photo time, French Village, Fantasy Park and buffet meal support.",
    highlights: [
      "Golden Bridge photo experience",
      "Ba Na Hills cable car",
      "French Village walking route",
      "Le Jardin D’Amour Garden and Linh Ung Pagoda",
      "Fantasy Park free time",
      "Buffet lunch or dinner depending on selected option",
    ],
    itinerary: [
      "08:00 – 09:00 / 11:30 – 12:30: Hotel pickup and transfer to Sun World Ba Na Hills.",
      "09:00 – 09:30 / 12:30 – 13:00: Take the cable car and enjoy panoramic mountain views.",
      "09:30 – 11:30 / 13:00 – 16:30: Check in at Golden Bridge, Le Jardin D’Amour Garden and Linh Ung Pagoda.",
      "11:30 – 13:00: Morning option enjoys buffet lunch at Ba Na Hills restaurant.",
      "13:00 – 15:30: Explore French Village and enjoy free time at Fantasy Park.",
      "15:30 – 16:00 / 17:30 – 18:00: Take the cable car down the mountain.",
      "16:00 – 17:00 / 18:00 – 19:00: Transfer back and drop off at your hotel.",
    ],
    included: [
      "Door-to-door hotel transfer",
      "Professional English-speaking guide",
      "Round-trip Ba Na cable car",
      "Golden Bridge ticket",
      "Meal according to selected itinerary",
      "Bottled water",
    ],
    notIncluded: [
      "Wax Museum and Wine Cellar entrance tickets",
      "Prize-winning games",
      "Alpine Coaster and climbing fees",
      "Personal expenses",
    ],
    childPolicy: [
      "Under 1m: free of charge",
      "1m – 1.3m: child rate applies",
      "Above 1.3m: adult rate applies depending on Sun World seasonal policy",
    ],
    bestFor: ["Families", "Couples", "First-time visitors", "Photo lovers"],
    localTips: [
      "Go in the morning for better Golden Bridge photos and lighter crowds.",
      "Bring a light jacket because Ba Na Hills can be cool and misty.",
      "Buffet option is convenient for families and groups.",
    ],
  },
  {
    title: "Hoi An Tours: Ancient Town By Night & Lantern Release",
    image: "/tour/hoian.jpg",
    duration: "15:15 – 19:30",
    category: "Heritage • Lantern Night • Joined Tour",
    price: {
      adult: 1250000,
      child: 950000,
      note: "Joined tour price. Private tour price available on request based on pickup location and group size.",
    },
    description:
      "Walk through Hoi An Ancient Town at dusk, ride a wooden boat on the Hoai River and release a flower lantern for good luck.",
    overview:
      "A romantic and cultural evening in Hoi An designed for travelers who want the best lantern atmosphere without rushing. The experience combines ancient streets, riverside scenery, a traditional wooden boat ride, flower lantern release and local dinner specialties.",
    highlights: [
      "Hoi An Ancient Town walking tour",
      "Lantern streets at dusk",
      "Traditional wooden boat on the Hoai River",
      "Flower lantern release experience",
      "Local dinner specialties",
    ],
    itinerary: [
      "14:00 – 15:00: Pickup and transfer to the center of Hoi An Ancient Town.",
      "15:00 – 17:30: Walking tour through UNESCO World Heritage streets at dusk.",
      "17:30 – 18:00: Take a traditional wooden boat ride on the poetic Hoai River.",
      "18:00 – 18:30: Release flower lanterns by hand for good luck.",
      "18:30 – 19:30: Enjoy local dinner specialties and end the tour.",
    ],
    included: [
      "Door-to-door transfer",
      "Entrance tickets to heritage sites",
      "English-speaking guide",
      "Traditional boat ride on the Hoai River",
      "Flower lantern release experience",
      "Dinner at a local restaurant",
    ],
    notIncluded: ["Personal expenses", "Additional drinks"],
    childPolicy: [
      "Child price applies according to joined tour policy.",
      "Please share child age before booking for confirmation.",
    ],
    bestFor: ["Couples", "Families", "Culture lovers", "Photographers"],
    localTips: [
      "Best photo time is from late afternoon to after sunset.",
      "Hoi An is best enjoyed slowly, not rushed.",
      "Good option for guests who want a gentle evening after a day in Da Nang.",
    ],
  },
  {
    title: "Da Nang - Hoi An - Hoi An Memories Landmark Show",
    image: "/tour/hoianmemories.jpg",
    duration: "13:00 – 22:00",
    category: "Marble Mountains • Hoi An Ancient Town • Boat Ride & Lanterns • Memories Show",
    price: {
      adult: 2400000,
      child: 1900000,
      note: "Joined tour price. Includes round-trip transfer, English/Vietnamese-speaking guide, all entrance fees, dinner menu or buffet and Hoi An Memories Show ticket.",
    },
    description:
      "A complete Da Nang to Hoi An evening journey combining Marble Mountains, Hoi An Ancient Town, Hoai River boat ride, lantern release, dinner and the world-class Hoi An Memories outdoor show.",
    overview:
      "This joined tour is designed for travelers who want to experience the best of Da Nang and Hoi An in one smooth afternoon-to-night schedule. Start with Marble Mountains and Non Nuoc Stone Carving Village, continue to Hoi An Ancient Town, enjoy a poetic boat ride on the Hoai River with flower lanterns, have dinner at a local restaurant and finish with the spectacular Hoi An Memories Show before returning to Da Nang.",
    highlights: [
      "Visit Marble Mountains and Non Nuoc Stone Carving Village",
      "Explore Hoi An Ancient Town and its nostalgic architecture",
      "Boat ride on the Hoai River",
      "Release flower lanterns for good luck",
      "Dinner menu or buffet at a local restaurant",
      "Hoi An Memories Show ticket included",
      "Round-trip transfer from Da Nang",
    ],
    itinerary: [
      "13:00 – 13:30: Pick up in Da Nang and depart for the journey.",
      "13:30 – 15:30: Visit Marble Mountains and Non Nuoc Stone Carving Village.",
      "15:30 – 17:30: Explore Hoi An Ancient Town and wander through its nostalgic architecture.",
      "17:30 – 18:30: Enjoy a boat ride on the poetic Hoai River and release flower lanterns.",
      "18:30 – 19:30: Dinner with menu or buffet at a local restaurant.",
      "19:30 – 21:00: Experience the world-class outdoor visual arts performance, Hoi An Memories Show.",
      "21:00 – 22:00: Transfer back to Da Nang. Tour ends.",
    ],
    included: [
      "Round-trip transfer",
      "English/Vietnamese-speaking guide",
      "All entrance fees",
      "Dinner menu or buffet",
      "Hoi An Memories Show ticket",
    ],
    notIncluded: ["Personal expenses", "Additional drinks"],
    childPolicy: [
      "Child price: 1,900,000 VND.",
      "Adult price: 2,400,000 VND.",
      "Please share child age and height before booking for exact confirmation.",
    ],
    bestFor: [
      "First-time visitors",
      "Couples",
      "Families",
      "Culture lovers",
      "Guests who want a full Hoi An night experience",
    ],
    localTips: [
      "This is a long afternoon-to-night tour, so wear comfortable shoes.",
      "Hoi An is most beautiful from late afternoon to evening, especially around lantern time.",
      "Bring a small amount of cash for personal drinks, snacks or souvenirs.",
      "During busy seasons, show seats and traffic can change, so early confirmation is recommended.",
    ],
  },

  {
    title: "Hue Tours: Imperial City Heritage Journey",
    image: "/tour/hue.jpg",
    duration: "07:30 – 18:30",
    category: "Heritage • Full Day By Car • Joined Tour",
    price: {
      adult: 1450000,
      child: 1250000,
      note: "Joined tour price. Free upgrade to private tour for groups of 4 or more when available.",
    },
    description:
      "Travel from Da Nang to Hue to explore the Imperial City, royal tombs, Thien Mu Pagoda and traditional Hue cuisine.",
    overview:
      "A full-day heritage journey into Vietnam’s former imperial capital. This route is designed for travelers who want history, architecture, royal culture, spiritual sites and a scenic transfer through Lang Co Bay or Hai Van route depending on conditions.",
    highlights: [
      "Imperial City and The Citadel",
      "Lang Co Bay scenic stop",
      "Tu Duc Tomb",
      "Khai Dinh Tomb",
      "Thien Mu Pagoda",
      "Traditional royal-flavored lunch",
    ],
    itinerary: [
      "07:30 – 08:00: Pickup in Da Nang and depart for Hue via Hai Van Tunnel or scenic Hai Van Pass.",
      "09:00 – 09:15: Short break at Lang Co Bay.",
      "10:30 – 12:00: Explore the Imperial City, including Ngo Mon Gate, Thai Hoa Palace and Forbidden Purple City area.",
      "12:15 – 13:15: Enjoy traditional Hue lunch at a local restaurant.",
      "13:30 – 14:30: Visit Tu Duc Tomb and admire poetic royal architecture.",
      "14:45 – 15:45: Discover Khai Dinh Tomb with Asian-European design details.",
      "16:00 – 16:45: Visit Thien Mu Pagoda by the Perfume River.",
      "16:45 – 18:30: Return to Da Nang. Tour ends.",
    ],
    included: [
      "Round-trip transfer",
      "English/Vietnamese-speaking guide",
      "All entrance fees",
      "Specialty Hue lunch",
      "Bottled water",
    ],
    notIncluded: ["Personal expenses", "Additional drinks", "Tips for guide"],
    childPolicy: [
      "Child price applies according to joined tour policy.",
      "Please share child age and height before booking.",
    ],
    bestFor: [
      "History lovers",
      "Culture travelers",
      "Families",
      "Slow travelers",
    ],
    localTips: [
      "This is a long day, so start early and wear comfortable shoes.",
      "Bring sun protection for Citadel and tomb visits.",
      "Hue food is a highlight, especially for culture-focused travelers.",
    ],
  },
  {
    title: "Hue Imperial Heritage By Train",
    image: "/tour/huebytrain.jpg",
    duration: "07:30 – 18:30",
    category: "Scenic Train Ride • Imperial Citadel • Hue Cuisine • Historic Landmarks",
    price: {
      adult: 1500000,
      child: 1000000,
      note: "Joined tour price. Free upgrade to private tour for groups of 4 or more when available. Includes Da Nang to Hue train ticket, Hue car transfer, English/Vietnamese-speaking guide, entrance tickets, specialty lunch and bottled water.",
    },
    description:
      "Travel from Da Nang to Hue by scenic train, admire Lang Co Bay and Hai Van Pass, then explore the Imperial Citadel, Khai Dinh Tomb, Thien Mu Pagoda and Hue specialty cuisine.",
    overview:
      "A special Hue heritage journey for travelers who want more than a normal car transfer. The morning train ride gives beautiful views of Lang Co Bay and Hai Van Pass before arriving in Hue for a full cultural route including the Imperial Citadel, authentic Hue lunch, Khai Dinh Tomb and Thien Mu Pagoda. The return to Da Nang is by car for a smoother finish.",
    highlights: [
      "Scenic train ride from Da Nang to Hue",
      "Views of Lang Co Bay and Hai Van Pass from the train window",
      "Visit the Imperial Citadel",
      "Authentic Hue specialty lunch",
      "Visit Khai Dinh Tomb",
      "Visit Thien Mu Pagoda",
      "Return transfer to Da Nang by car",
    ],
    itinerary: [
      "07:30 – 08:00: Pick up and transfer to Da Nang Railway Station.",
      "08:00 – 10:30: Experience a scenic train ride, admiring Lang Co Bay and Hai Van Pass through the window.",
      "10:30 – 12:30: Pick up at Hue Station and explore the Imperial Citadel.",
      "12:30 – 14:00: Enjoy authentic Hue specialty cuisine for lunch at a traditional local restaurant.",
      "14:00 – 16:00: Visit Khai Dinh Tomb and Thien Mu Pagoda.",
      "16:00 – 18:30: Transfer back to Da Nang by car. Tour ends.",
    ],
    included: [
      "Train ticket from Da Nang to Hue",
      "Car transfer in Hue",
      "English/Vietnamese-speaking guide",
      "Entrance tickets",
      "Specialty lunch",
      "Bottled water",
    ],
    notIncluded: ["Personal expenses", "Additional drinks"],
    childPolicy: [
      "Child price: 1,000,000 VND.",
      "Adult price: 1,500,000 VND.",
      "Please share child age and height before booking for exact train and entrance ticket confirmation.",
    ],
    bestFor: [
      "Heritage travelers",
      "Train lovers",
      "Couples",
      "Families",
      "Guests who want a scenic route to Hue",
    ],
    localTips: [
      "Train schedules can change, so GoVietStay will reconfirm the exact time before departure.",
      "Bring your passport or ID photo if required for train ticket confirmation.",
      "Wear comfortable shoes because the Citadel and tomb areas require walking.",
      "This route is best for guests who want both scenery and culture in one day.",
    ],
  },

  {
    title: "Marble Mountains Tour & Monkey Mountain Discovery",
    image: "/tour/marble.jpg",
    duration: "08:00 – 14:00 / 14:00 – 18:30",
    category: "Nature • Culture • Half Day",
    price: {
      adult: 850000,
      child: 650000,
      note: "Morning tour: Adult 850,000 VND, Child 650,000 VND. Afternoon tour: Adult 800,000 VND, Child 600,000 VND.",
    },
    description:
      "Explore Marble Mountains, pagodas, caves, Non Nuoc Stone Village and Son Tra Peninsula with Lady Buddha ocean views.",
    overview:
      "A compact but rich half-day experience combining natural caves, Buddhist pagodas, stone carving village, Son Tra coastal scenery and the famous Lady Buddha at Linh Ung Pagoda.",
    highlights: [
      "Marble Mountains caves and pagodas",
      "Non Nuoc Stone Carving Village",
      "Son Tra Peninsula scenic views",
      "Linh Ung Pagoda and Lady Buddha",
      "Local lunch for morning option",
    ],
    itinerary: [
      "08:00 – 09:00: Pickup and depart for Marble Mountains.",
      "09:00 – 11:30: Explore caves and visit Tam Thai and Linh Ung Pagodas on the mountain.",
      "11:30 – 12:30: Visit Non Nuoc Stone Carving Village.",
      "12:30 – 13:00: Enjoy traditional Vietnamese lunch with a local family near Marble Mountains. Morning tour only.",
      "13:00 – 13:30: Transfer to Son Tra Peninsula.",
      "13:30 – 14:00: Visit Linh Ung Pagoda and enjoy panoramic ocean views.",
      "Afternoon option follows a shorter route from 14:00 to 18:30 without dinner.",
    ],
    included: [
      "Door-to-door transfer",
      "English-speaking guide",
      "Entrance fees",
      "Bottled water",
      "Lunch for morning tour only",
    ],
    notIncluded: ["Personal expenses", "Additional drinks"],
    childPolicy: [
      "Under 4 years old: free",
      "5 – 9 years old: 75% of adult price",
      "From 10 years old: adult price",
    ],
    bestFor: [
      "Families",
      "Nature lovers",
      "Culture travelers",
      "Easy adventure",
    ],
    localTips: [
      "Wear comfortable shoes because Marble Mountains has stairs and caves.",
      "Morning and late afternoon are better for light and temperature.",
      "Dress respectfully for pagoda areas.",
    ],
  },
  {
    title: "Hoi An Basket Boat Tour & Cooking Class",
    image: "/tour/coconut.jpg",
    duration: "08:00 – 13:00 / 14:00 – 19:00",
    category: "Cooking Class • Basket Boat • Local Cuisine",
    price: {
      adult: 900000,
      child: 650000,
      note: "Morning tour: Adult 900,000 VND, Child 650,000 VND. Afternoon tour: Adult 1,000,000 VND, Child 750,000 VND.",
    },
    description:
      "Visit a local market, ride a bamboo basket boat in Cam Thanh Coconut Forest and cook traditional Hoi An dishes.",
    overview:
      "A hands-on Hoi An countryside experience combining market culture, coconut forest, basket boat, fishing demonstrations and cooking class. A strong family-friendly tour for guests who want both fun and local food.",
    highlights: [
      "Bamboo basket boat experience",
      "Cam Thanh Coconut Forest",
      "Local market visit",
      "Hands-on cooking class",
      "Lunch or dinner with your own dishes",
    ],
    itinerary: [
      "08:00 / 14:00: Pickup at your hotel in Hoi An center.",
      "09:00 / 14:30: Visit a local market and hand-pick fresh ingredients.",
      "10:00 / 15:30: Explore Cam Thanh Coconut Forest by bamboo basket boat and watch local fishing techniques.",
      "11:00 / 16:30: Start cooking class with dishes such as papaya salad, braised fish in clay pot, fried spring rolls, stir-fried water spinach and Vietnamese crispy pancake.",
      "12:15 / 17:45: Enjoy your creations for lunch or dinner.",
      "13:00 / 19:00: End of program and drop-off.",
    ],
    included: [
      "Round-trip transfer within Hoi An center",
      "Cam Thanh Coconut Forest entrance ticket",
      "Basket boat experience",
      "Cooking class",
      "Lunch or dinner",
      "English-speaking guide",
      "Bottled water",
    ],
    notIncluded: ["Personal expenses", "Tips for guide and driver"],
    childPolicy: [
      "Up to 4 years old: free",
      "5 – 9 years old: 75% of adult price",
      "From 10 years old: charged as adult",
    ],
    bestFor: ["Families", "Kids", "Food lovers", "Groups"],
    localTips: [
      "Tell us early if you are vegetarian or avoid seafood, pork or spicy food.",
      "This tour pairs well with Hoi An Ancient Town in the evening.",
      "Good choice for families who want an easy and interactive activity.",
    ],
  },
  {
    title: "Cham Island Speedboat Tour",
    image: "/tour/cham.jpg",
    duration: "07:30 – 15:30",
    category: "Cham Island • Speedboat • Snorkeling • Seafood Lunch",
    price: {
      adult: 950000,
      child: 800000,
      note: "Joined Cham Island speedboat tour. Includes hotel pickup and drop-off, English-speaking guide, round-trip speedboat, entrance tickets, snorkeling equipment, seafood lunch and drinking water.",
    },
    description:
      "Discover Cham Island by speedboat, visit Bai Lang Village, the Marine Museum, Hai Tang Pagoda and the Marine Protected Area, then enjoy snorkeling and seafood lunch at Bai Ong Beach.",
    overview:
      "A classic Cham Island day trip for travelers staying in Da Nang or Hoi An. The tour combines fast speedboat transfer from Cua Dai Pier, island sightseeing, snorkeling in clear water, seafood lunch at Bai Ong Beach and free time to swim or relax before returning to the mainland.",
    highlights: [
      "Round-trip speedboat transfer to Cham Island",
      "Visit Bai Lang Village, Marine Museum and Hai Tang Pagoda",
      "Marine Protected Area sightseeing",
      "Snorkeling in crystal-clear water with colorful coral reefs",
      "Seafood lunch at Bai Ong Beach",
      "Free time to relax, swim and enjoy the island atmosphere",
    ],
    itinerary: [
      "07:30 – 08:30: Hotel pickup and transfer to Cua Dai Pier.",
      "09:15: Depart by speedboat to Cham Island.",
      "09:40 – 10:30: Arrive at Cham Island. Visit Bai Lang Village, the Marine Museum, Hai Tang Pagoda and the Marine Protected Area.",
      "10:30 – 12:00: Enjoy snorkeling in crystal-clear waters and discover colorful coral reefs.",
      "12:00 – 14:00: Seafood lunch at Bai Ong Beach and free time to relax or swim.",
      "14:30 – 15:30: Return to the mainland and transfer back to your hotel. End of tour.",
    ],
    included: [
      "Hotel pickup and drop-off",
      "English-speaking tour guide",
      "Round-trip speedboat",
      "Entrance tickets",
      "Snorkeling equipment",
      "Seafood lunch",
      "Drinking water",
    ],
    notIncluded: ["Personal expenses", "Additional beverages"],
    childPolicy: [
      "Child price: 800,000 VND.",
      "Adult price applies according to operator height or age policy when required.",
      "Please share child age and height before booking for exact confirmation.",
    ],
    bestFor: [
      "Beach lovers",
      "Families",
      "Groups of friends",
      "Snorkeling beginners",
      "Travelers who prefer a faster island transfer",
    ],
    localTips: [
      "Bring swimwear, towel, sunscreen, hat and a change of clothes.",
      "Sea tours depend on weather and sea conditions; GoVietStay will confirm before departure.",
      "The best season is usually during calm sea months.",
      "Lunch menu may include fresh seafood such as shrimp, fish, squid, mussels, fried squid, seasonal vegetables, steamed fish, seafood soup, steamed rice and tropical fruits depending on daily availability.",
    ],
  },

  {
    title: "Hoa Phu Thanh Waterfall Rafting Adventure",
    image: "/tour/hoaphuthanh.jpg",
    duration: "08:00 – 17:30",
    category: "Adventure • Waterfall Rafting • Nature • Da Nang",
    price: {
      adult: 1885000,
      child: null,
      note: "Joined group tour price. Private tour can be customized on request. Includes transfer, English-speaking guide, entrance ticket, rafting ticket with boat, life jacket and helmet, lunch and water.",
    },
    description:
      "Feel the adrenaline at Hoa Phu Thanh with a thrilling waterfall rafting route, fresh mountain nature, local cuisine and free time for optional fishing or zipline activities.",
    overview:
      "A full-day adventure experience near Da Nang for travelers who want nature, excitement and something different from classic sightseeing. Guests descend a 3-kilometer rubber boat route through small waterfalls and rocky rapids, enjoy the untouched stream and forest scenery, recharge with lunch and have free time to relax or try optional activities such as zipline or fishing.",
    highlights: [
      "Thrilling waterfall rafting on a 3-kilometer rubber boat route",
      "Rocky rapids, small waterfalls and mountain stream scenery",
      "Immersive nature surrounded by lush forest",
      "Local lunch with traditional mountain-style dishes",
      "Free time to relax, take photos or join optional activities",
      "Good adventure choice for groups of friends and active travelers",
    ],
    itinerary: [
      "08:00: Pick up at hotel in Da Nang and transfer to Hoa Phu Thanh tourist area.",
      "10:00: Start the rafting experience with safety equipment and guide support.",
      "12:00: Enjoy lunch and free time in the nature area.",
      "Afternoon: Relax, take photos or try optional activities such as zipline or fishing at your own expense.",
      "17:30: Return to hotel. Tour ends.",
    ],
    included: [
      "Round-trip transfer",
      "English-speaking guide",
      "Entrance ticket",
      "Rafting ticket with rubber boat, life jacket and helmet",
      "Lunch",
      "Water",
    ],
    notIncluded: [
      "Personal expenses",
      "Optional activities such as zipline or fishing",
      "Additional drinks",
    ],
    childPolicy: [
      "This is an adventure activity and suitability depends on age, height, health and operator safety rules.",
      "Children must be confirmed before booking.",
      "Guests should be comfortable with water activities.",
    ],
    bestFor: [
      "Adventure travelers",
      "Groups of friends",
      "Active couples",
      "Nature lovers",
      "Guests who want a different Da Nang experience",
    ],
    localTips: [
      "Bring swimwear, towel, dry clothes and waterproof phone protection.",
      "Wear secure sandals or shoes suitable for water activities.",
      "This tour depends on weather, water level and operator safety conditions.",
      "Optional activities such as zipline and fishing are not included in the base price.",
    ],
  },

  {
    title: "Hai Van Pass Tour: Off-Road Motorbike Adventure & Lang Co Seafood",
    image: "/tour/haivan.jpg",
    duration: "08:30 – 16:30",
    category: "Luxury Adventure • Scenic Ride • Seafood",
    price: {
      adult: 1980000,
      child: null,
      note: "Private tour reference price: 2,700,000 VND/adult. Best private tour rate available on request.",
    },
    description:
      "Ride along one of Vietnam’s most spectacular coastal roads, conquer Hai Van Pass and enjoy Lang Co seafood.",
    overview:
      "A premium scenic adventure for travelers who want something more exciting than a normal city tour. The route combines coastal roads, Hai Van Pass viewpoints, mountain scenery, photo stops and a fresh seafood lunch in Lang Co.",
    highlights: [
      "Off-road motorbike adventure style",
      "Hai Van Pass panoramic views",
      "Lang Co fishing village",
      "Premium seafood lunch",
      "Coastal photo stops",
    ],
    itinerary: [
      "08:30 – 09:30: Pickup and receive motorbikes, either self-driving or riding pillion with a safe driver.",
      "09:30 – 12:00: Ride along the coastal road, conquer Hai Van Pass and stop for photos.",
      "12:00 – 14:00: Stop at Lang Co fishing village for a premium seafood lunch.",
      "14:00 – 16:30: Leisurely ride back to the city center and drop-off at your hotel.",
    ],
    included: [
      "Motorbike with safe driver or self-driving option",
      "Enthusiastic English-speaking guide",
      "Fresh seafood lunch",
      "Bottled water",
      "Entrance fees",
    ],
    notIncluded: ["Personal expenses", "Additional drinks"],
    childPolicy: [
      "Adventure route suitability depends on age, height and safety conditions.",
      "Please contact GoVietStay before booking for family or child participation.",
    ],
    bestFor: [
      "Adventure travelers",
      "Couples",
      "Photographers",
      "Small groups",
    ],
    localTips: [
      "Best on clear-weather days for ocean views.",
      "Bring sunglasses, sunscreen and comfortable clothes.",
      "Choose pillion rider option if you want to relax and enjoy the scenery safely.",
    ],
  },
  {
    title: "Da Nang Tours: Food Tour & Dragon Bridge Fire Show Cruise",
    image: "/tour/food.jpg",
    duration: "15:30 – 21:30",
    category: "Food • Han River Cruise • Weekend Fire Show",
    price: {
      adult: 1300000,
      child: 1000000,
      note: "Joined tour price. Private tour price available on request.",
    },
    description:
      "Taste more than 6 local dishes, cruise the Han River and enjoy Dragon Bridge fire show on weekend nights.",
    overview:
      "A strong evening experience for Da Nang visitors. This tour combines local food stops with traveler-friendly hygiene selection, Han River cruise, night city views and Dragon Bridge fire and water show on Friday, Saturday and Sunday nights.",
    highlights: [
      "6+ authentic local dishes",
      "Mi Quang, Banh Xeo, Nem Lui and local specialties",
      "Han River cruise ticket",
      "Dragon Bridge fire and water show on weekends",
      "Da Nang night city views",
    ],
    itinerary: [
      "15:30 – 16:00: Hotel pickup.",
      "16:00 – 19:00: Explore selected local eateries and enjoy over 6 authentic specialties.",
      "19:00 – 20:00: Board the Han River Cruise and enjoy the cool breeze and city lights.",
      "20:00 – 21:15: Watch Dragon Bridge fire and water show on Friday, Saturday or Sunday. On weekdays, enjoy a relaxing cruise view of Da Nang by night.",
      "21:15 – 21:30: Transfer back to your hotel.",
    ],
    included: [
      "Door-to-door transfer",
      "Local English-speaking guide",
      "Culinary experience with more than 6 dishes",
      "Entrance fees",
      "Han River cruise ticket",
    ],
    notIncluded: ["Personal drinks", "Tips for guide"],
    childPolicy: [
      "Child price applies according to joined tour policy.",
      "Please tell us if children need lighter food options.",
    ],
    bestFor: ["Food lovers", "Couples", "Small groups", "First-time visitors"],
    localTips: [
      "Tell us if you avoid pork, seafood or spicy food.",
      "Weekend nights are best for the Dragon Bridge fire show.",
      "Good choice for travelers who want both food and evening sightseeing.",
    ],
  },
  {
    title: "Da Nang Sunset Cruise – Aphrodite Premium Experience",
    image: "/tour/cruise.jpg",
    duration: "17:30 – 21:30",
    category: "Premium Cruise • Sunset • Fine Dining",
    price: {
      adult: 2400000,
      child: 1950000,
      note: "Premium Aphrodite S16 cruise package. Private tour available on request.",
    },
    description:
      "Enjoy a premium sunset cruise aboard Aphrodite S16 with fine dining, drinks and romantic evening views.",
    overview:
      "A premium cruise experience designed for couples, families and VIP travelers who want a beautiful sunset, spacious luxury setting, fine dining and relaxing evening atmosphere aboard Aphrodite S16.",
    highlights: [
      "Premium cruise aboard Aphrodite S16",
      "Stunning sunset views",
      "Fine dining experience",
      "Water, soft drinks and welcome drink",
      "Romantic and memorable moments",
    ],
    itinerary: [
      "17:30 – 18:00: Hotel pickup and transfer to the cruise dock.",
      "18:00 – 19:00: Welcome aboard Aphrodite S16, enjoy drinks and admire the sunset.",
      "19:00 – 21:00: Enjoy a premium fine dining dinner with live music between courses.",
      "21:00 – 21:30: Return to the dock and transfer back to your hotel.",
    ],
    included: [
      "Hotel pickup and drop-off",
      "Cruise onboard Aphrodite",
      "Premium fine dining",
      "Water, soft drinks and welcome drink",
    ],
    notIncluded: [
      "Additional drinks or cocktails",
      "Personal expenses",
      "Tips for crew",
      "VAT",
    ],
    childPolicy: [
      "Child rate applies for 4–9 years old according to cruise policy.",
      "Please confirm child age before booking.",
    ],
    bestFor: ["Couples", "Luxury travelers", "Families", "Special occasions"],
    localTips: [
      "Book early for better seating and sunset timing.",
      "Best for romantic photos and special celebrations.",
      "Private cruise options can be arranged with advance notice.",
    ],
  },
  {
    title: "Da Nang Omakase Experience",
    image: "/tour/omakase.jpg",
    duration: "Half Day / Full Day",
    category: "Signature Experience",
    price: {
      adult: null,
      child: null,
      note: "Contact for custom price",
    },
    description:
      "A personalized local journey designed around your interests, pace and travel style.",
    overview:
      "Inspired by omakase, this signature GoVietStay experience lets our local team design the day around your interests: food, cafés, culture, beaches, hidden viewpoints, wellness, photography or local lifestyle.",
    highlights: [
      "Personalized itinerary",
      "Hidden local gems",
      "Flexible schedule",
      "Food and café recommendations",
      "Private customized journey",
    ],
    itinerary: [
      "Share your interests with GoVietStay.",
      "We design a flexible route based on your travel style.",
      "Choose food, cafés, culture, beaches, wellness or hidden viewpoints.",
      "Enjoy a private local experience with real-time support.",
      "Adjust the route naturally during the day if needed.",
    ],
    included: [
      "Personalized planning",
      "Local recommendations",
      "WhatsApp consultation",
      "Flexible itinerary support",
      "GoVietStay local assistance",
    ],
    notIncluded: [
      "Meals and drinks",
      "Entrance tickets",
      "Transportation unless arranged",
      "Personal expenses",
    ],
    childPolicy: [
      "Family-friendly version can be arranged.",
      "Final price depends on route, transport and inclusions.",
    ],
    bestFor: [
      "Couples",
      "Solo travelers",
      "Returning visitors",
      "Food lovers",
      "Travelers who dislike standard tours",
    ],
    localTips: [
      "Best for travelers with an open mind.",
      "Tell us your interests and we will design the route.",
      "Perfect if you want something more personal than a normal tour.",
    ],
  },
  {
    title: "Jungle ATV Adventure & BBQ Party",
    image: "/tour/ATV.jpg",
    duration: "07:00 – 12:45 / 11:30 – 17:15",
    category: "Adventure • Half Day • BBQ Party",
    price: {
      adult: 2650000,
      child: null,
      note: "Tandem rider: 2,650,000 VND/guest, total 5,300,000 VND/bike. Single rider: 3,500,000 VND/guest.",
    },
    description:
      "Drive an ATV through rice fields, village trails and jungle terrain, then enjoy a BBQ farm feast.",
    overview:
      "A high-energy half-day adventure for guests who want adrenaline, countryside scenery and a BBQ finish. This tour is suitable for adventurous travelers and groups who want something different from classic sightseeing.",
    highlights: [
      "ATV ride through villages, jungles and muddy terrains",
      "Rice fields and village trails",
      "1.5 – 2 hours of self-driving ATV adventure",
      "Organic farm BBQ party",
      "Morning and afternoon schedule options",
    ],
    itinerary: [
      "07:00 / 11:30: Hotel pickup in Da Nang and transfer about 75 minutes to the farm in Duy Xuyen.",
      "08:30 / 13:00: Arrive at the farm for safety briefing, ATV training and liability waiver signing.",
      "09:00 – 11:00 / 13:30 – 15:30: Enjoy 1.5 – 2 hours of ATV driving through traditional villages, rice fields and jungle trails.",
      "11:00 / 15:30: Enjoy a hot BBQ party with fresh local ingredients. Vegetarian and vegan options available.",
      "11:30 / 16:00: Transfer back to Da Nang.",
      "12:45 / 17:15: Drop off at your hotel. Tour ends.",
    ],
    included: [
      "ATV rental and helmet",
      "Professional guide",
      "Refreshments and BBQ meal",
      "Round-trip hotel transfer",
    ],
    notIncluded: ["Tips", "Personal drinks"],
    childPolicy: [
      "Children from 14 years old can join as tandem riders.",
      "Under 16 years old are not allowed to drive solo.",
      "Safety rules depend on operator confirmation.",
    ],
    bestFor: [
      "Adventure travelers",
      "Groups of friends",
      "Couples",
      "Young travelers",
    ],
    localTips: [
      "Wear comfortable clothes and closed shoes.",
      "Bring sunglasses, sunscreen and a change of clothes.",
      "This tour is best on clear-weather days and may get muddy.",
    ],
  },
  {
    title: "Nui Than Tai Hot Springs Park",
    image: "/tour/Nui Than Tai.jpg",
    duration: "08:30 – 16:30",
    category: "Hot Springs • Water Park • Family Day",
    price: {
      adult: 1490000,
      child: 1290000,
      note: "Joined tour price including transfer, guide, entrance ticket, basic hot spring bath package, premium buffet lunch and bottled water.",
    },
    description:
      "Relax in natural hot springs, enjoy jacuzzi pools, premium buffet lunch and water park fun in the mountains near Da Nang.",
    overview:
      "A comfortable full-day nature and relaxation experience for families, couples and groups. Nui Than Tai combines hot springs, jacuzzi, buffet lunch, water park and mountain scenery in an easy day trip from Da Nang.",
    highlights: [
      "Natural hot springs and jacuzzi",
      "Premium buffet lunch",
      "Water park and wave pool",
      "Round-trip transfer",
      "Mountain resort scenery",
    ],
    itinerary: [
      "08:30 – 09:30: Pickup and depart for Nui Than Tai Hot Springs Park.",
      "09:30 – 12:00: Relax in natural hot spring pools and modern jacuzzis.",
      "12:00 – 13:30: Enjoy a diverse premium buffet lunch at the resort restaurant.",
      "13:30 – 15:30: Have fun at the Water Park with slides and wave pool.",
      "15:30 – 16:30: Gather at the vehicle and transfer back to the original pickup point.",
    ],
    included: [
      "Round-trip transfer",
      "English/Vietnamese-speaking guide",
      "Entrance ticket and basic hot spring bath package",
      "Premium buffet lunch",
      "Bottled water",
    ],
    notIncluded: [
      "Personal expenses",
      "Special bath packages such as mud bath, wine bath or tea bath",
      "Additional drinks",
    ],
    childPolicy: [
      "Child price depends on park policy and package rules.",
      "Please share child age and height before booking.",
    ],
    bestFor: [
      "Families",
      "Couples",
      "Relaxation travelers",
      "Rainy-day backup plan",
    ],
    localTips: [
      "Bring swimwear, towel and dry clothes.",
      "Good option for families with children.",
      "Check ticket policy and weather before departure.",
    ],
  },
];
