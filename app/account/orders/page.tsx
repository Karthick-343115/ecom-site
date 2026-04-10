"use client"

import Link from "next/link"
import Image from "next/image"
import { Package, ArrowRight, Truck, CheckCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Mock orders data
const orders = [
  {
    id: "ORD-2026-001",
    date: "2026-04-05",
    status: "delivered",
    total: 847.00,
    items: [
      {
        name: "Premium Leather Jacket",
        price: 599,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&h=200&fit=crop",
      },
      {
        name: "Minimalist Watch",
        price: 248,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop",
      },
    ],
    trackingNumber: "1Z999AA10123456784",
  },
  {
    id: "ORD-2026-002",
    date: "2026-04-08",
    status: "shipped",
    total: 429.00,
    items: [
      {
        name: "Wireless Headphones Pro",
        price: 429,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop",
      },
    ],
    trackingNumber: "1Z999AA10123456785",
  },
  {
    id: "ORD-2026-003",
    date: "2026-04-10",
    status: "processing",
    total: 289.00,
    items: [
      {
        name: "Designer Sneakers",
        price: 289,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop",
      },
    ],
  },
]

const statusConfig = {
  processing: {
    label: "Processing",
    icon: Clock,
    color: "text-yellow-600 dark:text-yellow-500",
    bgColor: "bg-yellow-100 dark:bg-yellow-900/30",
  },
  shipped: {
    label: "Shipped",
    icon: Truck,
    color: "text-blue-600 dark:text-blue-500",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
  },
  delivered: {
    label: "Delivered",
    icon: CheckCircle,
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
}

export default function OrdersPage() {
  if (orders.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center lg:px-8">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-secondary">
          <Package className="h-12 w-12 text-muted-foreground" />
        </div>
        <h1 className="mt-6 text-2xl font-semibold text-foreground">
          No orders yet
        </h1>
        <p className="mt-2 text-muted-foreground">
          When you place an order, it will appear here.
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
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/account" className="hover:text-foreground">
              Account
            </Link>
            <span>/</span>
            <span className="text-foreground">Orders</span>
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground lg:text-4xl">
            Order History
          </h1>
          <p className="mt-2 text-muted-foreground">
            {orders.length} {orders.length === 1 ? "order" : "orders"}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8 lg:py-12">
        <div className="space-y-6">
          {orders.map((order) => {
            const status = statusConfig[order.status as keyof typeof statusConfig]
            const StatusIcon = status.icon

            return (
              <div
                key={order.id}
                className="rounded-lg border border-border overflow-hidden"
              >
                {/* Order Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 bg-secondary/50 p-4">
                  <div className="flex flex-wrap items-center gap-6">
                    <div>
                      <p className="text-sm text-muted-foreground">Order</p>
                      <p className="font-medium text-foreground">{order.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="font-medium text-foreground">
                        {new Date(order.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total</p>
                      <p className="font-medium text-foreground">
                        ${order.total.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div
                    className={cn(
                      "flex items-center gap-2 rounded-full px-3 py-1",
                      status.bgColor
                    )}
                  >
                    <StatusIcon className={cn("h-4 w-4", status.color)} />
                    <span className={cn("text-sm font-medium", status.color)}>
                      {status.label}
                    </span>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-4">
                  <div className="space-y-4">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md bg-secondary">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <div className="flex flex-1 items-center justify-between">
                          <div>
                            <p className="font-medium text-foreground">
                              {item.name}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Qty: {item.quantity}
                            </p>
                          </div>
                          <p className="font-medium text-foreground">
                            ${item.price}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {order.trackingNumber && (
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Tracking Number
                        </p>
                        <p className="font-medium text-foreground">
                          {order.trackingNumber}
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        Track Order
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
