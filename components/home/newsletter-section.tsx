"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
    }
  }

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground lg:text-4xl">
            Stay in the Loop
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Subscribe to our newsletter for exclusive offers, new arrivals, and
            insider-only discounts.
          </p>

          {submitted ? (
            <div className="mt-8 flex items-center justify-center gap-2 text-foreground">
              <CheckCircle className="h-5 w-5 text-accent" />
              <span>Thank you for subscribing!</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
            >
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full sm:w-80"
                required
              />
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Subscribe
              </Button>
            </form>
          )}

          <p className="mt-4 text-sm text-muted-foreground">
            Get 10% off your first order. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  )
}
