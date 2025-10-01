import React, { useState } from 'react';
import { useOrders } from '../contexts/OrderContext';
import { Order } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Search, 
  Clock, 
  ChefHat, 
  Bell, 
  CheckCircle,
  MoreHorizontal,
  Calendar,
  Filter
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { formatPrice, formatDate, getRelativeTime } from '../data/mockData';

const OrdersManagement = () => {
  const { orders, updateOrderStatus } = useOrders();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedTab, setSelectedTab] = useState<string>('pending');

  // Filtrar pedidos
  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.id.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Categorizar pedidos
  const pendingOrders = filteredOrders.filter(o => ['received', 'preparing', 'ready'].includes(o.status));
  const completedOrders = filteredOrders.filter(o => ['completed', 'cancelled'].includes(o.status));
  const allOrders = filteredOrders;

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
      ready: 'Listo',
      completed: 'Completado',
      cancelled: 'Cancelado'
    };
    return texts[status];
  };

  const getNextStatus = (currentStatus: Order['status']): Order['status'] | null => {
    const progression: { [key in Order['status']]: Order['status'] | null } = {
      received: 'preparing',
      preparing: 'ready',
      ready: 'completed',
      completed: null,
      cancelled: null
    };
    return progression[currentStatus];
  };

  const getStatusIcon = (status: Order['status']) => {
    const icons = {
      received: <Clock className="h-4 w-4" />,
      preparing: <ChefHat className="h-4 w-4" />,
      ready: <Bell className="h-4 w-4" />,
      completed: <CheckCircle className="h-4 w-4" />,
      cancelled: <CheckCircle className="h-4 w-4" />
    };
    return icons[status];
  };

  const handleStatusUpdate = (orderId: string, newStatus: Order['status']) => {
    updateOrderStatus(orderId, newStatus);
  };

  const OrderCard = ({ order }: { order: Order }) => {
    const nextStatus = getNextStatus(order.status);
    
    return (
      <Card className="shadow-soft hover:shadow-medium transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-primary rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  #{order.id.slice(-3)}
                </span>
              </div>
              <div>
                <CardTitle className="text-lg">{order.userName}</CardTitle>
                <CardDescription>{getRelativeTime(order.createdAt)}</CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className={`${getStatusColor(order.status)} flex items-center gap-1`}>
                {getStatusIcon(order.status)}
                {getStatusText(order.status)}
              </Badge>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {nextStatus && (
                    <DropdownMenuItem onClick={() => handleStatusUpdate(order.id, nextStatus)}>
                      Marcar como {getStatusText(nextStatus)}
                    </DropdownMenuItem>
                  )}
                  {order.status !== 'cancelled' && (
                    <DropdownMenuItem 
                      onClick={() => handleStatusUpdate(order.id, 'cancelled')}
                      className="text-destructive"
                    >
                      Cancelar Pedido
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Información del pedido */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Total</p>
              <p className="font-semibold text-primary">{formatPrice(order.total)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Productos</p>
              <p className="font-semibold">{order.items.length} items</p>
            </div>
            <div>
              <p className="text-muted-foreground">Recojo</p>
              <p className="font-semibold">
                {new Date(order.pickupTime).toLocaleTimeString('es-CL', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </p>
            </div>
          </div>

          {/* Productos del pedido */}
          <div className="bg-muted/50 rounded-lg p-3">
            <h4 className="font-medium mb-2 text-sm">Productos:</h4>
            <div className="space-y-1">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between items-center text-sm">
                  <span>{item.quantity}× {item.product.name}</span>
                  <span className="font-medium">{formatPrice(item.product.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            {order.notes && (
              <div className="mt-2 pt-2 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  <strong>Notas:</strong> {order.notes}
                </p>
              </div>
            )}
          </div>

          {/* Acciones rápidas */}
          {nextStatus && (
            <div className="flex gap-2">
              <Button
                onClick={() => handleStatusUpdate(order.id, nextStatus)}
                className="flex-1 bg-gradient-primary hover:opacity-90"
                size="sm"
              >
                {nextStatus === 'preparing' && 'Comenzar Preparación'}
                {nextStatus === 'ready' && 'Marcar Listo'}
                {nextStatus === 'completed' && 'Marcar Completado'}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Gestión de Pedidos</h1>
        <p className="text-muted-foreground">
          Administra y actualiza el estado de todos los pedidos
        </p>
      </div>

      {/* Filtros y búsqueda */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Buscar por nombre o número de pedido..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filtrar por estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="received">Recibidos</SelectItem>
                <SelectItem value="preparing">En Preparación</SelectItem>
                <SelectItem value="ready">Listos</SelectItem>
                <SelectItem value="completed">Completados</SelectItem>
                <SelectItem value="cancelled">Cancelados</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tabs de categorías */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="pending" className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Pendientes ({pendingOrders.length})
          </TabsTrigger>
          <TabsTrigger value="completed" className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            Completados ({completedOrders.length})
          </TabsTrigger>
          <TabsTrigger value="all" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Todos ({allOrders.length})
          </TabsTrigger>
        </TabsList>

        {/* Contenido de pedidos pendientes */}
        <TabsContent value="pending">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {pendingOrders.length > 0 ? (
              pendingOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <Clock className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                <h3 className="text-lg font-medium mb-2">No hay pedidos pendientes</h3>
                <p className="text-muted-foreground">
                  Todos los pedidos están completados o no hay pedidos nuevos
                </p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Contenido de pedidos completados */}
        <TabsContent value="completed">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {completedOrders.length > 0 ? (
              completedOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <CheckCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                <h3 className="text-lg font-medium mb-2">No hay pedidos completados</h3>
                <p className="text-muted-foreground">
                  Los pedidos completados aparecerán aquí
                </p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Contenido de todos los pedidos */}
        <TabsContent value="all">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {allOrders.length > 0 ? (
              allOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                <h3 className="text-lg font-medium mb-2">No se encontraron pedidos</h3>
                <p className="text-muted-foreground">
                  Intenta ajustar los filtros de búsqueda
                </p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default OrdersManagement;