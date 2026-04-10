"use client"

import Link from "next/link"
import { User, Package, Heart, MapPin, CreditCard, LogOut, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const menuItems = [
  {
    icon: User,
    label: "Profile",
    description: "Manage your personal information",
    href: "/account/profile",
  },
  {
    icon: Package,
    label: "Orders",
    description: "Track and view your orders",
    href: "/account/orders",
  },
  {
    icon: Heart,
    label: "Wishlist",
    description: "View your saved items",
    href: "/wishlist",
  },
  {
    icon: MapPin,
    label: "Addresses",
    description: "Manage your shipping addresses",
    href: "/account/addresses",
  },
  {
    icon: CreditCard,
    label: "Payment Methods",
    description: "Manage your payment options",
    href: "/account/payment",
  },
]

export default function AccountPage() {
  // Mock user data
  const user = {
    name: "John Doe",
    email: "john@example.com",
  }

  return (
    <div className="min-h-screen">
      <div className="border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground lg:text-4xl">
            My Account
          </h1>
          <p className="mt-2 text-muted-foreground">
            Welcome back, {user.name}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8 lg:py-12">
        {/* User Info Card */}
        <div className="rounded-lg border border-border p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-2xl font-semibold text-foreground">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                {user.name}
              </h2>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="mt-8 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-secondary/50"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                  <item.icon className="h-5 w-5 text-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{item.label}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </Link>
          ))}
        </div>

        {/* Sign Out */}
        <div className="mt-8">
          <Button variant="outline" className="w-full gap-2" asChild>
            <Link href="/account/login">
              <LogOut className="h-4 w-4" />
              Sign Out
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
