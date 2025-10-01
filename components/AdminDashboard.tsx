import React from 'react';
import { useOrders } from '../contexts/OrderContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  ShoppingCart, 
  Clock, 
  DollarSign,
  Users,
  Coffee,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { formatPrice } from '../data/mockData';

const AdminDashboard = () => {
  const { orders, getOrderSummary } = useOrders();
  const summary = getOrderSummary();

  // Datos para los últimos pedidos
  const recentOrders = orders.slice(0, 5);
  
  // Estadísticas de estado de pedidos
  const ordersByStatus = {
    received: orders.filter(o => o.status === 'received').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    ready: orders.filter(o => o.status === 'ready').length,
    completed: orders.filter(o => o.status === 'completed').length,
  };

  // Productos más vendidos (simulado)
  const topProducts = [
    { name: 'Café Americano', sales: 45, revenue: 112500 },
    { name: 'Sandwich Club', sales: 28, revenue: 238000 },
    { name: 'Cappuccino', sales: 32, revenue: 112000 },
    { name: 'Ensalada César', sales: 18, revenue: 162000 },
  ];

  const getStatusColor = (status: string) => {
    const colors = {
      received: 'bg-blue-100 text-blue-800',
      preparing: 'bg-yellow-100 text-yellow-800',
      ready: 'bg-green-100 text-green-800',
      completed: 'bg-gray-100 text-gray-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard Administrativo</h1>
        <p className="text-muted-foreground">
          Panel de control para gestión de la cafetería universitaria
        </p>
      </div>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="shadow-soft">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pedidos Hoy</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{summary.todayOrders}</div>
            <p className="text-xs text-muted-foreground">
              +12% desde ayer
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ingresos Hoy</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {formatPrice(summary.totalRevenue)}
            </div>
            <p className="text-xs text-muted-foreground">
              +8% desde ayer
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pedidos Pendientes</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{summary.pendingOrders}</div>
            <p className="text-xs text-muted-foreground">
              Requieren atención
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tiempo Promedio</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {Math.round(summary.averagePreparationTime)}m
            </div>
            <p className="text-xs text-muted-foreground">
              Preparación promedio
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Estado de pedidos */}
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Estado de Pedidos
            </CardTitle>
            <CardDescription>
              Distribución actual de pedidos por estado
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className="bg-blue-100 text-blue-800">Recibidos</Badge>
                  <span className="text-sm">{ordersByStatus.received} pedidos</span>
                </div>
                <span className="font-semibold">{ordersByStatus.received}</span>
              </div>
              <Progress 
                value={(ordersByStatus.received / Math.max(orders.length, 1)) * 100} 
                className="h-2" 
              />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className="bg-yellow-100 text-yellow-800">En Preparación</Badge>
                  <span className="text-sm">{ordersByStatus.preparing} pedidos</span>
                </div>
                <span className="font-semibold">{ordersByStatus.preparing}</span>
              </div>
              <Progress 
                value={(ordersByStatus.preparing / Math.max(orders.length, 1)) * 100} 
                className="h-2" 
              />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-800">Listos</Badge>
                  <span className="text-sm">{ordersByStatus.ready} pedidos</span>
                </div>
                <span className="font-semibold">{ordersByStatus.ready}</span>
              </div>
              <Progress 
                value={(ordersByStatus.ready / Math.max(orders.length, 1)) * 100} 
                className="h-2" 
              />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className="bg-gray-100 text-gray-800">Completados</Badge>
                  <span className="text-sm">{ordersByStatus.completed} pedidos</span>
                </div>
                <span className="font-semibold">{ordersByStatus.completed}</span>
              </div>
              <Progress 
                value={(ordersByStatus.completed / Math.max(orders.length, 1)) * 100} 
                className="h-2" 
              />
            </div>
          </CardContent>
        </Card>

        {/* Productos más vendidos */}
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Coffee className="h-5 w-5" />
              Productos Más Vendidos
            </CardTitle>
            <CardDescription>
              Top productos del día
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={product.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 rounded-full w-8 h-8 flex items-center justify-center">
                      <span className="text-primary font-bold text-sm">{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.sales} vendidos</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatPrice(product.revenue)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pedidos recientes */}
      <Card className="mt-8 shadow-medium">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            Pedidos Recientes
          </CardTitle>
          <CardDescription>
            Últimos pedidos recibidos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentOrders.length > 0 ? (
              recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="bg-gradient-primary rounded-full w-10 h-10 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        #{order.id.slice(-3)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium">{order.userName}</p>
                      <p className="text-sm text-muted-foreground">
                        {order.items.length} productos • {formatPrice(order.total)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={getStatusColor(order.status)}>
                      {order.status === 'received' && 'Recibido'}
                      {order.status === 'preparing' && 'Preparando'}
                      {order.status === 'ready' && 'Listo'}
                      {order.status === 'completed' && 'Completado'}
                    </Badge>
                    <div className="text-right text-sm">
                      <p className="text-muted-foreground">
                        {new Date(order.createdAt).toLocaleTimeString('es-CL', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <ShoppingCart className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No hay pedidos recientes</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Alertas y notificaciones */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-warning/50 bg-warning/5">
          <CardHeader>
            <CardTitle className="text-warning flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Alertas Importantes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <p>• {summary.pendingOrders} pedidos pendientes requieren atención</p>
              <p>• Tiempo promedio de preparación: {Math.round(summary.averagePreparationTime)} min</p>
              <p>• Revisar inventario de productos populares</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-success/50 bg-success/5">
          <CardHeader>
            <CardTitle className="text-success flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Estado del Sistema
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <p>• ✅ Sistema de pagos funcionando</p>
              <p>• ✅ Notificaciones activas</p>
              <p>• ✅ Base de datos sincronizada</p>
              <p>• ✅ Todo operativo</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;