import { DollarSign, ShoppingBag, Users, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const stats = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1%",
    changeType: "positive",
    icon: DollarSign,
  },
  {
    title: "Orders",
    value: "356",
    change: "+12.5%",
    changeType: "positive",
    icon: ShoppingBag,
  },
  {
    title: "Customers",
    value: "2,350",
    change: "+8.2%",
    changeType: "positive",
    icon: Users,
  },
  {
    title: "Conversion Rate",
    value: "3.2%",
    change: "-0.4%",
    changeType: "negative",
    icon: TrendingUp,
  },
]

const recentOrders = [
  {
    id: "ORD-001",
    customer: "Sarah M.",
    email: "sarah@example.com",
    product: "Premium Leather Jacket",
    amount: "$599.00",
    status: "Delivered",
  },
  {
    id: "ORD-002",
    customer: "James K.",
    email: "james@example.com",
    product: "Wireless Headphones Pro",
    amount: "$429.00",
    status: "Shipped",
  },
  {
    id: "ORD-003",
    customer: "Emily R.",
    email: "emily@example.com",
    product: "Designer Sneakers",
    amount: "$289.00",
    status: "Processing",
  },
  {
    id: "ORD-004",
    customer: "Michael B.",
    email: "michael@example.com",
    product: "Minimalist Watch",
    amount: "$349.00",
    status: "Delivered",
  },
  {
    id: "ORD-005",
    customer: "Lisa T.",
    email: "lisa@example.com",
    product: "Cashmere Sweater",
    amount: "$395.00",
    status: "Shipped",
  },
]

const topProducts = [
  { name: "Premium Leather Jacket", sales: 124, revenue: "$74,276" },
  { name: "Wireless Headphones Pro", sales: 89, revenue: "$38,181" },
  { name: "Designer Sneakers", sales: 78, revenue: "$22,542" },
  { name: "Minimalist Watch", sales: 67, revenue: "$23,383" },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Overview of your store performance
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="flex items-center gap-1 text-sm">
                {stat.changeType === "positive" ? (
                  <ArrowUpRight className="h-4 w-4 text-accent" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 text-destructive" />
                )}
                <span
                  className={
                    stat.changeType === "positive"
                      ? "text-accent"
                      : "text-destructive"
                  }
                >
                  {stat.change}
                </span>
                <span className="text-muted-foreground">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-medium text-foreground">
                      {order.customer.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {order.customer}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {order.product}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">
                      {order.amount}
                    </p>
                    <p
                      className={`text-xs ${
                        order.status === "Delivered"
                          ? "text-accent"
                          : order.status === "Shipped"
                          ? "text-blue-500"
                          : "text-yellow-500"
                      }`}
                    >
                      {order.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle>Top Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div
                  key={product.name}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-medium text-foreground">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {product.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {product.sales} sales
                      </p>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-foreground">
                    {product.revenue}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
