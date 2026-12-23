import type { Metadata } from "next";
import { CategoryGrid } from "@/features/products/components/CategoryGrid";

export const metadata: Metadata = { title: "All categories" };

export default function CategoriesPage() {
  return <CategoryGrid />;
}