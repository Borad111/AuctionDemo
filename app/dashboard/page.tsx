import { Navigation } from "@/components/navigation"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardStats } from "@/components/dashboard-stats"
import { BidsTable } from "@/components/bids-table"
import { WatchlistGrid } from "@/components/watchlist-grid"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Calendar, Bell } from "lucide-react"

export default function DashboardPage() {
  const recentActivity = [
    {
      id: "1",
      type: "bid",
      message: "You placed a bid on Vintage Rolex Submariner",
      time: "2 hours ago",
    },
    {
      id: "2",
      type: "outbid",
      message: "You were outbid on Original Picasso Sketch",
      time: "4 hours ago",
    },
    {
      id: "3",
      type: "watch",
      message: "Added MacBook Pro M3 to watchlist",
      time: "1 day ago",
    },
    {
      id: "4",
      type: "win",
      message: "You won the auction for Vintage Guitar",
      time: "2 days ago",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="flex">
        <DashboardSidebar />

        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, John! Here's your auction activity.</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  Last 30 days
                </Button>
                <Button variant="outline" size="sm">
                  <Bell className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Stats Cards */}
            <DashboardStats />

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Bids and Activity */}
              <div className="lg:col-span-2 space-y-8">
                <BidsTable />

                {/* Recent Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivity.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                          <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-sm">{activity.message}</p>
                            <p className="text-xs text-muted-foreground">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Quick Actions */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full justify-start">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Browse Auctions
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Listing
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Bell className="h-4 w-4 mr-2" />
                      Notification Settings
                    </Button>
                  </CardContent>
                </Card>

                {/* Ending Soon */}
                <Card>
                  <CardHeader>
                    <CardTitle>Ending Soon</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-2 rounded bg-muted/30">
                        <div>
                          <p className="text-sm font-medium">Picasso Sketch</p>
                          <p className="text-xs text-muted-foreground">6h 15m left</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-primary">$89,500</p>
                          <p className="text-xs text-green-600">Winning</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-2 rounded bg-muted/30">
                        <div>
                          <p className="text-sm font-medium">Vintage Camera</p>
                          <p className="text-xs text-muted-foreground">12h 30m left</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold">$2,100</p>
                          <p className="text-xs text-red-600">Outbid</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Watchlist Preview */}
            <WatchlistGrid />
          </div>
        </main>
      </div>
    </div>
  )
}
