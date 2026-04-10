"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid min-h-[85vh] items-center gap-8 py-16 lg:grid-cols-2 lg:py-24">
          {/* Content */}
          <div className="flex flex-col items-start">
            <span className="mb-4 text-sm font-medium uppercase tracking-widest text-muted-foreground">
              New Collection 2026
            </span>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
              Elevate your everyday essentials
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Discover our curated collection of premium products designed for
              those who appreciate quality, craftsmanship, and timeless style.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="gap-2 px-8">
                <Link href="/shop">
                  Shop Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-8">
                <Link href="/shop?filter=new">View New Arrivals</Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap items-center gap-8 border-t border-border pt-8">
              <div>
                <p className="text-2xl font-semibold text-foreground">50K+</p>
                <p className="text-sm text-muted-foreground">Happy Customers</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <p className="text-2xl font-semibold text-foreground">4.9/5</p>
                <p className="text-sm text-muted-foreground">Average Rating</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <p className="text-2xl font-semibold text-foreground">Free</p>
                <p className="text-sm text-muted-foreground">Express Shipping</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative aspect-[4/5] w-full lg:aspect-auto lg:h-[600px]">
            <Image
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=1000&fit=crop"
              alt="Premium lifestyle products"
              fill
              className="rounded-lg object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
