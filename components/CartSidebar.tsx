import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard,
  Clock,
  X
} from 'lucide-react';
import { formatPrice } from '@/data/mockData';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, onCheckout }) => {
  const { items, updateQuantity, removeItem, clearCart, getCartTotal, getCartItemsCount } = useCart();
  const [promoCode, setPromoCode] = useState('');

  const totalItems = getCartItemsCount();
  const subtotal = getCartTotal();
  const tax = Math.round(subtotal * 0.19); // IVA 19%
  const total = subtotal + tax;

  const estimatedTime = items.reduce((time, item) => {
    return Math.max(time, item.product.preparationTime);
  }, 0);

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleApplyPromo = () => {
    // Simulación de código promocional
    if (promoCode.toLowerCase() === 'estudiante10') {
      // Aplicar descuento del 10%
      alert('¡Código aplicado! 10% de descuento para estudiantes');
    } else if (promoCode) {
      alert('Código promocional no válido');
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Tu Carrito
            {totalItems > 0 && (
              <Badge variant="secondary">{totalItems} productos</Badge>
            )}
          </SheetTitle>
          <SheetDescription>
            Revisa tus productos antes de realizar el pedido
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          // Carrito vacío
          <div className="flex flex-col items-center justify-center h-96 text-center">
            <ShoppingCart className="h-16 w-16 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-medium mb-2">Tu carrito está vacío</h3>
            <p className="text-muted-foreground mb-4">
              Agrega algunos productos deliciosos para comenzar
            </p>
            <Button onClick={onClose} variant="outline">
              Explorar Menú
            </Button>
          </div>
        ) : (
          <div className="flex flex-col h-full">
            {/* Productos en el carrito */}
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="space-y-4 py-4">
                {items.map((item) => (
                  <Card key={item.product.id} className="shadow-soft">
                    <CardContent className="p-4">
                      <div className="flex gap-3">
                        <img
                          src="/api/placeholder/80/80"
                          alt={item.product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm leading-tight">
                            {item.product.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {formatPrice(item.product.price)}
                          </p>
                          {item.notes && (
                            <p className="text-xs text-muted-foreground italic">
                              Nota: {item.notes}
                            </p>
                          )}
                          
                          {/* Controles de cantidad */}
                          <div className="flex items-center gap-2 mt-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="font-medium px-2">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                              onClick={() => removeItem(item.product.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-sm">
                            {formatPrice(item.product.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>

            {/* Tiempo estimado */}
            <Card className="my-4 bg-muted/50">
              <CardContent className="p-3">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-primary" />
                  <span className="font-medium">Tiempo estimado:</span>
                  <Badge variant="secondary">{estimatedTime} minutos</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Código promocional */}
            <div className="space-y-2 mb-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Código promocional"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1"
                />
                <Button variant="outline" onClick={handleApplyPromo}>
                  Aplicar
                </Button>
              </div>
            </div>

            {/* Resumen de precios */}
            <Card className="mb-4">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Resumen del pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>IVA (19%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-primary">{formatPrice(total)}</span>
                </div>
              </CardContent>
            </Card>

            {/* Botones de acción */}
            <div className="space-y-2">
              <Button 
                className="w-full bg-gradient-primary hover:opacity-90"
                size="lg"
                onClick={onCheckout}
              >
                <CreditCard className="h-4 w-4 mr-2" />
                Proceder al Pago
              </Button>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={clearCart}
              >
                Vaciar Carrito
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartSidebar;