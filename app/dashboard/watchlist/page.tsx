import { Navigation } from "@/components/navigation"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { WatchlistGrid } from "@/components/watchlist-grid"

export default function WatchlistPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="flex">
        <DashboardSidebar />

        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <div>
              <h1 className="text-3xl font-bold">My Watchlist</h1>
              <p className="text-muted-foreground">Items you're keeping an eye on</p>
            </div>

            <WatchlistGrid />
          </div>
        </main>
      </div>
    </div>
  )
}
