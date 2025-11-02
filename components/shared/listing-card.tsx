import Image from "next/image"
import { MapPin, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface ListingCardProps {
  title: string
  price: string
  location: string
  image?: string
  rating?: number
}

export function ListingCard({ title, price, location, image, rating }: ListingCardProps) {
  return (
    <Card className="cursor-pointer hover:shadow-lg transition-shadow overflow-hidden border">
      <div className="relative w-full aspect-square bg-muted">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
            <span className="text-muted-foreground text-sm">Aucune image</span>
          </div>
        )}
      </div>
      <CardContent className="p-3">
        <h3 className="font-semibold text-sm mb-1 line-clamp-2 text-foreground">{title}</h3>
        <p className="text-lg font-bold text-primary mb-2">{price}</p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          <span className="flex-1 truncate">{location}</span>
          {rating && (
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span>{rating}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

