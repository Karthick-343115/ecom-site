import { HeroSection } from "@/components/home/hero-section"
import { CategoriesSection } from "@/components/home/categories-section"
import { FeaturedProducts } from "@/components/home/featured-products"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { TrustBadges } from "@/components/home/trust-badges"
import { NewsletterSection } from "@/components/home/newsletter-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadges />
      <FeaturedProducts
        title="Bestsellers"
        description="Our most loved products"
        filter="bestseller"
      />
      <CategoriesSection />
      <FeaturedProducts
        title="New Arrivals"
        description="Fresh additions to our collection"
        filter="new"
      />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  )
}
