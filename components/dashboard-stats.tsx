import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Gavel, Eye, DollarSign } from "lucide-react"

export function DashboardStats() {
  const stats = [
    {
      title: "Active Bids",
      value: "3",
      change: "+2 from last week",
      trend: "up",
      icon: Gavel,
    },
    {
      title: "Items Watching",
      value: "8",
      change: "+1 from last week",
      trend: "up",
      icon: Eye,
    },
    {
      title: "Total Spent",
      value: "$12,450",
      change: "+$2,300 this month",
      trend: "up",
      icon: DollarSign,
    },
    {
      title: "Success Rate",
      value: "67%",
      change: "-5% from last month",
      trend: "down",
      icon: TrendingUp,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon
        const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown

        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className={`flex items-center text-xs ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                <TrendIcon className="h-3 w-3 mr-1" />
                {stat.change}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
