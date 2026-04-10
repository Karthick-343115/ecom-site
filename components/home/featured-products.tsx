import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import { products } from "@/lib/data"

interface FeaturedProductsProps {
  title?: string
  description?: string
  filter?: "featured" | "bestseller" | "new"
  limit?: number
}

export function FeaturedProducts({
  title = "Featured Products",
  description = "Our most popular items handpicked for you",
  filter,
  limit = 4,
}: FeaturedProductsProps) {
  let filteredProducts = products

  if (filter) {
    filteredProducts = products.filter((p) => p.tags?.includes(filter))
  }

  const displayProducts = filteredProducts.slice(0, limit)

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground lg:text-4xl">
              {title}
            </h2>
            <p className="mt-2 text-muted-foreground">{description}</p>
          </div>
          <Link
            href="/shop"
            className="hidden items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground sm:flex"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <Link
          href="/shop"
          className="mt-8 flex items-center justify-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground sm:hidden"
        >
          View All Products
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
