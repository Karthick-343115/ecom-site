import { Shield, Truck, RotateCcw, Headphones } from "lucide-react"

const badges = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders over $100",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day return policy",
  },
  {
    icon: Shield,
    title: "Secure Payment",
    description: "256-bit SSL encryption",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Dedicated customer service",
  },
]

export function TrustBadges() {
  return (
    <section className="border-y border-border py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map((badge) => (
            <div
              key={badge.title}
              className="flex items-center gap-4 text-center sm:text-left"
            >
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-secondary">
                <badge.icon className="h-5 w-5 text-foreground" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">{badge.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {badge.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
