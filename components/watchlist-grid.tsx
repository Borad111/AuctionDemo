import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AuctionCard } from "@/components/auction-card"

export function WatchlistGrid() {
  const watchlistItems = [
    {
      id: "1",
      title: "Vintage Rolex Submariner 1960s",
      currentBid: 15750,
      timeLeft: "2d 14h 32m",
      imageUrl: "/vintage-rolex-submariner-watch.jpg",
      category: "Jewelry",
      watchers: 47,
      status: "active" as const,
    },
    {
      id: "2",
      title: "Original Picasso Sketch 1952",
      currentBid: 89500,
      timeLeft: "6h 15m",
      imageUrl: "/picasso-sketch-artwork.jpg",
      category: "Art",
      watchers: 156,
      status: "ending-soon" as const,
    },
    {
      id: "3",
      title: "1967 Ford Mustang Fastback",
      currentBid: 42300,
      timeLeft: "4d 8h 45m",
      imageUrl: "/1967-ford-mustang-fastback-classic-car.jpg",
      category: "Vehicles",
      watchers: 89,
      status: "active" as const,
    },
    {
      id: "4",
      title: "Rare Pokemon Card Collection",
      currentBid: 3250,
      timeLeft: "1d 22h 10m",
      imageUrl: "/rare-pokemon-trading-cards-collection.jpg",
      category: "Collectibles",
      watchers: 234,
      status: "active" as const,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Watchlist</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {watchlistItems.map((item) => (
            <AuctionCard key={item.id} {...item} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
