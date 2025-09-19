import { Navigation } from "@/components/navigation"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { TransactionsTable } from "@/components/transactions-table"

export default function TransactionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="flex">
        <DashboardSidebar />

        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <div>
              <h1 className="text-3xl font-bold">Transactions</h1>
              <p className="text-muted-foreground">Your complete transaction history</p>
            </div>

            <TransactionsTable />
          </div>
        </main>
      </div>
    </div>
  )
}
