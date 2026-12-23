import { Hero } from "@/features/home/components/Hero";
import { HowItWorks } from "@/features/home/components/HowItWorks";
import { SubscriptionPromo } from "@/features/home/components/SubscriptionPromo";
import { CategoryGrid } from "@/features/products/components/CategoryGrid";
import { FeaturedProducts } from "@/features/products/components/FeaturedProducts";
import { RecentProducts } from "@/features/products/components/RecentProducts";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <FeaturedProducts />
      <RecentProducts />
      <HowItWorks />
      <SubscriptionPromo />
    </>
  );
}