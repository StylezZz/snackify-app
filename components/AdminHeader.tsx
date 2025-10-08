"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/AuthContext"
import { useCart } from "@/contexts/CartContext"
import { Coffee, LogOut, User, ShoppingCart } from "lucide-react"

export default function Header() {
  const { user, logout } = useAuth()
  const { getCartItemsCount } = useCart()
  const cartCount = getCartItemsCount()

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Coffee className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold">CafeteriaUni</h1>
              <p className="text-xs text-muted-foreground">
                {user?.role === "admin" ? "Panel Administrativo" : "Sistema de Pedidos"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {user?.role === "user" && cartCount > 0 && (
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

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-primary" />
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">{user?.name}</div>
                  <div className="text-xs text-muted-foreground capitalize">
                    {user?.role === "admin" ? "Administrador" : "Usuario"}
                  </div>
                </div>
              </div>

              <Button variant="outline" size="sm" onClick={logout}>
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