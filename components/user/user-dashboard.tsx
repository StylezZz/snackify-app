"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { storageService } from "@/lib/storage"
import { authService } from "@/lib/auth"
import type { Order, Product } from "@/lib/mock-data"
import { ShoppingCart, Clock, CheckCircle, Coffee } from "lucide-react"
import { MenuBrowser } from "./menu-browser"
import { OrderHistory } from "./order-history"
import { ShoppingCartComponent } from "./shopping-cart"

export function UserDashboard() {
  const [orders, setOrders] = useState<Order[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<{ productId: string; quantity: number; notes?: string }[]>([])
  const [cartRefreshTrigger, setCartRefreshTrigger] = useState(0) // Added refresh trigger
  const currentUser = authService.getCurrentUser()

  useEffect(() => {
    console.log("[v0] UserDashboard mounted, loading initial data")
    setOrders(storageService.getOrders())
    setProducts(storageService.getProducts())
    setCart(storageService.getCart())
  }, [])

  const userOrders = orders.filter((order) => order.userId === currentUser?.id)
  const activeOrders = userOrders.filter(
    (order) => order.status === "pending" || order.status === "preparing" || order.status === "ready",
  )

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId)
    return sum + (product ? product.price * item.quantity : 0)
  }, 0)

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "preparing":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "ready":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const getStatusText = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return "Pendiente"
      case "preparing":
        return "Preparando"
      case "ready":
        return "Listo para recoger"
      default:
        return status
    }
  }

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const handleCartUpdate = () => {
    console.log("[v0] Cart update triggered")
    const updatedCart = storageService.getCart()
    console.log("[v0] Updated cart from storage:", updatedCart)
    setCart(updatedCart)
    setCartRefreshTrigger((prev) => prev + 1)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">¡Hola, {currentUser?.name}!</h1>
          <p className="text-muted-foreground">Bienvenido a CafeteriaUni - Ordena tu comida favorita</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="p-3 bg-primary/10 rounded-full">
            <Coffee className="h-6 w-6 text-primary" />
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pedidos Activos</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeOrders.length}</div>
            <p className="text-xs text-muted-foreground mt-1">En proceso</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Carrito</CardTitle>
            <ShoppingCart className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{cartItemsCount}</div>
            <p className="text-xs text-muted-foreground mt-1">${cartTotal.toFixed(2)} total</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pedidos Totales</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userOrders.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Histórico</p>
          </CardContent>
        </Card>
      </div>

      {/* Active Orders */}
      {activeOrders.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Pedidos Activos
            </CardTitle>
            <CardDescription>Sigue el estado de tus pedidos en tiempo real</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div>
                    <h4 className="font-semibold">{order.id}</h4>
                    <p className="text-sm text-muted-foreground">
                      {order.items.length} productos • ${order.total.toFixed(2)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-medium">Recojo: {order.pickupTime}</p>
                    <p className="text-xs text-muted-foreground">Estimado: {formatTime(order.estimatedReady)}</p>
                  </div>
                  <Badge className={getStatusColor(order.status)}>{getStatusText(order.status)}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Main Tabs */}
      <Tabs defaultValue="menu" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="menu">Menú</TabsTrigger>
          <TabsTrigger value="cart">Carrito {cartItemsCount > 0 && `(${cartItemsCount})`}</TabsTrigger>
          <TabsTrigger value="history">Historial</TabsTrigger>
        </TabsList>

        <TabsContent value="menu">
          <MenuBrowser onCartUpdate={handleCartUpdate} />
        </TabsContent>

        <TabsContent value="cart">
          <ShoppingCartComponent onCartUpdate={handleCartUpdate} refreshTrigger={cartRefreshTrigger} />
        </TabsContent>

        <TabsContent value="history">
          <OrderHistory />
        </TabsContent>
      </Tabs>
    </div>
  )
}
