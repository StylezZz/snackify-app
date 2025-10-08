/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { PaymentData } from '@/lib/types';
import {
  ArrowLeft,
  Banknote,
  Calendar,
  CheckCircle,
  Clock,
  CreditCard,
  GraduationCap
} from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useOrders } from '../contexts/OrderContext';
import { formatPrice } from '../data/mockData';

interface CheckoutPageProps {
  onBack: () => void;
  onSuccess: (orderId: string) => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ onBack, onSuccess }) => {
  const { items, getCartTotal, clearCart } = useCart();
  const { createOrder } = useOrders();
  const { user } = useAuth();
  
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash' | 'student_card'>('card');
  const [pickupTime, setPickupTime] = useState('');
  const [notes, setNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentData, setPaymentData] = useState<PaymentData>({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });

  const subtotal = getCartTotal();
  const tax = Math.round(subtotal * 0.19);
  const total = subtotal + tax;

  const estimatedTime = items.reduce((time, item) => {
    return Math.max(time, item.product.preparationTime);
  }, 0);

  // Generar horarios disponibles
  const generateTimeSlots = () => {
    const slots = [];
    const now = new Date();
    
    // Añadir tiempo de preparación estimado
    const startTime = new Date(now.getTime() + (estimatedTime + 5) * 60000);
    
    for (let i = 0; i < 12; i++) {
      const slotTime = new Date(startTime.getTime() + (i * 15 * 60000));
      if (slotTime.getHours() >= 8 && slotTime.getHours() < 18) {
        slots.push({
          value: slotTime.toISOString(),
          label: slotTime.toLocaleTimeString('es-CL', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })
        });
      }
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!pickupTime) {
      toast( "Error",
        {
          description: "Por favor selecciona un horario de recojo",
        });
      return;
    }

    if (paymentMethod === 'card') {
      if (!paymentData.cardNumber || !paymentData.expiryDate || !paymentData.cvv || !paymentData.cardholderName) {
        toast( "Error",
          {
            description: "Por favor completa todos los datos de la tarjeta",
          });
        return;
      }
    }

    setIsProcessing(true);

    try {
      // Simular procesamiento de pago
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Crear el pedido
      const order = createOrder({
        userId: user!.id,
        userName: user!.name,
        items: items,
        total: total,
        status: 'received',
        pickupTime: pickupTime,
        paymentMethod: paymentMethod,
        notes: notes,
        estimatedTime: estimatedTime
      });

      // Limpiar carrito
      clearCart();

      // Simular notificación de éxito
      toast( "¡Pago exitoso!",
        {
          description: `Tu pedido #${order.id.slice(-6)} ha sido confirmado`,
        });

      onSuccess(order.id);
    } catch (error) {
      console.error('Checkout error:', error);
      toast( "Error en el pago",
        {
          description: "Hubo un problema procesando tu pago. Intenta nuevamente.",
        });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver al carrito
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Finalizar Pedido</h1>
          <p className="text-muted-foreground">Completa tu información para procesar el pago</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Formulario de checkout */}
        <div className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Horario de recojo */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Horario de Recojo
                </CardTitle>
                <CardDescription>
                  Tiempo de preparación estimado: {estimatedTime} minutos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={pickupTime} onValueChange={setPickupTime}>
                  {timeSlots.map((slot) => (
                    <div key={slot.value} className="flex items-center space-x-2">
                      <RadioGroupItem value={slot.value} id={slot.value} />
                      <Label htmlFor={slot.value} className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {slot.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Método de pago */}
            <Card>
              <CardHeader>
                <CardTitle>Método de Pago</CardTitle>
                <CardDescription>
                  Selecciona cómo deseas pagar tu pedido
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as any)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card" className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4" />
                      Tarjeta de Crédito/Débito
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="student_card" id="student_card" />
                    <Label htmlFor="student_card" className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" />
                      Tarjeta Estudiantil
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="cash" id="cash" />
                    <Label htmlFor="cash" className="flex items-center gap-2">
                      <Banknote className="h-4 w-4" />
                      Efectivo (pagar al recoger)
                    </Label>
                  </div>
                </RadioGroup>

                {/* Formulario de tarjeta */}
                {paymentMethod === 'card' && (
                  <div className="mt-6 space-y-4 p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-medium">Datos de la Tarjeta</h4>
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <Label htmlFor="cardNumber">Número de Tarjeta</Label>
                        <Input
                          id="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          value={paymentData.cardNumber}
                          onChange={(e) => setPaymentData(prev => ({ ...prev, cardNumber: e.target.value }))}
                          maxLength={19}
                        />
                      </div>
                      <div>
                        <Label htmlFor="cardholderName">Nombre del Titular</Label>
                        <Input
                          id="cardholderName"
                          placeholder="Nombre como aparece en la tarjeta"
                          value={paymentData.cardholderName}
                          onChange={(e) => setPaymentData(prev => ({ ...prev, cardholderName: e.target.value }))}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="expiryDate">Fecha de Vencimiento</Label>
                          <Input
                            id="expiryDate"
                            placeholder="MM/AA"
                            value={paymentData.expiryDate}
                            onChange={(e) => setPaymentData(prev => ({ ...prev, expiryDate: e.target.value }))}
                            maxLength={5}
                          />
                        </div>
                        <div>
                          <Label htmlFor="cvv">CVV</Label>
                          <Input
                            id="cvv"
                            placeholder="123"
                            value={paymentData.cvv}
                            onChange={(e) => setPaymentData(prev => ({ ...prev, cvv: e.target.value }))}
                            maxLength={4}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Notas adicionales */}
            <Card>
              <CardHeader>
                <CardTitle>Notas Adicionales</CardTitle>
                <CardDescription>
                  Instrucciones especiales para tu pedido (opcional)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Ej: Sin cebolla, extra salsa, para llevar, etc."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  maxLength={200}
                />
              </CardContent>
            </Card>
          </form>
        </div>

        {/* Resumen del pedido */}
        <div className="space-y-6">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Resumen del Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Productos */}
              <div className="space-y-2">
                {items.map((item) => (
                  <div key={item.product.id} className="flex justify-between items-start">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatPrice(item.product.price)} × {item.quantity}
                      </p>
                      {item.notes && (
                        <p className="text-xs text-muted-foreground italic">
                          {item.notes}
                        </p>
                      )}
                    </div>
                    <p className="font-medium text-sm">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Totales */}
              <div className="space-y-2">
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
              </div>

              {/* Información adicional */}
              <div className="space-y-2 pt-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>Tiempo estimado: {estimatedTime} min</span>
                </div>
                {pickupTime && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>
                      Recojo: {new Date(pickupTime).toLocaleTimeString('es-CL', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </span>
                  </div>
                )}
              </div>

              {/* Botón de pago */}
              <Button 
                type="submit"
                onClick={handleSubmit}
                className="w-full bg-gradient-primary hover:opacity-90"
                size="lg"
                disabled={isProcessing || !pickupTime}
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Procesando...
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Confirmar Pedido - {formatPrice(total)}
                  </>
                )}
              </Button>

              {/* Información de seguridad */}
              <div className="text-xs text-muted-foreground text-center pt-2">
                <p>🔒 Transacción segura y encriptada</p>
                <p>Tu información está protegida</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;