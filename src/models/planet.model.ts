
export interface Planet {
  name: string;
  distanceAU: string;
  distanceKm?: string; // Optional extra data
  texture: string;
  color: string;
  shadowColor: string; // For the atmosphere box-shadow
  description: string;
  facts: { title: string; content: string }[];
  detailImage: string;
  moons?: { name: string; top: number; left: number; scale: number; texture: string }[];
  rings?: boolean; // Saturn specific flag
}
