"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { QrCode, Download, Share2, Copy, CheckCircle } from "lucide-react"
import { generateOrderQR, generateQRImageURL } from "@/lib/qr-generator"
import { useState } from "react"

interface OrderQRDisplayProps {
  orderId: string
  orderTotal: number
  estimatedTime: number
}

export function OrderQRDisplay({ orderId, orderTotal, estimatedTime }: OrderQRDisplayProps) {
  const [copied, setCopied] = useState(false)
  const qrData = generateOrderQR(orderId)
  const qrImageUrl = generateQRImageURL(qrData)

  const handleCopyQR = async () => {
    try {
      await navigator.clipboard.writeText(qrData.qrCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Error copying to clipboard:", err)
    }
  }

  const handleDownloadQR = () => {
    // En una implementación real, esto descargaría la imagen QR
    const link = document.createElement("a")
    link.href = qrImageUrl
    link.download = `qr-pedido-${orderId}.png`
    link.click()
  }

  const handleShareQR = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Pedido ${orderId}`,
          text: `Mi pedido en la cafetería - Total: $${orderTotal.toFixed(2)}`,
          url: window.location.href,
        })
      } catch (err) {
        console.error("Error sharing:", err)
      }
    } else {
      // Fallback para navegadores que no soportan Web Share API
      handleCopyQR()
    }
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2">
          <QrCode className="h-5 w-5" />
          Código QR del Pedido
        </CardTitle>
        <div className="space-y-2">
          <Badge variant="secondary" className="text-sm">
            {orderId}
          </Badge>
          <p className="text-sm text-muted-foreground">Presenta este código al recoger tu pedido</p>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* QR Code Display */}
        <div className="flex justify-center">
          <div className="bg-white p-4 rounded-lg border-2 border-dashed border-gray-300">
            <img
              src={qrImageUrl || "/placeholder.svg"}
              alt={`QR Code para pedido ${orderId}`}
              className="w-48 h-48 object-contain"
            />
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-muted/50 p-4 rounded-lg space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Total:</span>
            <span className="font-bold">${orderTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Tiempo estimado:</span>
            <span className="text-sm">{estimatedTime} minutos</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Estado:</span>
            <Badge variant="outline" className="text-xs">
              Confirmado
            </Badge>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyQR}
            className="flex flex-col items-center gap-1 h-auto py-3 bg-transparent"
          >
            {copied ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
            <span className="text-xs">{copied ? "¡Copiado!" : "Copiar"}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadQR}
            className="flex flex-col items-center gap-1 h-auto py-3 bg-transparent"
          >
            <Download className="h-4 w-4" />
            <span className="text-xs">Descargar</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleShareQR}
            className="flex flex-col items-center gap-1 h-auto py-3 bg-transparent"
          >
            <Share2 className="h-4 w-4" />
            <span className="text-xs">Compartir</span>
          </Button>
        </div>

        {/* Instructions */}
        <div className="text-center space-y-2">
          <p className="text-sm font-medium">Instrucciones:</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Presenta este QR al personal de la cafetería</li>
            <li>• Guarda una captura de pantalla como respaldo</li>
            <li>• Recibirás una notificación cuando esté listo</li>
          </ul>
        </div>

        {/* QR Code Data (for debugging/demo) */}
        <div className="border-t pt-4">
          <details className="text-xs">
            <summary className="cursor-pointer text-muted-foreground hover:text-foreground">
              Datos técnicos del QR
            </summary>
            <div className="mt-2 p-2 bg-muted rounded text-xs font-mono break-all">
              <p>
                <strong>ID:</strong> {qrData.orderId}
              </p>
              <p>
                <strong>Timestamp:</strong> {qrData.timestamp}
              </p>
              <p>
                <strong>Código:</strong> {qrData.qrCode.substring(0, 50)}...
              </p>
            </div>
          </details>
        </div>
      </CardContent>
    </Card>
  )
}
