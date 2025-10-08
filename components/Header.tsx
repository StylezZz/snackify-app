"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { authService } from "@/lib/auth"
import { storageService } from "@/lib/storage"
import { Coffee, LogOut, User, ShoppingCart } from "lucide-react"
import { useState, useEffect } from "react"

interface HeaderProps {
  onLogout: () => void
}

export function Header({ onLogout }: HeaderProps) {
  const [cartCount, setCartCount] = useState(0)
  const currentUser = authService.getCurrentUser()

  useEffect(() => {
    const updateCartCount = () => {
      const cart = storageService.getCart()
      const count = cart.reduce((sum, item) => sum + item.quantity, 0)
      setCartCount(count)
    }

    updateCartCount()

    // Update cart count every second to keep it in sync
    const interval = setInterval(updateCartCount, 1000)

    return () => clearInterval(interval)
  }, [])

  const handleLogout = () => {
    authService.logout()
    onLogout()
  }

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Coffee className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold">CafeteriaUni</h1>
              <p className="text-xs text-muted-foreground">
                {currentUser?.role === "admin" ? "Panel Administrativo" : "Sistema de Pedidos"}
              </p>
            </div>
          </div>

          {/* User Info and Actions */}
          <div className="flex items-center gap-4">
            {/* Cart indicator for users */}
            {currentUser?.role === "user" && cartCount > 0 && (
              <div className="flex items-center gap-2">
                <div className="relative">
                  <ShoppingCart className="h-5 w-5 text-muted-foreground" />
                  <Badge
                    variant="destructive"
                    className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  >
                    {cartCount}
                  </Badge>
                </div>
              </div>
            )}

            {/* User info */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-primary" />
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">{currentUser?.name}</div>
                  <div className="text-xs text-muted-foreground capitalize">
                    {currentUser?.role === "admin" ? "Administrador" : "Usuario"}
                  </div>
                </div>
              </div>

              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Salir
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
