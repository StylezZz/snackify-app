"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { User, UnpaidOrder } from "@/lib/types"
import { CheckCircle, Clock, Calendar } from "lucide-react"

interface UnpaidOrdersModalProps {
  user: User | null
  isOpen: boolean
  onClose: () => void
  onMarkAsPaid?: (orderId: string) => void
}

export function UnpaidOrdersModal({ user, isOpen, onClose, onMarkAsPaid }: UnpaidOrdersModalProps) {
  if (!user) return null

  const unpaidOrders = user.unpaidOrdersList || []

  const handleMarkAsPaid = (orderId: string) => {
    if (onMarkAsPaid) {
      onMarkAsPaid(orderId)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Calendar className="h-6 w-6 text-orange-600" />
            </div>
            Pedidos Fiados - {user.name}
          </DialogTitle>
          <DialogDescription className="text-base pt-2">
            Total pendiente: <span className="font-bold text-orange-600 text-lg">S/. {user.pendingAmount?.toFixed(2) || '0.00'}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {unpaidOrders.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
              <CheckCircle className="h-16 w-16 mx-auto mb-4 text-green-500" />
              <h3 className="text-lg font-medium mb-2 text-slate-900">No hay pedidos pendientes</h3>
              <p className="text-slate-600">
                Este usuario no tiene deudas pendientes
              </p>
            </div>
          ) : (
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead className="font-semibold">Pedido</TableHead>
                    <TableHead className="font-semibold">Fecha</TableHead>
                    <TableHead className="font-semibold">Productos</TableHead>
                    <TableHead className="font-semibold">Monto</TableHead>
                    <TableHead className="font-semibold">Días Pendientes</TableHead>
                    <TableHead className="font-semibold text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {unpaidOrders.map((order) => (
                    <TableRow key={order.id} className="hover:bg-slate-50">
                      <TableCell className="font-mono font-semibold">#{order.id.slice(-6)}</TableCell>
                      <TableCell>{new Date(order.date).toLocaleDateString('es-PE', { 
                        day: '2-digit', 
                        month: 'short', 
                        year: 'numeric' 
                      })}</TableCell>
                      <TableCell>
                        <div className="max-w-[250px]">
                          <p className="text-sm">
                            {order.items.slice(0, 2).join(', ')}
                            {order.items.length > 2 && (
                              <span className="text-muted-foreground"> +{order.items.length - 2} más</span>
                            )}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold text-orange-600">
                        S/. {order.amount.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={order.daysPending > 7 ? "destructive" : order.daysPending > 3 ? "default" : "secondary"}
                          className={
                            order.daysPending > 7 
                              ? "bg-red-100 text-red-700" 
                              : order.daysPending > 3 
                              ? "bg-orange-100 text-orange-700" 
                              : "bg-yellow-100 text-yellow-700"
                          }
                        >
                          <Clock className="w-3 h-3 mr-1" />
                          {order.daysPending} día{order.daysPending !== 1 ? 's' : ''}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="hover:bg-green-50 hover:text-green-600 hover:border-green-200"
                          onClick={() => handleMarkAsPaid(order.id)}
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Marcar pagado
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Cerrar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}