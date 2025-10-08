'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order, OrderSummary } from '@/lib/types';
import { mockOrders, generateId } from '@/data/mockData';
import { toast } from 'sonner';

interface OrderContextType {
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  getOrderById: (orderId: string) => Order | undefined;
  getUserOrders: (userId: string) => Order[];
  getOrderSummary: () => OrderSummary;
  simulateOrderProgress: (orderId: string) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(mockOrders);

  // Simular progreso automático de pedidos
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders(prevOrders => 
        prevOrders.map(order => {
          if (order.status === 'received') {
            // Cambiar a "preparing" después de 30 segundos
            const timeDiff = Date.now() - new Date(order.createdAt).getTime();
            if (timeDiff > 30000) {
              toast.success('Pedido en preparación', {
                description: `El pedido #${order.id.slice(-6)} está siendo preparado`
              });
              return { ...order, status: 'preparing' as const, updatedAt: new Date().toISOString() };
            }
          } else if (order.status === 'preparing') {
            // Cambiar a "ready" después del tiempo estimado
            const timeDiff = Date.now() - new Date(order.updatedAt).getTime();
            const estimatedTimeMs = (order.estimatedTime || 10) * 60 * 1000;
            if (timeDiff > estimatedTimeMs) {
              toast.success('Pedido listo', {
                description: `El pedido #${order.id.slice(-6)} está listo para recoger`
              });
              return { ...order, status: 'ready' as const, updatedAt: new Date().toISOString() };
            }
          }
          return order;
        })
      );
    }, 10000); // Verificar cada 10 segundos

    return () => clearInterval(interval);
  }, []);

  const createOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Order => {
    const newOrder: Order = {
      ...orderData,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setOrders(prevOrders => [newOrder, ...prevOrders]);
    
    toast.success('Pedido creado exitosamente', {
      description: `Tu pedido #${newOrder.id.slice(-6)} ha sido recibido`
    });

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId
          ? { ...order, status, updatedAt: new Date().toISOString() }
          : order
      )
    );

    const statusMessages = {
      received: 'recibido',
      preparing: 'en preparación',
      ready: 'listo para recoger',
      completed: 'completado',
      cancelled: 'cancelado'
    };

    toast.success('Estado actualizado', {
      description: `El pedido #${orderId.slice(-6)} está ${statusMessages[status]}`
    });
  };

  const getOrderById = (orderId: string): Order | undefined => {
    return orders.find(order => order.id === orderId);
  };

  const getUserOrders = (userId: string): Order[] => {
    return orders.filter(order => order.userId === userId);
  };

  const getOrderSummary = (): OrderSummary => {
    const today = new Date().toISOString().split('T')[0];
    const todayOrders = orders.filter(order => 
      order.createdAt.split('T')[0] === today
    );

    const totalRevenue = todayOrders.reduce((sum, order) => sum + order.total, 0);
    const averageOrderValue = todayOrders.length > 0 ? totalRevenue / todayOrders.length : 0;
    
    const completedOrders = todayOrders.filter(order => order.status === 'completed');
    const averagePreparationTime = completedOrders.length > 0 
      ? completedOrders.reduce((sum, order) => sum + (order.estimatedTime || 0), 0) / completedOrders.length
      : 0;

    const pendingOrders = orders.filter(order => 
      ['received', 'preparing', 'ready'].includes(order.status)
    ).length;

    return {
      totalOrders: orders.length,
      totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
      averageOrderValue,
      averagePreparationTime,
      todayOrders: todayOrders.length,
      pendingOrders
    };
  };

  const simulateOrderProgress = (orderId: string) => {
    const order = getOrderById(orderId);
    if (!order) return;

    // Simular progreso paso a paso con delays
    if (order.status === 'received') {
      setTimeout(() => updateOrderStatus(orderId, 'preparing'), 2000);
      setTimeout(() => updateOrderStatus(orderId, 'ready'), 5000);
    } else if (order.status === 'preparing') {
      setTimeout(() => updateOrderStatus(orderId, 'ready'), 3000);
    }
  };

  const value: OrderContextType = {
    orders,
    createOrder,
    updateOrderStatus,
    getOrderById,
    getUserOrders,
    getOrderSummary,
    simulateOrderProgress
  };

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
};