import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useOrders } from '../contexts/OrderContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  ShoppingCart, 
  Clock, 
  CheckCircle, 
  MapPin,
  Receipt,
  RefreshCw
} from 'lucide-react';
import { formatPrice, formatDate, getRelativeTime } from '../data/mockData';
import { Order } from '@/lib/types';

const UserOrders = () => {
  const { user } = useAuth();
  const { getUserOrders, simulateOrderProgress } = useOrders();
  
  const userOrders = getUserOrders(user!.id);
  const sortedOrders = userOrders.sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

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
    const icons = {
      received: <Clock className="h-4 w-4" />,
      preparing: <RefreshCw className="h-4 w-4 animate-spin" />,
      ready: <CheckCircle className="h-4 w-4" />,
      completed: <CheckCircle className="h-4 w-4" />,
      cancelled: <CheckCircle className="h-4 w-4" />
    };
    return icons[status];
  };

  const getStatusMessage = (order: Order) => {
    switch (order.status) {
      case 'received':
        return 'Tu pedido ha sido recibido y será procesado pronto.';
      case 'preparing':
        return `Tu pedido está siendo preparado. Tiempo estimado: ${order.estimatedTime} minutos.`;
      case 'ready':
        return '¡Tu pedido está listo! Puedes ir a recogerlo a la cafetería.';
      case 'completed':
        return 'Pedido completado. ¡Esperamos que hayas disfrutado tu comida!';
      case 'cancelled':
        return 'Este pedido fue cancelado.';
      default:
        return '';
    }
  };

  const handleSimulateProgress = (orderId: string) => {
    simulateOrderProgress(orderId);
  };

  const OrderCard = ({ order }: { order: Order }) => {
    const isActive = ['received', 'preparing', 'ready'].includes(order.status);
    
    return (
      <Card className={`shadow-soft ${isActive ? 'border-primary/20' : ''}`}>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-primary rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  #{order.id.slice(-3)}
                </span>
              </div>
              <div>
                <CardTitle className="text-lg">Pedido #{order.id.slice(-6)}</CardTitle>
                <CardDescription>{getRelativeTime(order.createdAt)}</CardDescription>
              </div>
            </div>
            <Badge className={`${getStatusColor(order.status)} flex items-center gap-1`}>
              {getStatusIcon(order.status)}
              {getStatusText(order.status)}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Mensaje de estado */}
          {isActive && (
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
              <p className="text-sm text-primary font-medium">
                {getStatusMessage(order)}
              </p>
            </div>
          )}

          {/* Información del pedido */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Total Pagado</p>
              <p className="font-semibold text-primary text-lg">{formatPrice(order.total)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Productos</p>
              <p className="font-semibold">{order.items.length} items</p>
            </div>
            <div>
              <p className="text-muted-foreground">Horario de Recojo</p>
              <p className="font-semibold">
                {new Date(order.pickupTime).toLocaleTimeString('es-CL', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </p>
            </div>
          </div>

          {/* Productos del pedido */}
          <div className="bg-muted/50 rounded-lg p-4">
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <ShoppingCart className="h-4 w-4" />
              Productos Ordenados
            </h4>
            <div className="space-y-2">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between items-start">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{item.product.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatPrice(item.product.price)} × {item.quantity}
                    </p>
                    {item.notes && (
                      <p className="text-xs text-muted-foreground italic">
                        Nota: {item.notes}
                      </p>
                    )}
                  </div>
                  <p className="font-semibold text-sm">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
            
            {order.notes && (
              <>
                <Separator className="my-3" />
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Notas especiales:</p>
                  <p className="text-sm">{order.notes}</p>
                </div>
              </>
            )}
          </div>

          {/* Información de recojo - solo para pedidos activos */}
          {isActive && (
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-3">
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Información de Recojo
              </h4>
              <div className="text-sm space-y-1">
                <p><strong>Ubicación:</strong> Cafetería Principal - Primer Piso</p>
                <p><strong>Presenta:</strong> Número de pedido #{order.id.slice(-6)}</p>
                {order.status === 'ready' && (
                  <p className="text-accent font-medium">
                    ⏰ Tu pedido está listo para ser recogido
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Información de pago */}
          <div className="flex items-center justify-between text-sm border-t pt-3">
            <div className="flex items-center gap-2">
              <Receipt className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Método de pago:</span>
              <span className="font-medium capitalize">
                {order.paymentMethod === 'card' && 'Tarjeta'}
                {order.paymentMethod === 'cash' && 'Efectivo'}
                {order.paymentMethod === 'student_card' && 'Tarjeta Estudiantil'}
              </span>
            </div>
            <span className="text-muted-foreground text-xs">
              {formatDate(order.createdAt)}
            </span>
          </div>

          {/* Acción de progreso simulado - solo para testing */}
          {isActive && order.status !== 'ready' && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSimulateProgress(order.id)}
              className="w-full"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Simular Progreso (Demo)
            </Button>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Mis Pedidos</h1>
        <p className="text-muted-foreground">
          Revisa el estado y historial de tus pedidos
        </p>
      </div>

      {/* Lista de pedidos */}
      <div className="space-y-6">
        {sortedOrders.length > 0 ? (
          sortedOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))
        ) : (
          <div className="text-center py-12">
            <div className="bg-muted/50 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="h-12 w-12 text-muted-foreground/50" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No tienes pedidos aún</h3>
            <p className="text-muted-foreground mb-6">
              ¡Comienza explorando nuestro delicioso menú!
            </p>
            <Button className="bg-gradient-primary hover:opacity-90">
              Ver Menú
            </Button>
          </div>
        )}
      </div>

      {/* Información adicional */}
      {sortedOrders.length > 0 && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-lg">💡 Consejos Útiles</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Recibirás notificaciones cuando tu pedido cambie de estado</p>
            <p>• Presenta el número de pedido al personal para recoger tu orden</p>
            <p>• Los tiempos de preparación son estimados y pueden variar</p>
            <p>• Si tienes problemas, contacta al personal de la cafetería</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default UserOrders;