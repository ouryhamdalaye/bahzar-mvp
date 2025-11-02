"use client"

import Image from "next/image"
import { Menu, Bell, MessageCircle, User } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Image
              src="/logos/logo-color.png"
              alt="BahZar Shop"
              width={100}
              height={100}
              className="object-contain"
            />
            <span className="font-bold text-xl text-foreground hidden sm:inline">
              BahZar
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" className="font-medium">
              Vendre
            </Button>
            <Button variant="ghost" className="font-medium">
              Mes annonces
            </Button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <MessageCircle className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="sm:hidden">
              <Menu className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" className="sm:flex hidden sm:flex-row sm:gap-2 sm:px-4 sm:size-auto">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Mon compte</span>
            </Button>
            <Button variant="outline" size="icon" className="sm:hidden">
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

