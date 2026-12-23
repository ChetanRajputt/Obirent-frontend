// TEMPORARY MOCK DATA. Delete this file when the real API is connected.
import type { Category, ProductSummary } from "../types";

export const mockCategories: Category[] = [
  { id: "c1", slug: "electronics", name: "Electronics", icon: "electronics", listingCount: 320, isPopular: true },
  { id: "c2", slug: "vehicles", name: "Vehicles", icon: "vehicles", listingCount: 210, isPopular: true },
  { id: "c3", slug: "furniture", name: "Furniture", icon: "furniture", listingCount: 145, isPopular: false },
  { id: "c4", slug: "cameras", name: "Cameras", icon: "cameras", listingCount: 98, isPopular: true },
  { id: "c5", slug: "tools", name: "Tools", icon: "tools", listingCount: 187, isPopular: true },
  { id: "c6", slug: "fashion", name: "Fashion", icon: "fashion", listingCount: 76, isPopular: false },
  { id: "c7", slug: "sports", name: "Sports & Outdoor", icon: "sports", listingCount: 132, isPopular: false },
  { id: "c8", slug: "events", name: "Events", icon: "events", listingCount: 64, isPopular: false },
];

const img = (seed: string) => `https://picsum.photos/seed/${seed}/640/480`;

export const mockProducts: ProductSummary[] = [
  { id: "p1", title: "Sony A7 III Mirrorless Camera", imageUrl: img("sony-a7"), price: 1800, period: "day", city: "Indore", categoryName: "Cameras", isFeatured: true, isAvailable: true, createdAt: "2026-12-10" },
  { id: "p2", title: "DJI Mavic Air 2 Drone", imageUrl: img("dji-drone"), price: 2500, period: "day", city: "Bhopal", categoryName: "Cameras", isFeatured: false, isAvailable: true, createdAt: "2026-12-16" },
  { id: "p3", title: "Bosch Hammer Drill Kit", imageUrl: img("bosch-drill"), price: 400, period: "day", city: "Indore", categoryName: "Tools", isFeatured: false, isAvailable: true, createdAt: "2026-12-15" },
  { id: "p4", title: "Royal Enfield Classic 350", imageUrl: img("re-classic"), price: 1500, period: "day", city: "Pune", categoryName: "Vehicles", isFeatured: true, isAvailable: true, createdAt: "2026-12-05" },
  { id: "p5", title: "Wooden Dining Table Set", imageUrl: img("dining-set"), price: 3500, period: "week", city: "Mumbai", categoryName: "Furniture", isFeatured: false, isAvailable: false, createdAt: "2026-12-17" },
  { id: "p6", title: 'MacBook Pro 14"', imageUrl: img("macbook"), price: 6000, period: "week", city: "Bengaluru", categoryName: "Electronics", isFeatured: true, isAvailable: true, createdAt: "2026-12-01" },
  { id: "p7", title: "4-Person Camping Tent", imageUrl: img("camp-tent"), price: 350, period: "day", city: "Delhi", categoryName: "Sports & Outdoor", isFeatured: false, isAvailable: true, createdAt: "2026-12-14" },
  { id: "p8", title: "Party Sound System", imageUrl: img("sound-system"), price: 2000, period: "day", city: "Indore", categoryName: "Events", isFeatured: true, isAvailable: true, createdAt: "2026-12-12" },
  { id: "p9", title: "Canon EOS R6 Camera Kit", imageUrl: img("canon-r6"), price: 2200, period: "day", city: "Mumbai", categoryName: "Cameras", isFeatured: false, isAvailable: true, createdAt: "2026-12-13" },
  { id: "p10", title: "Honda Activa 6G Scooter", imageUrl: img("activa"), price: 600, period: "day", city: "Indore", categoryName: "Vehicles", isFeatured: false, isAvailable: true, createdAt: "2026-12-11" },
  { id: "p11", title: "Ergonomic Office Chair", imageUrl: img("office-chair"), price: 800, period: "month", city: "Bengaluru", categoryName: "Furniture", isFeatured: false, isAvailable: true, createdAt: "2026-12-09" },
  { id: "p12", title: "Makita Cordless Drill Set", imageUrl: img("makita"), price: 300, period: "day", city: "Bhopal", categoryName: "Tools", isFeatured: false, isAvailable: true, createdAt: "2026-12-08" },
  { id: "p13", title: "Epson Full HD Projector", imageUrl: img("projector"), price: 1200, period: "day", city: "Delhi", categoryName: "Electronics", isFeatured: false, isAvailable: true, createdAt: "2026-12-07" },
  { id: "p14", title: "Wedding Sherwani Set", imageUrl: img("sherwani"), price: 2500, period: "day", city: "Pune", categoryName: "Fashion", isFeatured: false, isAvailable: false, createdAt: "2026-12-06" },
  { id: "p15", title: "Mountain Bike (21-speed)", imageUrl: img("mtb-bike"), price: 500, period: "day", city: "Mumbai", categoryName: "Sports & Outdoor", isFeatured: false, isAvailable: true, createdAt: "2026-12-04" },
  { id: "p16", title: "Stage Lighting Rig", imageUrl: img("stage-lights"), price: 3000, period: "day", city: "Delhi", categoryName: "Events", isFeatured: false, isAvailable: true, createdAt: "2026-12-03" },
];