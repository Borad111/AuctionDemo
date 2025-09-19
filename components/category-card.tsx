import { Card, CardContent } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface CategoryCardProps {
  name: string
  icon: LucideIcon
  count: number
  href: string
}

export function CategoryCard({ name, icon: Icon, count, href }: CategoryCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-primary/50">
      <CardContent className="flex flex-col items-center justify-center p-6 text-center">
        <div className="mb-4 p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
          <Icon className="h-8 w-8 text-primary" />
        </div>
        <h3 className="font-semibold text-lg mb-1">{name}</h3>
        <p className="text-sm text-muted-foreground">{count} auctions</p>
      </CardContent>
    </Card>
  )
}
