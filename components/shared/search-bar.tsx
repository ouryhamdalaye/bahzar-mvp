import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function SearchBar() {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="relative flex items-center bg-white rounded-full">
        <Search className="absolute left-3 h-5 w-5 text-muted-foreground pointer-events-none" />
        <Input
          type="search"
          placeholder="Rechercher un produit, une catégorie, une ville..."
          className="pl-10 pr-20 sm:pr-24 h-12 text-base md:h-14 md:text-lg rounded-full border-2 focus-visible:ring-2 focus-visible:ring-primary shadow-md"
        />
          <Button
          className="absolute right-1 h-10 px-4 md:px-6 rounded-full bg-primary hover:bg-primary/90 md:h-12 text-xs md:text-sm"
        >
          <span className="hidden sm:inline">Rechercher</span>
          <Search className="h-4 w-4 sm:hidden" />
        </Button>
      </div>
    </div>
  )
}

