import Image from "next/image"
import { Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center gap-2 mb-4">
          <div className="flex items-center gap-2 mb-1">
            <Image
              src="/logos/logo-color.png"
              alt="BahZar Shop"
              width={200}
              height={200}
              className="object-contain"
            />
          </div>
          <p className="text-lg text-muted-foreground">
            Votre marché local, votre communauté. Achetez et vendez directement, sans intermédiaires.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          
          <div>
            <h4 className="font-semibold mb-3 text-foreground">Acheter</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="cursor-pointer hover:text-foreground">Comment ça marche</li>
              <li className="cursor-pointer hover:text-foreground">Guide d&apos;achat</li>
              <li className="cursor-pointer hover:text-foreground">Sécurité</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3 text-foreground">Vendre</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="cursor-pointer hover:text-foreground">Créer une annonce</li>
              <li className="cursor-pointer hover:text-foreground">Tarifs</li>
              <li className="cursor-pointer hover:text-foreground">Conseils</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3 text-foreground">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="cursor-pointer hover:text-foreground">Aide</li>
              <li className="cursor-pointer hover:text-foreground">Contact</li>
              <li className="cursor-pointer hover:text-foreground">À propos</li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-border">
          <p className="text-xs text-muted-foreground text-center sm:text-left">
            © 2024 BahZar Shop. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            <Facebook className="h-5 w-5 text-muted-foreground cursor-pointer hover:text-foreground" />
            <Instagram className="h-5 w-5 text-muted-foreground cursor-pointer hover:text-foreground" />
            <Twitter className="h-5 w-5 text-muted-foreground cursor-pointer hover:text-foreground" />
          </div>
        </div>
      </div>
    </footer>
  )
}

