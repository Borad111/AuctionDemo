import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download, ExternalLink } from "lucide-react"

interface Transaction {
  id: string
  item: string
  amount: number
  status: "pending" | "success" | "failed"
  date: string
  type: "purchase" | "sale" | "refund"
}

const mockTransactions: Transaction[] = [
  {
    id: "1",
    item: "Vintage Gibson Les Paul Guitar",
    amount: 8750,
    status: "success",
    date: "2024-12-08",
    type: "purchase",
  },
  {
    id: "2",
    item: "Olympic Gold Medal Replica",
    amount: 1250,
    status: "pending",
    date: "2024-12-10",
    type: "purchase",
  },
  {
    id: "3",
    item: "Antique Vase Collection",
    amount: 3200,
    status: "success",
    date: "2024-12-05",
    type: "sale",
  },
  {
    id: "4",
    item: "Damaged Electronics Lot",
    amount: 450,
    status: "failed",
    date: "2024-12-03",
    type: "purchase",
  },
  {
    id: "5",
    item: "Vintage Camera Equipment",
    amount: 2100,
    status: "success",
    date: "2024-11-28",
    type: "purchase",
  },
]

export function TransactionsTable() {
  const getStatusBadge = (status: Transaction["status"]) => {
    switch (status) {
      case "success":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Success</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getTypeColor = (type: Transaction["type"]) => {
    switch (type) {
      case "purchase":
        return "text-red-600"
      case "sale":
        return "text-green-600"
      case "refund":
        return "text-blue-600"
      default:
        return "text-foreground"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockTransactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell>
                  <div className="font-medium">{transaction.item}</div>
                </TableCell>
                <TableCell>
                  <span className={`capitalize ${getTypeColor(transaction.type)}`}>{transaction.type}</span>
                </TableCell>
                <TableCell className={`font-medium ${getTypeColor(transaction.type)}`}>
                  {transaction.type === "sale" ? "+" : "-"}${transaction.amount.toLocaleString()}
                </TableCell>
                <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                <TableCell>{transaction.date}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <ExternalLink className="h-3 w-3 mr-1" />
                      View
                    </Button>
                    {transaction.status === "success" && (
                      <Button variant="outline" size="sm">
                        <Download className="h-3 w-3 mr-1" />
                        Receipt
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
