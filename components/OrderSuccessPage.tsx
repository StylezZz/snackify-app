import React, { useEffect, useState } from 'react';
import { useOrders } from '../contexts/OrderContext';
import { Order } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  CheckCircle, 
  Clock, 
  MapPin, 
  Receipt, 
  ArrowRight,
  Coffee,
  Bell
} from 'lucide-react';
import { formatPrice, formatDate } from '../data/mockData';

interface OrderSuccessPageProps {
  orderId: string;
  onContinue: () => void;
}

const OrderSuccessPage: React.FC<OrderSuccessPageProps> = ({ orderId, onContinue }) => {
  const { getOrderById, simulateOrderProgress } = useOrders();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const foundOrder = getOrderById(orderId);
    setOrder(foundOrder || null);

    // Simular progreso del pedido
    if (foundOrder) {
      simulateOrderProgress(orderId);
    }
  }, [orderId, getOrderById, simulateOrderProgress]);

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p>Pedido no encontrado</p>
        <Button onClick={onContinue} className="mt-4">
          Volver al inicio
        </Button>
      </div>
    );
  }

  const getStatusColor = (status: Order['status']) => {
    const colors = {
      received: 'bg-blue-100 text-blue-800',
      preparing: 'bg-yellow-100 text-yellow-800',
      ready: 'bg-green-100 text-green-800',
      completed: 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status];
  };

  const getStatusText = (status: Order['status']) => {
    const texts = {
      received: 'Recibido',
      preparing: 'En Preparación',
      ready: 'Listo para Recoger',
      completed: 'Completado',
      cancelled: 'Cancelado'
    };
    return texts[status];
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'received':
        return <Receipt className="h-4 w-4" />;
      case 'preparing':
        return <Coffee className="h-4 w-4" />;
      case 'ready':
        return <Bell className="h-4 w-4" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      {/* Confirmación de éxito */}
      <div className="text-center mb-8">
        <div className="bg-gradient-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold mb-2">¡Pedido Confirmado!</h1>
        <p className="text-muted-foreground text-lg">
          Tu pedido ha sido recibido exitosamente
        </p>
      </div>

      {/* Información del pedido */}
      <Card className="mb-6 shadow-medium">
        <CardHeader className="text-center pb-4">
          <CardTitle className="flex items-center justify-center gap-2">
            <Receipt className="h-5 w-5" />
            Pedido #{order.id.slice(-6)}
          </CardTitle>
          <CardDescription>
            {formatDate(order.createdAt)}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Estado actual */}
          <div className="flex items-center justify-center gap-3">
            <Badge className={`${getStatusColor(order.status)} flex items-center gap-1 px-3 py-1`}>
              {getStatusIcon(order.status)}
              {getStatusText(order.status)}
            </Badge>
          </div>

          {/* Información de recojo */}
          <div className="bg-muted/50 rounded-lg p-4">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Información de Recojo
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Horario estimado:</p>
                <p className="font-medium">
                  {new Date(order.pickupTime).toLocaleTimeString('es-CL', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Tiempo de preparación:</p>
                <p className="font-medium flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {order.estimatedTime} minutos
                </p>
              </div>
            </div>
            <div className="mt-3 p-3 bg-warning/10 rounded border border-warning/20">
              <p className="text-sm text-warning-foreground">
                <strong>Ubicación:</strong> Cafetería Principal - Primer Piso, Universidad
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Presenta este número de pedido al recoger: <strong>#{order.id.slice(-6)}</strong>
              </p>
            </div>
          </div>

          {/* Productos del pedido */}
          <div>
            <h3 className="font-semibold mb-3">Productos Ordenados</h3>
            <div className="space-y-2">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-2">
                  <div className="flex-1">
                    <p className="font-medium">{item.product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatPrice(item.product.price)} × {item.quantity}
                    </p>
                    {item.notes && (
                      <p className="text-xs text-muted-foreground italic">
                        Nota: {item.notes}
                      </p>
                    )}
                  </div>
                  <p className="font-semibold">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            {/* Total */}
            <div className="flex justify-between items-center">
              <span className="font-semibold">Total Pagado</span>
              <span className="text-xl font-bold text-primary">
                {formatPrice(order.total)}
              </span>
            </div>
          </div>

          {/* Método de pago */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Método de pago:</span>
            <span className="font-medium capitalize">
              {order.paymentMethod === 'card' && 'Tarjeta'}
              {order.paymentMethod === 'cash' && 'Efectivo'}
              {order.paymentMethod === 'student_card' && 'Tarjeta Estudiantil'}
            </span>
          </div>

          {/* Notas especiales */}
          {order.notes && (
            <div>
              <h4 className="font-medium mb-2">Notas Especiales:</h4>
              <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded">
                {order.notes}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Próximos pasos */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">¿Qué sigue?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="bg-primary/10 rounded-full p-2 mt-0.5">
              <span className="text-primary font-bold text-sm">1</span>
            </div>
            <div>
              <p className="font-medium">Recibirás notificaciones</p>
              <p className="text-sm text-muted-foreground">
                Te avisaremos cuando tu pedido esté listo para recoger
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="bg-primary/10 rounded-full p-2 mt-0.5">
              <span className="text-primary font-bold text-sm">2</span>
            </div>
            <div>
              <p className="font-medium">Ve a la cafetería</p>
              <p className="text-sm text-muted-foreground">
                Dirígete a la cafetería en el horario indicado
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="bg-primary/10 rounded-full p-2 mt-0.5">
              <span className="text-primary font-bold text-sm">3</span>
            </div>
            <div>
              <p className="font-medium">Presenta tu número</p>
              <p className="text-sm text-muted-foreground">
                Muestra el número #{order.id.slice(-6)} al personal
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Botones de acción */}
      <div className="space-y-3">
        <Button 
          onClick={onContinue} 
          className="w-full bg-gradient-primary hover:opacity-90"
          size="lg"
        >
          Ver Mis Pedidos
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
        
        <Button 
          variant="outline" 
          onClick={() => window.print()} 
          className="w-full"
        >
          <Receipt className="h-4 w-4 mr-2" />
          Imprimir Comprobante
        </Button>
      </div>

      {/* Información adicional */}
      <div className="text-center mt-6 text-sm text-muted-foreground">
        <p>¿Necesitas ayuda? Contacta al personal de la cafetería</p>
        <p>📞 Tel: +56 2 1234 5678 | 📧 cafeteria@universidad.edu</p>
      </div>
    </div>
  );
};

export default OrderSuccessPage;