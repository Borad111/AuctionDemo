import { Navigation } from "@/components/navigation"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { BidsTable } from "@/components/bids-table"

export default function BidsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="flex">
        <DashboardSidebar />

        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <div>
              <h1 className="text-3xl font-bold">My Bids</h1>
              <p className="text-muted-foreground">Track all your active and past bids</p>
            </div>

            <BidsTable />
          </div>
        </main>
      </div>
    </div>
  )
}
