"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { storageService } from "@/lib/storage"
import { authService } from "@/lib/auth"
import type { Order } from "@/lib/mock-data"
import { Clock, DollarSign, Package, RotateCcw } from "lucide-react"

export function OrderHistory() {
  const [orders, setOrders] = useState<Order[]>([])
  const currentUser = authService.getCurrentUser()

  useEffect(() => {
    const allOrders = storageService.getOrders()
    const userOrders = allOrders.filter((order) => order.userId === currentUser?.id)
    // Sort by creation date, newest first
    userOrders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    setOrders(userOrders)
  }, [currentUser])

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "preparing":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "ready":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "completed":
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
      case "cancelled":
        return "bg-red-500/10 text-red-500 border-red-500/20"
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
      case "completed":
        return "Completado"
      case "cancelled":
        return "Cancelado"
      default:
        return status
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const reorderItems = (order: Order) => {
    const cart = storageService.getCart()

    // Add items from the order to cart
    order.items.forEach((item) => {
      const existingItem = cart.find((cartItem) => cartItem.productId === item.productId)
      if (existingItem) {
        existingItem.quantity += item.quantity
      } else {
        cart.push({
          productId: item.productId,
          quantity: item.quantity,
          notes: item.notes,
        })
      }
    })

    storageService.saveCart(cart)
    alert('Productos agregados al carrito. Ve a la pestaña "Carrito" para continuar.')
  }

  if (orders.length === 0) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No tienes pedidos aún</h3>
            <p className="text-muted-foreground">Cuando realices tu primer pedido, aparecerá aquí</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Historial de Pedidos</h2>
        <p className="text-muted-foreground">Revisa todos tus pedidos anteriores</p>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <Card key={order.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CardTitle className="text-lg">{order.id}</CardTitle>
                  <Badge className={getStatusColor(order.status)}>{getStatusText(order.status)}</Badge>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">{formatDate(order.createdAt)}</div>
                  <div className="text-sm text-muted-foreground">Recojo: {order.pickupTime}</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Order Items */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Productos:</h4>
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center text-sm bg-muted/50 p-2 rounded">
                    <div>
                      <span className="font-medium">
                        {item.quantity}x {item.productName}
                      </span>
                      {item.notes && <div className="text-xs text-muted-foreground mt-1">Nota: {item.notes}</div>}
                    </div>
                    <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Order Summary and Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <span className="font-semibold">Total: ${order.total.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{order.items.length} productos</span>
                  </div>
                </div>

                {order.status === "completed" && (
                  <Button variant="outline" size="sm" onClick={() => reorderItems(order)}>
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Pedir de Nuevo
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
