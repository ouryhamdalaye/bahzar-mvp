import { 
  Smartphone, 
  Laptop, 
  Home, 
  Shirt, 
  Car, 
  UtensilsCrossed, 
  Dumbbell,
  Baby,
  BookOpen,
  Sparkles
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const categories = [
  { icon: Smartphone, label: "Téléphones", color: "bg-blue-100 text-blue-600" },
  { icon: Laptop, label: "Informatique", color: "bg-purple-100 text-purple-600" },
  { icon: Home, label: "Maison & Jardin", color: "bg-green-100 text-green-600" },
  { icon: Shirt, label: "Mode & Accessoires", color: "bg-pink-100 text-pink-600" },
  { icon: Car, label: "Véhicules", color: "bg-red-100 text-red-600" },
  { icon: UtensilsCrossed, label: "Électroménager", color: "bg-orange-100 text-orange-600" },
  { icon: Dumbbell, label: "Sport & Loisirs", color: "bg-yellow-100 text-yellow-600" },
  { icon: Baby, label: "Enfants & Bébés", color: "bg-cyan-100 text-cyan-600" },
  { icon: BookOpen, label: "Livres & Études", color: "bg-indigo-100 text-indigo-600" },
  { icon: Sparkles, label: "Autres", color: "bg-gray-100 text-gray-600" },
]

export function CategoryGrid() {
  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-xl font-bold mb-4 text-foreground">Catégories populaires</h2>
      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3">
        {categories.map((category, index) => {
          const Icon = category.icon
          return (
            <Card 
              key={index}
              className="cursor-pointer hover:shadow-md transition-shadow border-0 shadow-sm"
            >
              <CardContent className="p-3 sm:p-4 flex flex-col items-center justify-center gap-2 min-h-[80px]">
                <div className={`${category.color} rounded-full p-3`}>
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <span className="text-xs sm:text-sm text-center font-medium text-foreground leading-tight">
                  {category.label}
                </span>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

