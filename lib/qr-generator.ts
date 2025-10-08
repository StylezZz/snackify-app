export interface QRData {
  orderId: string
  qrCode: string
  timestamp: string
}

export function generateOrderQR(orderId: string): QRData {
  // Generar un código QR único basado en el ID del pedido y timestamp
  const timestamp = new Date().toISOString()
  const qrData = `ORDER:${orderId}:${timestamp}`

  // Simular la generación de QR (en una app real usarías una librería como qrcode)
  const qrCode = btoa(qrData) // Base64 encode como simulación

  return {
    orderId,
    qrCode,
    timestamp,
  }
}

export function generateQRImageURL(qrData: QRData): string {
  // En una implementación real, esto generaría una imagen QR
  // Por ahora, usamos un placeholder que simula un código QR
  return `/placeholder.svg?height=200&width=200&query=QR code ${qrData.orderId}`
}

export function validateQR(qrCode: string): { valid: boolean; orderId?: string } {
  try {
    const decoded = atob(qrCode)
    const parts = decoded.split(":")

    if (parts.length === 3 && parts[0] === "ORDER") {
      return {
        valid: true,
        orderId: parts[1],
      }
    }

    return { valid: false }
  } catch {
    return { valid: false }
  }
}
