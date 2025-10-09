"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { storageService } from "@/lib/storage"
import { type Order, type Product, salesData, categoryData } from "@/lib/mock-data"
import { ShoppingCart, DollarSign, Clock, Users, TrendingUp, Package, Bell, Settings } from "lucide-react"
import { OrdersManagement } from "./orders-management"
import { ProductsManagement } from "./products-management"
import { WeeklyMenuManagement } from "./weekly-menu-management"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

export function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([])
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    setOrders(storageService.getOrders())
    setProducts(storageService.getProducts())
  }, [])

  const todayOrders = orders.filter((order) => {
    const today = new Date().toDateString()
    return new Date(order.createdAt).toDateString() === today
  })

  const todayRevenue = todayOrders.reduce((sum, order) => sum + order.total, 0)
  const pendingOrders = orders.filter((order) => order.status === "pending" || order.status === "preparing")
  const avgPreparationTime = 8 // Mock average

  const stats = [
    {
      title: "Pedidos Hoy",
      value: todayOrders.length.toString(),
      icon: ShoppingCart,
      description: "+12% vs ayer",
      color: "text-primary",
    },
    {
      title: "Ingresos Hoy",
      value: `$${todayRevenue.toFixed(2)}`,
      icon: DollarSign,
      description: "+8% vs ayer",
      color: "text-success",
    },
    {
      title: "Tiempo Promedio",
      value: `${avgPreparationTime} min`,
      icon: Clock,
      description: "-2 min vs ayer",
      color: "text-warning",
    },
    {
      title: "Pedidos Pendientes",
      value: pendingOrders.length.toString(),
      icon: Users,
      description: "En preparación",
      color: "text-destructive",
    },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Dashboard Administrativo</h1>
          <p className="text-muted-foreground">Gestiona tu cafetería universitaria de manera eficiente</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4 mr-2" />
            Notificaciones
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Configuración
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Ventas de la Semana
            </CardTitle>
            <CardDescription>Ingresos y número de pedidos por día</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Line type="monotone" dataKey="ventas" stroke="hsl(var(--primary))" strokeWidth={2} name="Ventas ($)" />
                <Line type="monotone" dataKey="pedidos" stroke="hsl(var(--accent))" strokeWidth={2} name="Pedidos" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Ventas por Categoría
            </CardTitle>
            <CardDescription>Distribución de productos más vendidos</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {categoryData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-muted-foreground">
                    {item.name}: {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Management Tabs */}
      <Tabs defaultValue="orders" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="orders">Gestión de Pedidos</TabsTrigger>
          <TabsTrigger value="products">Gestión de Productos</TabsTrigger>
          <TabsTrigger value="weekly-menu">Menú Semanal</TabsTrigger>
        </TabsList>

        <TabsContent value="orders">
          <OrdersManagement />
        </TabsContent>

        <TabsContent value="products">
          <ProductsManagement />
        </TabsContent>

        <TabsContent value="weekly-menu">
          <WeeklyMenuManagement />
        </TabsContent>
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Gestión de Usuarios
            </CardTitle>
            <CardDescription>
              Administra usuarios e importa desde Excel
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" onClick={() => window.location.href = '/admin/users'}>
              Administrar Usuarios
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Reportes Avanzados
            </CardTitle>
            <CardDescription>
              Analíticas detalladas y reportes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">
              Ver Reportes
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Gestión de Almmuerzos de la semana
            </CardTitle>
            <CardDescription>
              Configura opciones y precios, así como las opciones
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" onClick={() => window.location.href = '/admin/weekly-menu'}>
              Gestionar Almuerzos
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
