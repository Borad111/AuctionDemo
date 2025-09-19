"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { ImageGallery } from "@/components/image-gallery"
import { CountdownTimer } from "@/components/countdown-timer"
import { BidHistory } from "@/components/bid-history"
import { BiddingForm } from "@/components/bidding-form"
import { AuctionCard } from "@/components/auction-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Heart, Share2, Flag, Eye, MapPin, Truck, Shield, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AuctionDetailPage({ params }: { params: { id: string } }) {
  const [isWatching, setIsWatching] = useState(false)

  // Mock auction data - in a real app, this would be fetched based on params.id
  const auction = {
    id: params.id,
    title: "Vintage Rolex Submariner 1960s - Rare Collectible Watch",
    description: `This exceptional vintage Rolex Submariner from the 1960s represents one of the most sought-after timepieces in horological history. 

Features:
• Original dial and hands in excellent condition
• Automatic movement serviced and running perfectly
• Stainless steel case with minimal wear
• Original Rolex crown and crystal
• Water resistance tested and certified
• Comes with original box and papers
• Certificate of authenticity included

This particular model is highly coveted by collectors due to its pristine condition and complete documentation. The watch has been carefully maintained and shows minimal signs of wear consistent with its age.

Condition: Excellent (9/10)
Case Size: 40mm
Movement: Automatic
Water Resistance: 200m
Year: 1965-1967`,
    currentBid: 15750,
    minimumBid: 16000,
    reservePrice: 18000,
    reserveMet: false,
    startingBid: 12000,
    category: "Jewelry",
    condition: "Excellent",
    seller: "WatchCollector_Pro",
    sellerRating: 4.9,
    location: "New York, NY",
    shipping: "Free worldwide shipping",
    endTime: "2024-12-15T18:00:00Z",
    status: "active" as const,
    watchers: 47,
    images: [
      "/vintage-rolex-submariner-watch.jpg",
      "/rolex-watch-detail-face.jpg",
      "/rolex-watch-side-view.jpg",
      "/rolex-watch-back-case.jpg",
      "/rolex-watch-box-papers.jpg",
    ],
    bidHistory: [
      {
        id: "1",
        username: "TimeCollector88",
        amount: 15750,
        timestamp: "2024-12-10T14:30:00Z",
        isWinning: true,
      },
      {
        id: "2",
        username: "VintageWatchFan",
        amount: 15500,
        timestamp: "2024-12-10T14:15:00Z",
      },
      {
        id: "3",
        username: "HorologyExpert",
        amount: 15250,
        timestamp: "2024-12-10T13:45:00Z",
      },
      {
        id: "4",
        username: "WatchEnthusiast",
        amount: 15000,
        timestamp: "2024-12-10T13:20:00Z",
      },
      {
        id: "5",
        username: "CollectorPrime",
        amount: 14750,
        timestamp: "2024-12-10T12:55:00Z",
      },
    ],
  }

  const relatedAuctions = [
    {
      id: "2",
      title: "Omega Speedmaster Professional",
      currentBid: 3250,
      timeLeft: "1d 12h 30m",
      imageUrl: "/omega-speedmaster-watch.jpg",
      category: "Jewelry",
      watchers: 23,
      status: "active" as const,
    },
    {
      id: "3",
      title: "Patek Philippe Calatrava",
      currentBid: 28500,
      timeLeft: "3d 8h 15m",
      imageUrl: "/patek-philippe-calatrava.jpg",
      category: "Jewelry",
      watchers: 89,
      status: "active" as const,
    },
    {
      id: "4",
      title: "Tudor Black Bay Heritage",
      currentBid: 2150,
      timeLeft: "5d 14h 45m",
      imageUrl: "/tudor-black-bay-watch.jpg",
      category: "Jewelry",
      watchers: 34,
      status: "active" as const,
    },
  ]

  const handlePlaceBid = async (amount: number) => {
    // Mock bid placement - in a real app, this would call an API
    console.log(`Placing bid of $${amount}`)
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }

  const handleToggleWatch = () => {
    setIsWatching(!isWatching)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container px-4 py-8 mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/auctions" className="hover:text-foreground flex items-center gap-1">
            <ArrowLeft className="h-4 w-4" />
            Back to Auctions
          </Link>
          <span>/</span>
          <span>{auction.category}</span>
          <span>/</span>
          <span className="text-foreground">{auction.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images */}
          <div className="lg:col-span-2">
            <ImageGallery images={auction.images} title={auction.title} />
          </div>

          {/* Right Column - Auction Info */}
          <div className="space-y-6">
            {/* Title and Actions */}
            <div>
              <div className="flex items-start justify-between mb-2">
                <h1 className="text-2xl font-bold text-balance">{auction.title}</h1>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleToggleWatch}
                    className={isWatching ? "text-red-500 border-red-200" : ""}
                  >
                    <Heart className={`h-4 w-4 ${isWatching ? "fill-current" : ""}`} />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Share2 className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Flag className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{auction.watchers} watching</span>
                </div>
                <Badge variant="secondary">{auction.condition}</Badge>
                <Badge variant={auction.status === "active" ? "default" : "secondary"}>
                  {auction.status === "active" ? "Active" : "Ended"}
                </Badge>
              </div>
            </div>

            {/* Countdown Timer */}
            <CountdownTimer endTime={auction.endTime} status={auction.status} />

            {/* Bidding Form */}
            <BiddingForm
              currentBid={auction.currentBid}
              minimumBid={auction.minimumBid}
              reservePrice={auction.reservePrice}
              reserveMet={auction.reserveMet}
              auctionStatus={auction.status}
              onPlaceBid={handlePlaceBid}
            />

            {/* Seller Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Seller Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Seller</span>
                  <span className="font-medium">{auction.seller}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Rating</span>
                  <div className="flex items-center gap-1">
                    <span className="font-medium">{auction.sellerRating}</span>
                    <span className="text-yellow-500">★★★★★</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Location</span>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span className="text-sm">{auction.location}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Shipping</span>
                  <div className="flex items-center gap-1">
                    <Truck className="h-3 w-3" />
                    <span className="text-sm">{auction.shipping}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Trust Indicators */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-center gap-6 text-sm">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Shield className="h-4 w-4" />
                    <span>Buyer Protection</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Shield className="h-4 w-4" />
                    <span>Secure Payment</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Description and Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none">
                  {auction.description.split("\n").map((paragraph, index) => (
                    <p key={index} className="mb-4 last:mb-0 text-sm leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Auction Details */}
            <Card>
              <CardHeader>
                <CardTitle>Auction Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Starting Bid</span>
                    <span>${auction.startingBid.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Current Bid</span>
                    <span className="font-semibold">${auction.currentBid.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Reserve Price</span>
                    <span>{auction.reserveMet ? "Met" : `$${auction.reservePrice?.toLocaleString()}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Bids</span>
                    <span>{auction.bidHistory.length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bid History */}
          <div>
            <BidHistory bids={auction.bidHistory} currentBid={auction.currentBid} />
          </div>
        </div>

        {/* Related Auctions */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Related Auctions</h2>
            <Button variant="outline" asChild>
              <Link href="/auctions?category=Jewelry">View All Watches</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedAuctions.map((auction) => (
              <AuctionCard key={auction.id} {...auction} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
