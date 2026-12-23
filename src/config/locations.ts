// TEMPORARY: replace with a locations API once the backend defines supported areas.
export const LOCATIONS = ["Indore", "Bhopal", "Mumbai", "Delhi", "Bengaluru", "Pune"] as const;
export type LocationName = (typeof LOCATIONS)[number];