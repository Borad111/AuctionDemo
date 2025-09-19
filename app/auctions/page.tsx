"use client"

import { useState, useMemo } from "react"
import { Navigation } from "@/components/navigation"
import { AuctionCard } from "@/components/auction-card"
import { AuctionFilters } from "@/components/auction-filters"
import { AuctionSearch } from "@/components/auction-search"
import { AuctionPagination } from "@/components/auction-pagination"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent } from "@/components/ui/sheet"

interface FilterState {
  categories: string[]
  priceRange: [number, number]
  status: string[]
}

export default function AuctionsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("ending-soon")
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(24)
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: [0, 100000],
    status: [],
  })

  // Mock auction data - in a real app, this would come from an API
  const allAuctions = [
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
      category: "Art & Antiques",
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
    {
      id: "5",
      title: "MacBook Pro M3 Max 16-inch",
      currentBid: 2850,
      timeLeft: "3d 5h 20m",
      imageUrl: "/macbook-pro-m3-max-laptop.jpg",
      category: "Electronics",
      watchers: 78,
      status: "active" as const,
    },
    {
      id: "6",
      title: "Designer Hermès Birkin Bag",
      currentBid: 12500,
      timeLeft: "12h 45m",
      imageUrl: "/hermes-birkin-luxury-handbag.jpg",
      category: "Fashion",
      watchers: 203,
      status: "ending-soon" as const,
    },
    {
      id: "7",
      title: "Vintage Gibson Les Paul Guitar",
      currentBid: 8750,
      timeLeft: "5d 12h 30m",
      imageUrl: "/vintage-gibson-les-paul-guitar.jpg",
      category: "Music",
      watchers: 145,
      status: "active" as const,
    },
    {
      id: "8",
      title: "Olympic Gold Medal Replica",
      currentBid: 1250,
      timeLeft: "2d 18h 15m",
      imageUrl: "/olympic-gold-medal-replica.jpg",
      category: "Sports",
      watchers: 67,
      status: "active" as const,
    },
    // Add more mock auctions to demonstrate pagination
    ...Array.from({ length: 40 }, (_, i) => ({
      id: `${i + 9}`,
      title: `Auction Item ${i + 9}`,
      currentBid: Math.floor(Math.random() * 50000) + 100,
      timeLeft: `${Math.floor(Math.random() * 7)}d ${Math.floor(Math.random() * 24)}h ${Math.floor(Math.random() * 60)}m`,
      imageUrl: "/auction-item.png",
      category: ["Art & Antiques", "Vehicles", "Jewelry", "Electronics", "Fashion", "Sports", "Music", "Collectibles"][
        Math.floor(Math.random() * 8)
      ],
      watchers: Math.floor(Math.random() * 200) + 10,
      status: ["active", "ending-soon"][Math.floor(Math.random() * 2)] as "active" | "ending-soon",
    })),
  ]

  // Filter and sort auctions
  const filteredAuctions = useMemo(() => {
    let filtered = [...allAuctions]

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (auction) =>
          auction.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          auction.category.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Apply category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter((auction) => filters.categories.includes(auction.category))
    }

    // Apply price range filter
    filtered = filtered.filter(
      (auction) => auction.currentBid >= filters.priceRange[0] && auction.currentBid <= filters.priceRange[1],
    )

    // Apply status filter
    if (filters.status.length > 0) {
      filtered = filtered.filter((auction) => {
        const statusMap = {
          Active: "active",
          "Ending Soon": "ending-soon",
        }
        return filters.status.some((status) => statusMap[status as keyof typeof statusMap] === auction.status)
      })
    }

    // Apply sorting
    switch (sortBy) {
      case "ending-soon":
        filtered.sort((a, b) => {
          if (a.status === "ending-soon" && b.status !== "ending-soon") return -1
          if (b.status === "ending-soon" && a.status !== "ending-soon") return 1
          return 0
        })
        break
      case "price-low":
        filtered.sort((a, b) => a.currentBid - b.currentBid)
        break
      case "price-high":
        filtered.sort((a, b) => b.currentBid - a.currentBid)
        break
      case "most-watched":
        filtered.sort((a, b) => b.watchers - a.watchers)
        break
      default:
        break
    }

    return filtered
  }, [searchQuery, filters, sortBy])

  // Pagination
  const totalPages = Math.ceil(filteredAuctions.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedAuctions = filteredAuctions.slice(startIndex, startIndex + itemsPerPage)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleItemsPerPageChange = (items: number) => {
    setItemsPerPage(items)
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container px-4 py-8 mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Live Auctions</h1>
          <p className="text-muted-foreground">Discover amazing deals on unique items from trusted sellers</p>
        </div>

        {/* Search and Sort */}
        <div className="mb-6">
          <AuctionSearch
            searchQuery={searchQuery}
            sortBy={sortBy}
            onSearchChange={setSearchQuery}
            onSortChange={setSortBy}
            onToggleFilters={() => setShowMobileFilters(true)}
            showFilters={showMobileFilters}
          />
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <AuctionFilters filters={filters} onFiltersChange={setFilters} />
          </aside>

          {/* Mobile Filters Sheet */}
          <Sheet open={showMobileFilters} onOpenChange={setShowMobileFilters}>
            <SheetContent side="left" className="w-80 overflow-y-auto">
              <AuctionFilters filters={filters} onFiltersChange={setFilters} />
            </SheetContent>
          </Sheet>

          {/* Main Content */}
          <main className="flex-1">
            {/* Results Summary */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">{filteredAuctions.length} auctions found</p>
            </div>

            {/* Auction Grid */}
            {paginatedAuctions.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
                {paginatedAuctions.map((auction) => (
                  <AuctionCard key={auction.id} {...auction} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No auctions found matching your criteria</p>
                <Button
                  onClick={() => {
                    setSearchQuery("")
                    setFilters({
                      categories: [],
                      priceRange: [0, 100000],
                      status: [],
                    })
                  }}
                >
                  Clear All Filters
                </Button>
              </div>
            )}

            {/* Pagination */}
            {filteredAuctions.length > 0 && (
              <AuctionPagination
                currentPage={currentPage}
                totalPages={totalPages}
                itemsPerPage={itemsPerPage}
                totalItems={filteredAuctions.length}
                onPageChange={handlePageChange}
                onItemsPerPageChange={handleItemsPerPageChange}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
