import { MenuItem, Review, ServiceFeature } from "./types";

export const menuItems: MenuItem[] = [
  {
    id: "m1",
    name: "Thecha Maggi",
    localName: "ठेचा मैगी",
    description: "Our legendary house special. A fiery, intense fusion infused with freshly ground green chilies, garlic, mustard seeds, and rich Indian spices. Bold, authentic, and spectacularly spicy.",
    price: 120,
    image: "/images/thecha.png",

    tags: ["Signature", "Spicy", "Best Seller"],
    isBestSeller: true,
    spicyLevel: 3,
    veg: true
  },
  {
    id: "m2",
    name: "Paneer Dry Maggi",
    localName: "पनीर ड्राई मैगी",
    description: "Premium pan-fried, golden paneer cubes delicately tossed with roasted Bell peppers, spring onions, and a double-dose of custom artisanal dry masalas.",
    price: 140,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
    tags: ["Premium", "Paneer", "Chef Choice"],
    isPremium: true,
    spicyLevel: 1,
    veg: true
  },
  {
    id: "m3",
    name: "Cheesy Jalapeño Deluxe",
    localName: "चीजी जलपीनोडीलक्स",
    description: "A gooey, rich cheese pull feast. Melted mozzarella and premium liquid cheddar loaded with hot jalapeños rings, black olives, oregano, and gourmet butter.",
    price: 130,
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=800&auto=format&fit=crop",
    tags: ["Cheesy", "Kids Favorite"],
    spicyLevel: 1,
    veg: true
  },
  {
    id: "m4",
    name: "Masala Maggi Deluxe",
    localName: "मसाला मैगी डीलक्स",
    description: "The street-style nostalgic classic, elevated to premium heights. Packed with fresh green peas, carrots, sweetcorn, and our chef's proprietary spice mix.",
    price: 90,
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?q=80&w=800&auto=format&fit=crop",
    tags: ["Classic", "Mild"],
    spicyLevel: 1,
    veg: true
  },
  {
    id: "m5",
    name: "Veggie Garlic Tadka Maggi",
    localName: "वेजी गार्लिक तड़का",
    description: "A dynamic garlic lover's dream. Topped off with an aromatic burnt garlic and Kashmiri chili ghee-tadka, bell peppers, and fresh cilantro leaves.",
    price: 110,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop",
    tags: ["Tadka", "Spicy"],
    spicyLevel: 2,
    veg: true
  },
  {
    id: "m6",
    name: "Crispy Fried Momos Platter",
    localName: "क्रिस्पी फ्राइड मोमोज़",
    description: "Six pieces of juicy, crispy fried veg momos served alongside our fiery homemade Szechuan dipping sauce and whipped sweet garlic butter-mayo.",
    price: 150,
    image: "/images/maxresdefault.png",

    tags: ["Snack", "Crispy"],
    spicyLevel: 2,
    veg: true
  }
];

export const reviews: Review[] = [
  {
    id: "r1",
    name: "Amit Kumar",
    rating: 5,
    text: "Thecha Maggi is out of this world! It has the perfect balance of hot green chilies and garlic. Best Maggi Cafe in Bihar, no comparisons.",
    accentText: "Best Maggi in town",
    userType: "Local Guide",
    date: "2 days ago"
  },
  {
    id: "r2",
    name: "Priya Sharma",
    rating: 5,
    text: "The interior vibe is fantastic. It's cozy, clean, and has an awesome youth appeal. Paneer Dry Maggi was loaded with fresh, soft paneer chunks and spices.",
    accentText: "Amazing vibe and interior",
    userType: "Verified Foodie",
    date: "1 week ago"
  },
  {
    id: "r3",
    name: "Rajesh Ranjan",
    rating: 5,
    text: "Top tier service! They serve within minutes, piping hot. Everything is extremely hygienic and pricing is super affordable for the premium taste.",
    accentText: "Excellent service & delicious",
    userType: "Google Reviewer",
    date: "3 weeks ago"
  },
  {
    id: "r4",
    name: "Neha Singh",
    rating: 5,
    text: "Gooey cheesy pull on the Cheesy Jalapeño deluxe. It's safe to say this place lives up to its 4.9-star rating. Absolutely magical experience!",
    accentText: "Absolute cheese heaven",
    userType: "College Student",
    date: "1 month ago"
  }
];

export const serviceFeatures: ServiceFeature[] = [
  {
    id: "s1",
    title: "Super Fast Service",
    description: "Designed around the authentic 2-minute promise. Piping hot bowls delivered to your table in record time.",
    iconName: "Zap"
  },
  {
    id: "s2",
    title: "Unique Variations",
    description: "From our signature fiery Thecha to luxury cheese pulls, we innovate the humble noodle into gourmet delicacies.",
    iconName: "Flame"
  },
  {
    id: "s3",
    title: "Fresh Cooked to Order",
    description: "We use only premium quality ingredients, fresh seasonal vegetables, and hand-ground spices for every batch.",
    iconName: "ChefHat"
  },
  {
    id: "s4",
    title: "4.9★ Rated Destination",
    description: "Highly rated by happy food lovers in Saharsa for our consistency, cleanliness, and explosive flavor notes.",
    iconName: "Star"
  },
  {
    id: "s5",
    title: "Aesthetic Youth Vibe",
    description: "Cozy café lighting, ambient music, comfy seats, and Instagrammable plating for the perfect local hangout.",
    iconName: "Laptop"
  },
  {
    id: "s6",
    title: "Affordable Premium Pricing",
    description: "High-end café dining experience tailored perfectly for students and families between ₹200-₹400 budget.",
    iconName: "Wallet"
  }
];
