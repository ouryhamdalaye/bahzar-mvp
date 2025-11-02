import { Navbar } from "@/components/shared/navbar"
import { SearchBar } from "@/components/shared/search-bar"
import { CategoryGrid } from "@/components/shared/category-grid"
import { ListingCard } from "@/components/shared/listing-card"
import { Footer } from "@/components/shared/footer"

export default function HomePage() {
  // Mock data for featured listings
  const featuredListings = [
    {
      id: 1,
      title: "iPhone 12 Pro Max - 256GB - État impeccable",
      price: "8 500 000 GNF",
      location: "Conakry, Kaloum",
      rating: 4.5,
      image: "/products/iphon12promax.jpg",
    },
    {
      id: 2,
      title: "Sofa canapé 3 places - Tissu bleu foncé",
      price: "2 200 000 GNF",
      location: "Conakry, Matam",
      rating: 4.8,
      image: "/products/sofa.jpg",
    },
    {
      id: 3,
      title: "Ordinateur portable HP EliteBook - 8GB RAM",
      price: "5 000 000 GNF",
      location: "Conakry, Ratoma",
      rating: 4.2,
      image: "/products/ordihpelite.jpg",
    },
    {
      id: 4,
      title: "Vélo électrique - Chargeur inclus",
      price: "3 500 000 GNF",
      location: "Conakry, Dixinn",
      rating: 4.7,
      image: "/products/veloelect.webp",
    },
    {
      id: 5,
      title: "Réfrigérateur Samsung - 250L - Neuf",
      price: "4 800 000 GNF",
      location: "Conakry, Matoto",
      rating: 4.6,
      image: "/products/refrigerateurSamsung.jpeg",
    },
    {
      id: 6,
      title: "Ensemble de bijoux traditionnels en or",
      price: "1 200 000 GNF",
      location: "Conakry, Kaloum",
      rating: 4.9,
      image: "/products/bijoux.jpg",
    },
    {
      id: 7,
      title: "Télévision LED 55 pouces Smart TV",
      price: "6 500 000 GNF",
      location: "Conakry, Ratoma",
      rating: 4.4,
      image: "/products/tvledsmart.jpg",
    },
    {
      id: 8,
      title: "Machine à laver automatique - 8kg",
      price: "3 200 000 GNF",
      location: "Conakry, Dixinn",
      rating: 4.5,
      image: "/products/machineLaver.jpg",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      {/* Hero Section with Search */}
      <section className="bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-xl md:text-5xl font-bold mb-3 text-foreground">
              Trouvez tout ce que vous cherchez
            </h1>
            <p className="text-sm md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Votre marché local, votre communauté. Achetez et vendez directement, sans intermédiaires.
            </p>
          </div>
          <SearchBar />
        </div>
      </section>

      {/* Categories */}
      <CategoryGrid />

      {/* Featured Listings */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground">Annonces récentes</h2>
          <button className="text-primary font-medium hover:underline text-sm md:text-base">
            Voir tout
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featuredListings.map((listing) => (
            <ListingCard
              key={listing.id}
              title={listing.title}
              price={listing.price}
              location={listing.location}
              rating={listing.rating}
              image={listing.image}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}

