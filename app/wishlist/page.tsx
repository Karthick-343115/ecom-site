"use client"

import Link from "next/link"
import { Heart, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product-card"
import { useStore } from "@/lib/store-context"

export default function WishlistPage() {
  const { wishlist } = useStore()

  if (wishlist.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center lg:px-8">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-secondary">
          <Heart className="h-12 w-12 text-muted-foreground" />
        </div>
        <h1 className="mt-6 text-2xl font-semibold text-foreground">
          Your wishlist is empty
        </h1>
        <p className="mt-2 text-muted-foreground">
          Save items you love by clicking the heart icon on any product.
        </p>
        <Button asChild className="mt-6 gap-2">
          <Link href="/shop">
            Start Shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground lg:text-4xl">
            Wishlist
          </h1>
          <p className="mt-2 text-muted-foreground">
            {wishlist.length} {wishlist.length === 1 ? "item" : "items"} saved
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
