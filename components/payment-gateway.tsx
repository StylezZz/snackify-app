"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CreditCard, Shield, AlertCircle } from "lucide-react"

interface PaymentGatewayProps {
  total: number
  onPaymentSuccess: (paymentData: PaymentData) => void
  onPaymentCancel: () => void
}

export interface PaymentData {
  method: string
  cardNumber: string
  transactionId: string
  timestamp: string
}

export function PaymentGateway({ total, onPaymentSuccess, onPaymentCancel }: PaymentGatewayProps) {
  const [paymentMethod, setPaymentMethod] = useState("")
  const [cardNumber, setCardNumber] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [cvv, setCvv] = useState("")
  const [cardName, setCardName] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!paymentMethod) {
      newErrors.paymentMethod = "Selecciona un método de pago"
    }

    if (paymentMethod === "card") {
      if (!cardNumber || cardNumber.length < 16) {
        newErrors.cardNumber = "Número de tarjeta inválido"
      }
      if (!expiryDate || !/^\d{2}\/\d{2}$/.test(expiryDate)) {
        newErrors.expiryDate = "Fecha inválida (MM/YY)"
      }
      if (!cvv || cvv.length < 3) {
        newErrors.cvv = "CVV inválido"
      }
      if (!cardName.trim()) {
        newErrors.cardName = "Nombre del titular requerido"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ""
    const parts = []

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }

    if (parts.length) {
      return parts.join(" ")
    } else {
      return v
    }
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value)
    if (formatted.replace(/\s/g, "").length <= 16) {
      setCardNumber(formatted)
    }
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "")
    if (value.length >= 2) {
      value = value.substring(0, 2) + "/" + value.substring(2, 4)
    }
    setExpiryDate(value)
  }

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").substring(0, 4)
    setCvv(value)
  }

  const simulatePayment = async () => {
    setIsProcessing(true)

    // Simular procesamiento de pago (2-3 segundos)
    await new Promise((resolve) => setTimeout(resolve, 2500))

    // Simular éxito del pago (95% de probabilidad)
    const success = Math.random() > 0.05

    if (success) {
      const paymentData: PaymentData = {
        method: paymentMethod,
        cardNumber: cardNumber.replace(/\d(?=\d{4})/g, "*"),
        transactionId: `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        timestamp: new Date().toISOString(),
      }

      onPaymentSuccess(paymentData)
    } else {
      setErrors({ general: "Error en el procesamiento. Intenta nuevamente." })
    }

    setIsProcessing(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    await simulatePayment()
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Pasarela de Pagos</h2>
        <p className="text-muted-foreground">Completa tu pago de forma segura</p>
        <div className="flex items-center justify-center gap-2 mt-4">
          <Shield className="h-4 w-4 text-green-500" />
          <span className="text-sm text-green-600">Conexión segura SSL</span>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Resumen del Pago
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center text-lg font-bold">
            <span>Total a Pagar:</span>
            <span className="text-2xl text-primary">${total.toFixed(2)}</span>
          </div>
        </CardContent>
      </Card>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Método de Pago</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Selecciona tu método de pago</Label>
              <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                <SelectTrigger>
                  <SelectValue placeholder="Elige un método de pago" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="card">💳 Tarjeta de Crédito/Débito</SelectItem>
                  <SelectItem value="paypal">🅿️ PayPal</SelectItem>
                  <SelectItem value="apple-pay">🍎 Apple Pay</SelectItem>
                  <SelectItem value="google-pay">🔍 Google Pay</SelectItem>
                </SelectContent>
              </Select>
              {errors.paymentMethod && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.paymentMethod}
                </p>
              )}
            </div>

            {paymentMethod === "card" && (
              <div className="space-y-4 border-t pt-4">
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Número de Tarjeta</Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      className={errors.cardNumber ? "border-red-500" : ""}
                    />
                    {errors.cardNumber && <p className="text-sm text-red-500">{errors.cardNumber}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiryDate">Fecha de Vencimiento</Label>
                      <Input
                        id="expiryDate"
                        placeholder="MM/YY"
                        value={expiryDate}
                        onChange={handleExpiryChange}
                        maxLength={5}
                        className={errors.expiryDate ? "border-red-500" : ""}
                      />
                      {errors.expiryDate && <p className="text-sm text-red-500">{errors.expiryDate}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        value={cvv}
                        onChange={handleCvvChange}
                        type="password"
                        className={errors.cvv ? "border-red-500" : ""}
                      />
                      {errors.cvv && <p className="text-sm text-red-500">{errors.cvv}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardName">Nombre del Titular</Label>
                    <Input
                      id="cardName"
                      placeholder="Juan Pérez"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className={errors.cardName ? "border-red-500" : ""}
                    />
                    {errors.cardName && <p className="text-sm text-red-500">{errors.cardName}</p>}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span>Tus datos están protegidos con encriptación SSL</span>
                </div>
              </div>
            )}

            {paymentMethod && paymentMethod !== "card" && (
              <div className="border-t pt-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-700">
                    Serás redirigido a{" "}
                    {paymentMethod === "paypal" ? "PayPal" : paymentMethod === "apple-pay" ? "Apple Pay" : "Google Pay"}{" "}
                    para completar tu pago.
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {errors.general && (
          <Card className="border-red-200">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-red-600">
                <AlertCircle className="h-4 w-4" />
                <span>{errors.general}</span>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={onPaymentCancel}
            className="flex-1 bg-transparent"
            disabled={isProcessing}
          >
            Cancelar
          </Button>
          <Button type="submit" className="flex-1" disabled={isProcessing || !paymentMethod}>
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Procesando...
              </>
            ) : (
              <>
                <CreditCard className="h-4 w-4 mr-2" />
                Pagar ${total.toFixed(2)}
              </>
            )}
          </Button>
        </div>
      </form>

      <div className="text-center text-xs text-muted-foreground">
        <p>🔒 Esta es una simulación. No se procesarán pagos reales.</p>
      </div>
    </div>
  )
}
