import type { Metadata } from "next";

import { AmenitiesView } from "@/components/amenities/amenities-view";

export const metadata: Metadata = {
  title: "Amenities | SpringPark Tennis Club",
  description:
    "Explore the premium amenities at SpringPark Tennis Club, from clubhouse and gym to pool, volleyball, and scenic park trails.",
};

export default function AmenitiesPage() {
  return <AmenitiesView />;
}
