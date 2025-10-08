"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { User, Gift, Users, ArrowRight, ArrowLeft } from "lucide-react"

export interface OrderConfig {
  type: "personal" | "for-someone" | "gift"
  recipientName?: string
  recipientPhone?: string
  giftMessage?: string
  specialInstructions?: string
}

interface OrderConfigurationProps {
  onConfigComplete: (config: OrderConfig) => void
  onBack: () => void
}

export function OrderConfiguration({ onConfigComplete, onBack }: OrderConfigurationProps) {
  const [orderType, setOrderType] = useState<OrderConfig["type"]>("personal")
  const [recipientName, setRecipientName] = useState("")
  const [recipientPhone, setRecipientPhone] = useState("")
  const [giftMessage, setGiftMessage] = useState("")
  const [specialInstructions, setSpecialInstructions] = useState("")

  const handleContinue = () => {
    const config: OrderConfig = {
      type: orderType,
      specialInstructions: specialInstructions || undefined,
    }

    if (orderType === "for-someone") {
      config.recipientName = recipientName
      config.recipientPhone = recipientPhone
    } else if (orderType === "gift") {
      config.recipientName = recipientName
      config.recipientPhone = recipientPhone
      config.giftMessage = giftMessage
    }

    onConfigComplete(config)
  }

  const isValid = () => {
    if (orderType === "personal") return true
    if (orderType === "for-someone" || orderType === "gift") {
      return recipientName.trim() !== "" && recipientPhone.trim() !== ""
    }
    return false
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver al Carrito
        </Button>
        <div>
          <h2 className="text-2xl font-bold">Configurar Pedido</h2>
          <p className="text-muted-foreground">¿Para quién es este pedido?</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tipo de Pedido</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <RadioGroup value={orderType} onValueChange={(value) => setOrderType(value as OrderConfig["type"])}>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <RadioGroupItem value="personal" id="personal" />
                <div className="flex items-center gap-3 flex-1">
                  <div className="p-2 bg-primary/10 rounded-full">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <Label htmlFor="personal" className="text-base font-medium cursor-pointer">
                      Para mí
                    </Label>
                    <p className="text-sm text-muted-foreground">Pedido personal</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <RadioGroupItem value="for-someone" id="for-someone" />
                <div className="flex items-center gap-3 flex-1">
                  <div className="p-2 bg-blue-500/10 rounded-full">
                    <Users className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <Label htmlFor="for-someone" className="text-base font-medium cursor-pointer">
                      Para otra persona
                    </Label>
                    <p className="text-sm text-muted-foreground">Comprar para un amigo o familiar</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <RadioGroupItem value="gift" id="gift" />
                <div className="flex items-center gap-3 flex-1">
                  <div className="p-2 bg-pink-500/10 rounded-full">
                    <Gift className="h-5 w-5 text-pink-500" />
                  </div>
                  <div>
                    <Label htmlFor="gift" className="text-base font-medium cursor-pointer">
                      Como regalo
                    </Label>
                    <p className="text-sm text-muted-foreground">Incluir mensaje de regalo</p>
                  </div>
                </div>
              </div>
            </div>
          </RadioGroup>

          {(orderType === "for-someone" || orderType === "gift") && (
            <>
              <Separator />
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Información del Destinatario</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="recipient-name">Nombre completo *</Label>
                    <Input
                      id="recipient-name"
                      placeholder="Ej: María González"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="recipient-phone">Teléfono *</Label>
                    <Input
                      id="recipient-phone"
                      placeholder="Ej: +1 234 567 8900"
                      value={recipientPhone}
                      onChange={(e) => setRecipientPhone(e.target.value)}
                    />
                  </div>
                </div>

                {orderType === "gift" && (
                  <div className="space-y-2">
                    <Label htmlFor="gift-message">Mensaje de regalo (opcional)</Label>
                    <Textarea
                      id="gift-message"
                      placeholder="Escribe un mensaje especial para el destinatario..."
                      value={giftMessage}
                      onChange={(e) => setGiftMessage(e.target.value)}
                      rows={3}
                    />
                  </div>
                )}
              </div>
            </>
          )}

          <Separator />

          <div className="space-y-2">
            <Label htmlFor="special-instructions">Instrucciones especiales (opcional)</Label>
            <Textarea
              id="special-instructions"
              placeholder="Ej: Sin cebolla, extra salsa, entregar en el edificio A..."
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              rows={3}
            />
          </div>

          <div className="flex justify-end">
            <Button onClick={handleContinue} disabled={!isValid()} size="lg">
              Continuar al Checkout
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
