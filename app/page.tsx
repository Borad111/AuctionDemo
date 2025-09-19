import { Navigation } from "@/components/navigation"
import { AuctionCard } from "@/components/auction-card"
import { CategoryCard } from "@/components/category-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Car, Palette, Gem, Home, Laptop, Music, Shirt, Trophy, ArrowRight, Users, Shield, Clock } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const featuredAuctions = [
    {
      id: "1",
      title: "Vintage Rolex Submariner 1960s",
      currentBid: 15750,
      timeLeft: "2d 14h 32m",
      imageUrl: "/vintage-rolex-submariner-watch.jpg",
      category: "Watches",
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

  const categories = [
    { name: "Vehicles", icon: Car, count: 1247, href: "/categories/vehicles" },
    { name: "Art & Antiques", icon: Palette, count: 892, href: "/categories/art" },
    { name: "Jewelry", icon: Gem, count: 634, href: "/categories/jewelry" },
    { name: "Real Estate", icon: Home, count: 156, href: "/categories/real-estate" },
    { name: "Electronics", icon: Laptop, count: 2341, href: "/categories/electronics" },
    { name: "Music", icon: Music, count: 567, href: "/categories/music" },
    { name: "Fashion", icon: Shirt, count: 1089, href: "/categories/fashion" },
    { name: "Sports", icon: Trophy, count: 445, href: "/categories/sports" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 lg:py-32">
        <div className="container px-4 mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-balance mb-6">
            Bid Smarter, <span className="text-primary">Win Bigger!</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Discover unique treasures, rare collectibles, and exclusive items in our premium online auction marketplace.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="text-lg px-8 !bg-primary !text-primary-foreground !opacity-100 relative z-10"
              asChild
            >
              <Link href="/auctions">
                Start Bidding
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 bg-background/80 backdrop-blur-sm border-2 hover:bg-background/90"
              asChild
            >
              <Link href="/categories">Browse Categories</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 border-b">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Users className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-2">500K+</h3>
              <p className="text-muted-foreground">Active Bidders</p>
            </div>
            <div className="flex flex-col items-center">
              <Shield className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-2">100%</h3>
              <p className="text-muted-foreground">Secure Transactions</p>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-2">24/7</h3>
              <p className="text-muted-foreground">Live Auctions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Auctions */}
      <section className="py-16">
        <div className="container px-4 mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Auctions</h2>
              <p className="text-muted-foreground">Don't miss these premium items ending soon</p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/auctions">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredAuctions.map((auction) => (
              <AuctionCard key={auction.id} {...auction} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Browse Categories</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our diverse range of auction categories and find exactly what you're looking for
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link key={category.name} href={category.href}>
                <CategoryCard {...category} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container px-4 mx-auto">
          <Card className="bg-gradient-to-r from-primary/10 via-background to-accent/10 border-primary/20">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Start Bidding?</h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join thousands of successful bidders and discover amazing deals on unique items every day.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/register">Create Account</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/auctions">Browse Auctions</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 border-t py-12">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Gem className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold">BidMaster</span>
              </div>
              <p className="text-muted-foreground text-sm">
                The premier destination for online auctions. Bid with confidence on authentic, high-quality items.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/auctions" className="text-muted-foreground hover:text-foreground">
                    Live Auctions
                  </Link>
                </li>
                <li>
                  <Link href="/categories" className="text-muted-foreground hover:text-foreground">
                    Categories
                  </Link>
                </li>
                <li>
                  <Link href="/how-it-works" className="text-muted-foreground hover:text-foreground">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link href="/sell" className="text-muted-foreground hover:text-foreground">
                    Sell Items
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/help" className="text-muted-foreground hover:text-foreground">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-muted-foreground hover:text-foreground">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-muted-foreground hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Connect</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    Facebook
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    Twitter
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    Instagram
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    LinkedIn
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 BidMaster. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
