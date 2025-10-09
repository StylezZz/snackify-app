"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { storageService } from "@/lib/storage"
import { authService } from "@/lib/auth"
import type { Product, Order, OrderItem, OrderConfig, PaymentData } from "@/lib/mock-data"
import { ShoppingCart, Plus, Minus, Trash2, Clock, CreditCard } from "lucide-react"
import { PaymentGateway } from "@/components/payment-gateway"
import { OrderQRDisplay } from "@/components/order-qr-display"
import { OrderConfiguration } from "@/components/order-configuration"

interface ShoppingCartProps {
  onCartUpdate: () => void
  refreshTrigger?: number
}

export function ShoppingCartComponent({ onCartUpdate, refreshTrigger }: ShoppingCartProps) {
  const [cart, setCart] = useState<{ productId: string; quantity: number; notes?: string }[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [showPaymentGateway, setShowPaymentGateway] = useState(false)
  const [showOrderQR, setShowOrderQR] = useState(false)
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null)
  const [pickupTime, setPickupTime] = useState("")
  const [orderNotes, setOrderNotes] = useState("")
  const [showOrderConfig, setShowOrderConfig] = useState(false)
  const [orderConfig, setOrderConfig] = useState<OrderConfig | null>(null)

  useEffect(() => {
    setCart(storageService.getCart())
    setProducts(storageService.getProducts())
  }, [])

  useEffect(() => {
    if (refreshTrigger) {
      setCart(storageService.getCart())
    }
  }, [refreshTrigger])

  const updateQuantity = (productId: string, newQuantity: number) => {
    const updatedCart = cart
      .map((item) => (item.productId === productId ? { ...item, quantity: Math.max(0, newQuantity) } : item))
      .filter((item) => item.quantity > 0)

    setCart(updatedCart)
    storageService.saveCart(updatedCart)
    onCartUpdate()
  }

  const removeFromCart = (productId: string) => {
    const updatedCart = cart.filter((item) => item.productId !== productId)
    setCart(updatedCart)
    storageService.saveCart(updatedCart)
    onCartUpdate()
  }

  const updateNotes = (productId: string, notes: string) => {
    const updatedCart = cart.map((item) => (item.productId === productId ? { ...item, notes } : item))
    setCart(updatedCart)
    storageService.saveCart(updatedCart)
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const product = products.find((p) => p.id === item.productId)
      return total + (product ? product.price * item.quantity : 0)
    }, 0)
  }

  const getEstimatedTime = () => {
    const maxTime = cart.reduce((max, item) => {
      const product = products.find((p) => p.id === item.productId)
      return Math.max(max, product ? product.preparationTime : 0)
    }, 0)
    return maxTime
  }

  const generateTimeSlots = () => {
    const slots = []
    const now = new Date()
    const estimatedTime = getEstimatedTime()

    const startTime = new Date(now.getTime() + (estimatedTime + 5) * 60000)

    for (let i = 0; i < 12; i++) {
      const time = new Date(startTime.getTime() + i * 15 * 60000)
      const timeString = time.toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit",
      })
      slots.push(timeString)
    }

    return slots
  }

  const handleCheckout = () => {
    if (!pickupTime) {
      alert("Por favor selecciona un horario de recojo")
      return
    }

    setIsCheckoutOpen(false)
    setShowOrderConfig(true)
  }

  const handleOrderConfigComplete = (config: OrderConfig) => {
    setOrderConfig(config)
    storageService.saveOrderConfig(config)
    setShowOrderConfig(false)
    setShowPaymentGateway(true)
  }

  const handlePaymentSuccess = (paymentData: PaymentData) => {
    const currentUser = authService.getCurrentUser()
    if (!currentUser) return

    const orderItems: OrderItem[] = cart.map((item) => {
      const product = products.find((p) => p.id === item.productId)
      return {
        productId: item.productId,
        productName: product?.name || "Producto desconocido",
        quantity: item.quantity,
        price: product?.price || 0,
        notes: item.notes,
      }
    })

    const order: Order = {
      id: `ORD-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      items: orderItems,
      total: getCartTotal(),
      status: "pending",
      pickupTime,
      createdAt: new Date().toISOString(),
      estimatedReady: new Date(Date.now() + getEstimatedTime() * 60000).toISOString(),
      orderConfig: orderConfig || undefined,
      specialInstructions: orderConfig?.specialInstructions || orderNotes || undefined,
    }

    storageService.saveOrder(order)
    setCompletedOrder(order)

    storageService.clearCart()
    storageService.clearOrderConfig()
    setCart([])
    setOrderConfig(null)

    setShowPaymentGateway(false)
    setPickupTime("")
    setOrderNotes("")
    onCartUpdate()

    setShowOrderQR(true)
  }

  const handlePaymentCancel = () => {
    setShowPaymentGateway(false)
    setShowOrderConfig(true)
  }

  const handleOrderConfigBack = () => {
    setShowOrderConfig(false)
    setIsCheckoutOpen(true)
  }

  const handleCloseQR = () => {
    setShowOrderQR(false)
    setCompletedOrder(null)
  }

  if (showOrderConfig) {
    return <OrderConfiguration onConfigComplete={handleOrderConfigComplete} onBack={handleOrderConfigBack} />
  }

  if (showPaymentGateway) {
    return (
      <PaymentGateway
        total={getCartTotal()}
        onPaymentSuccess={handlePaymentSuccess}
        onPaymentCancel={handlePaymentCancel}
      />
    )
  }

  if (showOrderQR && completedOrder) {
    return (
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-green-600">¡Pedido Confirmado!</h2>
          <p className="text-muted-foreground">Tu pago ha sido procesado exitosamente</p>
        </div>

        <OrderQRDisplay
          orderId={completedOrder.id}
          orderTotal={completedOrder.total}
          estimatedTime={getEstimatedTime()}
        />

        <div className="text-center">
          <Button onClick={handleCloseQR} className="w-full max-w-sm">
            Continuar Navegando
          </Button>
        </div>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Tu carrito está vacío</h3>
            <p className="text-muted-foreground">Agrega algunos productos deliciosos desde el menú</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Tu Carrito</h2>
        <p className="text-muted-foreground">Revisa y confirma tu pedido</p>
      </div>

      <div className="space-y-4">
        {cart.map((item) => {
          const product = products.find((p) => p.id === item.productId)
          if (!product) return null

          return (
            <Card key={item.productId}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">{product.name}</h4>
                        <p className="text-sm text-muted-foreground">{product.description}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <Clock className="h-3 w-3" />
                          <span>{product.preparationTime} min</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">${(product.price * item.quantity).toFixed(2)}</div>
                        <div className="text-sm text-muted-foreground">${product.price.toFixed(2)} c/u</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>

                      <Button variant="outline" size="sm" onClick={() => removeFromCart(item.productId)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor={`notes-${item.productId}`} className="text-xs">
                        Notas especiales (opcional)
                      </Label>
                      <Input
                        id={`notes-${item.productId}`}
                        placeholder="Ej: Sin cebolla, extra queso..."
                        value={item.notes || ""}
                        onChange={(e) => updateNotes(item.productId, e.target.value)}
                        className="text-sm"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Resumen del Pedido</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} productos)</span>
            <span className="font-semibold">${getCartTotal().toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-sm text-muted-foreground">
            <span>Tiempo estimado de preparación</span>
            <span>{getEstimatedTime()} minutos</span>
          </div>
          <div className="border-t pt-4">
            <div className="flex justify-between items-center text-lg font-bold">
              <span>Total</span>
              <span className="text-lg">${getCartTotal().toFixed(2)}</span>
            </div>
          </div>

          <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
            <DialogTrigger asChild>
              <Button className="w-full" size="lg">
                <CreditCard className="h-4 w-4 mr-2" />
                Proceder al Pago
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirmar Pedido</DialogTitle>
                <DialogDescription>Selecciona tu horario de recojo y confirma tu pedido</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pickup-time">Horario de Recojo</Label>
                  <Select value={pickupTime} onValueChange={setPickupTime}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un horario" />
                    </SelectTrigger>
                    <SelectContent>
                      {generateTimeSlots().map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Tiempo estimado de preparación: {getEstimatedTime()} minutos
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="order-notes">Notas del Pedido (opcional)</Label>
                  <Textarea
                    id="order-notes"
                    placeholder="Instrucciones especiales para tu pedido..."
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total a Pagar:</span>
                    <span className="text-lg">${getCartTotal().toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Serás redirigido a la pasarela de pagos segura</p>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={handleOrderConfigBack}>
                  Cancelar
                </Button>
                <Button onClick={handleCheckout}>Continuar al Pago</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </div>
  )
}
