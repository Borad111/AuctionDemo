import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ExternalLink, Clock } from "lucide-react"
import Link from "next/link"

interface Bid {
  id: string
  auctionTitle: string
  auctionId: string
  bidAmount: number
  currentBid: number
  status: "winning" | "outbid" | "ended-won" | "ended-lost"
  timeLeft: string
  bidDate: string
}

const mockBids: Bid[] = [
  {
    id: "1",
    auctionTitle: "Vintage Rolex Submariner 1960s",
    auctionId: "1",
    bidAmount: 15750,
    currentBid: 16200,
    status: "outbid",
    timeLeft: "2d 14h 32m",
    bidDate: "2024-12-10",
  },
  {
    id: "2",
    auctionTitle: "Original Picasso Sketch 1952",
    auctionId: "2",
    bidAmount: 89500,
    currentBid: 89500,
    status: "winning",
    timeLeft: "6h 15m",
    bidDate: "2024-12-11",
  },
  {
    id: "3",
    auctionTitle: "MacBook Pro M3 Max 16-inch",
    auctionId: "5",
    bidAmount: 2850,
    currentBid: 2850,
    status: "winning",
    timeLeft: "3d 5h 20m",
    bidDate: "2024-12-09",
  },
]

export function BidsTable() {
  const getStatusBadge = (status: Bid["status"]) => {
    switch (status) {
      case "winning":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Winning</Badge>
      case "outbid":
        return <Badge variant="destructive">Outbid</Badge>
      case "ended-won":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Won</Badge>
      case "ended-lost":
        return <Badge variant="secondary">Lost</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Active Bids</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Auction</TableHead>
              <TableHead>My Bid</TableHead>
              <TableHead>Current Bid</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Time Left</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockBids.map((bid) => (
              <TableRow key={bid.id}>
                <TableCell>
                  <div>
                    <div className="font-medium">{bid.auctionTitle}</div>
                    <div className="text-sm text-muted-foreground">Bid on {bid.bidDate}</div>
                  </div>
                </TableCell>
                <TableCell className="font-medium">${bid.bidAmount.toLocaleString()}</TableCell>
                <TableCell>${bid.currentBid.toLocaleString()}</TableCell>
                <TableCell>{getStatusBadge(bid.status)}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {bid.timeLeft}
                  </div>
                </TableCell>
                <TableCell>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/auctions/${bid.auctionId}`}>
                      <ExternalLink className="h-3 w-3 mr-1" />
                      View
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
