"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { storageService } from "@/lib/storage"
import type { User, Order } from "@/lib/mock-data"
import {
  Users,
  Search,
  UserPlus,
  Upload,
  Download,
  Ban,
  CheckCircle,
  XCircle,
  Eye,
  AlertCircle,
  FileSpreadsheet,
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function UsersManagement() {
  const [users, setUsers] = useState<User[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterAccountType, setFilterAccountType] = useState<string>("all")
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [userOrders, setUserOrders] = useState<Order[]>([])
  const [showAddUserDialog, setShowAddUserDialog] = useState(false)
  const [showUserDetailsDialog, setShowUserDetailsDialog] = useState(false)
  const [newUser, setNewUser] = useState<Partial<User>>({
    name: "",
    email: "",
    role: "user",
    accountType: "regular",
    accountStatus: "active",
    studentId: "",
    phone: "",
    institution: "Universidad Nacional",
  })

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = () => {
    setUsers(storageService.getUsers())
  }

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.studentId?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = filterStatus === "all" || user.accountStatus === filterStatus
    const matchesAccountType = filterAccountType === "all" || user.accountType === filterAccountType

    return matchesSearch && matchesStatus && matchesAccountType && user.role !== "admin"
  })

  const creditUsers = filteredUsers.filter((user) => user.accountType === "credit")
  const usersWithDebt = creditUsers.filter((user) => (user.currentDebt || 0) > 0)

  const handleAddUser = () => {
    if (!newUser.name || !newUser.email) {
      alert("Por favor completa los campos obligatorios")
      return
    }

    const user: User = {
      id: `user-${Date.now()}`,
      name: newUser.name,
      email: newUser.email,
      role: "user",
      accountType: newUser.accountType || "regular",
      accountStatus: "active",
      studentId: newUser.studentId,
      phone: newUser.phone,
      institution: newUser.institution,
      enrollmentDate: new Date().toISOString(),
      creditLimit: newUser.accountType === "credit" ? newUser.creditLimit || 100 : undefined,
      currentDebt: 0,
    }

    storageService.saveUser(user)
    loadUsers()
    setShowAddUserDialog(false)
    setNewUser({
      name: "",
      email: "",
      role: "user",
      accountType: "regular",
      accountStatus: "active",
      studentId: "",
      phone: "",
      institution: "Universidad Nacional",
    })
  }

  const handleUpdateStatus = (userId: string, status: "active" | "suspended" | "inactive") => {
    storageService.updateUserStatus(userId, status)
    loadUsers()
  }

  const handleViewUserDetails = (user: User) => {
    setSelectedUser(user)
    const orders = storageService.getUserCreditOrders(user.id)
    setUserOrders(orders)
    setShowUserDetailsDialog(true)
  }

  const handleExportUserOrders = (user: User) => {
    const orders = storageService.getUserCreditOrders(user.id)
    const csvContent = [
      ["ID Pedido", "Fecha", "Productos", "Total", "Estado"],
      ...orders.map((order) => [
        order.id,
        new Date(order.createdAt).toLocaleDateString(),
        order.items.map((item) => `${item.productName} x${item.quantity}`).join("; "),
        `$${order.total.toFixed(2)}`,
        order.status,
      ]),
      ["", "", "TOTAL ADEUDADO:", `$${user.currentDebt?.toFixed(2) || "0.00"}`, ""],
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `pedidos-fiados-${user.name.replace(/\s+/g, "-")}-${Date.now()}.csv`
    a.click()
  }

  const handleImportUsers = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target?.result as string
      const lines = text.split("\n")
      // Skip header line
      lines.shift()

      for (let i = 0; i < lines.length; i++) {
        const values = lines[i].split(",")
        if (values.length < 3) continue

        const user: User = {
          id: `user-${Date.now()}-${i}`,
          name: values[0]?.trim() || "",
          email: values[1]?.trim() || "",
          role: "user",
          accountType: (values[2]?.trim() as "regular" | "credit") || "regular",
          accountStatus: "active",
          studentId: values[3]?.trim(),
          phone: values[4]?.trim(),
          institution: values[5]?.trim() || "Universidad Nacional",
          enrollmentDate: new Date().toISOString(),
          creditLimit: values[2]?.trim() === "credit" ? Number.parseFloat(values[6]) || 100 : undefined,
          currentDebt: 0,
        }

        storageService.saveUser(user)
      }

      loadUsers()
      alert("Usuarios importados exitosamente")
    }

    reader.readAsText(file)
  }

  const getStatusBadge = (status?: "active" | "suspended" | "inactive") => {
    switch (status) {
      case "active":
        return <Badge className="bg-success text-success-foreground">Activo</Badge>
      case "suspended":
        return <Badge className="bg-warning text-warning-foreground">Suspendido</Badge>
      case "inactive":
        return <Badge variant="destructive">Inactivo</Badge>
      default:
        return <Badge variant="secondary">Desconocido</Badge>
    }
  }

  const getAccountTypeBadge = (type?: "regular" | "credit") => {
    return type === "credit" ? (
      <Badge variant="outline" className="border-primary text-primary">
        Cuenta Fiada
      </Badge>
    ) : (
      <Badge variant="outline">Regular</Badge>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-balance">Gestión de Usuarios</h2>
          <p className="text-muted-foreground">Administra usuarios, cuentas fiadas y estados</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={showAddUserDialog} onOpenChange={setShowAddUserDialog}>
            <DialogTrigger asChild>
              <Button>
                <UserPlus className="h-4 w-4 mr-2" />
                Agregar Usuario
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Agregar Nuevo Usuario</DialogTitle>
                <DialogDescription>Completa la información del nuevo usuario</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre Completo *</Label>
                  <Input
                    id="name"
                    value={newUser.name}
                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                    placeholder="Juan Pérez"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Correo Electrónico *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                    placeholder="juan.perez@estudiante.edu"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="studentId">ID Estudiante</Label>
                  <Input
                    id="studentId"
                    value={newUser.studentId}
                    onChange={(e) => setNewUser({ ...newUser, studentId: e.target.value })}
                    placeholder="2024-0001"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input
                    id="phone"
                    value={newUser.phone}
                    onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                    placeholder="+51 987654321"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="institution">Institución</Label>
                  <Input
                    id="institution"
                    value={newUser.institution}
                    onChange={(e) => setNewUser({ ...newUser, institution: e.target.value })}
                    placeholder="Universidad Nacional"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountType">Tipo de Cuenta</Label>
                  <Select
                    value={newUser.accountType}
                    onValueChange={(value: "regular" | "credit") => setNewUser({ ...newUser, accountType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="regular">Regular</SelectItem>
                      <SelectItem value="credit">Cuenta Fiada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {newUser.accountType === "credit" && (
                  <div className="space-y-2">
                    <Label htmlFor="creditLimit">Límite de Crédito ($)</Label>
                    <Input
                      id="creditLimit"
                      type="number"
                      value={newUser.creditLimit || 100}
                      onChange={(e) => setNewUser({ ...newUser, creditLimit: Number.parseFloat(e.target.value) })}
                      placeholder="100"
                    />
                  </div>
                )}
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" onClick={() => setShowAddUserDialog(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleAddUser}>Agregar Usuario</Button>
              </div>
            </DialogContent>
          </Dialog>

          <Button variant="outline" asChild>
            <label htmlFor="import-users" className="cursor-pointer">
              <Upload className="h-4 w-4 mr-2" />
              Importar Excel
              <input
                id="import-users"
                type="file"
                accept=".csv,.xlsx"
                className="hidden"
                onChange={handleImportUsers}
              />
            </label>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Usuarios</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredUsers.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Cuentas Fiadas</CardTitle>
            <FileSpreadsheet className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{creditUsers.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Con Deuda</CardTitle>
            <AlertCircle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{usersWithDebt.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Deuda Total</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${creditUsers.reduce((sum, user) => sum + (user.currentDebt || 0), 0).toFixed(2)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre, email o ID estudiante..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="active">Activos</SelectItem>
                <SelectItem value="suspended">Suspendidos</SelectItem>
                <SelectItem value="inactive">Inactivos</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterAccountType} onValueChange={setFilterAccountType}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Tipo de cuenta" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los tipos</SelectItem>
                <SelectItem value="regular">Regular</SelectItem>
                <SelectItem value="credit">Cuenta Fiada</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">Todos ({filteredUsers.length})</TabsTrigger>
          <TabsTrigger value="credit">Cuentas Fiadas ({creditUsers.length})</TabsTrigger>
          <TabsTrigger value="debt">Con Deuda ({usersWithDebt.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Card>
            <CardHeader>
              <CardTitle>Todos los Usuarios</CardTitle>
              <CardDescription>Lista completa de usuarios registrados</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Usuario</TableHead>
                    <TableHead>ID Estudiante</TableHead>
                    <TableHead>Tipo de Cuenta</TableHead>
                    <TableHead>Deuda Actual</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{user.name}</div>
                          <div className="text-sm text-muted-foreground">{user.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>{user.studentId || "-"}</TableCell>
                      <TableCell>{getAccountTypeBadge(user.accountType)}</TableCell>
                      <TableCell>
                        {user.accountType === "credit" ? (
                          <div>
                            <div className="font-medium">${user.currentDebt?.toFixed(2) || "0.00"}</div>
                            <div className="text-xs text-muted-foreground">Límite: ${user.creditLimit?.toFixed(2)}</div>
                          </div>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                      <TableCell>{getStatusBadge(user.accountStatus)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleViewUserDetails(user)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          {user.accountStatus === "active" ? (
                            <Button variant="ghost" size="sm" onClick={() => handleUpdateStatus(user.id, "suspended")}>
                              <Ban className="h-4 w-4 text-warning" />
                            </Button>
                          ) : (
                            <Button variant="ghost" size="sm" onClick={() => handleUpdateStatus(user.id, "active")}>
                              <CheckCircle className="h-4 w-4 text-success" />
                            </Button>
                          )}
                          <Button variant="ghost" size="sm" onClick={() => handleUpdateStatus(user.id, "inactive")}>
                            <XCircle className="h-4 w-4 text-destructive" />
                          </Button>
                          {user.accountType === "credit" && (user.currentDebt || 0) > 0 && (
                            <Button variant="ghost" size="sm" onClick={() => handleExportUserOrders(user)}>
                              <Download className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="credit">
          <Card>
            <CardHeader>
              <CardTitle>Usuarios con Cuenta Fiada</CardTitle>
              <CardDescription>Usuarios que pueden realizar pedidos a crédito</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Usuario</TableHead>
                    <TableHead>ID Estudiante</TableHead>
                    <TableHead>Límite de Crédito</TableHead>
                    <TableHead>Deuda Actual</TableHead>
                    <TableHead>Disponible</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {creditUsers.map((user) => {
                    const available = (user.creditLimit || 0) - (user.currentDebt || 0)
                    return (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="text-sm text-muted-foreground">{user.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>{user.studentId || "-"}</TableCell>
                        <TableCell>${user.creditLimit?.toFixed(2)}</TableCell>
                        <TableCell>
                          <span className={(user.currentDebt || 0) > 0 ? "text-warning font-medium" : ""}>
                            ${user.currentDebt?.toFixed(2) || "0.00"}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className={available < 20 ? "text-destructive font-medium" : "text-success"}>
                            ${available.toFixed(2)}
                          </span>
                        </TableCell>
                        <TableCell>{getStatusBadge(user.accountStatus)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="sm" onClick={() => handleViewUserDetails(user)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            {(user.currentDebt || 0) > 0 && (
                              <Button variant="ghost" size="sm" onClick={() => handleExportUserOrders(user)}>
                                <Download className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="debt">
          <Card>
            <CardHeader>
              <CardTitle>Usuarios con Deuda Pendiente</CardTitle>
              <CardDescription>Usuarios que tienen pedidos fiados sin pagar</CardDescription>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Estos usuarios tienen deudas pendientes. Puedes exportar su historial de pedidos para solicitar el
                  pago.
                </AlertDescription>
              </Alert>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Usuario</TableHead>
                    <TableHead>ID Estudiante</TableHead>
                    <TableHead>Deuda Actual</TableHead>
                    <TableHead>Límite de Crédito</TableHead>
                    <TableHead>% Utilizado</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {usersWithDebt.map((user) => {
                    const percentUsed = ((user.currentDebt || 0) / (user.creditLimit || 1)) * 100
                    return (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="text-sm text-muted-foreground">{user.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>{user.studentId || "-"}</TableCell>
                        <TableCell>
                          <span className="text-warning font-medium">${user.currentDebt?.toFixed(2)}</span>
                        </TableCell>
                        <TableCell>${user.creditLimit?.toFixed(2)}</TableCell>
                        <TableCell>
                          <span className={percentUsed > 80 ? "text-destructive font-medium" : "text-warning"}>
                            {percentUsed.toFixed(0)}%
                          </span>
                        </TableCell>
                        <TableCell>{getStatusBadge(user.accountStatus)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="sm" onClick={() => handleViewUserDetails(user)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => handleExportUserOrders(user)}>
                              <Download className="h-4 w-4 mr-2" />
                              Exportar
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* User Details Dialog */}
      <Dialog open={showUserDetailsDialog} onOpenChange={setShowUserDetailsDialog}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Detalles del Usuario</DialogTitle>
            <DialogDescription>Información completa y historial de pedidos fiados</DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-6">
              {/* User Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Nombre</Label>
                  <p className="font-medium">{selectedUser.name}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Email</Label>
                  <p className="font-medium">{selectedUser.email}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">ID Estudiante</Label>
                  <p className="font-medium">{selectedUser.studentId || "-"}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Teléfono</Label>
                  <p className="font-medium">{selectedUser.phone || "-"}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Tipo de Cuenta</Label>
                  <div className="mt-1">{getAccountTypeBadge(selectedUser.accountType)}</div>
                </div>
                <div>
                  <Label className="text-muted-foreground">Estado</Label>
                  <div className="mt-1">{getStatusBadge(selectedUser.accountStatus)}</div>
                </div>
                {selectedUser.accountType === "credit" && (
                  <>
                    <div>
                      <Label className="text-muted-foreground">Límite de Crédito</Label>
                      <p className="font-medium">${selectedUser.creditLimit?.toFixed(2)}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Deuda Actual</Label>
                      <p className="font-medium text-warning">${selectedUser.currentDebt?.toFixed(2) || "0.00"}</p>
                    </div>
                  </>
                )}
              </div>

              {/* Credit Orders */}
              {selectedUser.accountType === "credit" && userOrders.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Pedidos Fiados ({userOrders.length})</h3>
                    <Button size="sm" onClick={() => handleExportUserOrders(selectedUser)}>
                      <Download className="h-4 w-4 mr-2" />
                      Exportar
                    </Button>
                  </div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID Pedido</TableHead>
                        <TableHead>Fecha</TableHead>
                        <TableHead>Productos</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Estado</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {userOrders.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-mono text-sm">{order.id}</TableCell>
                          <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <div className="text-sm">
                              {order.items.map((item, idx) => (
                                <div key={idx}>
                                  {item.productName} x{item.quantity}
                                </div>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell className="font-medium">${order.total.toFixed(2)}</TableCell>
                          <TableCell>
                            <Badge variant={order.status === "completed" ? "default" : "secondary"}>
                              {order.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                      <TableRow>
                        <TableCell colSpan={3} className="text-right font-semibold">
                          TOTAL ADEUDADO:
                        </TableCell>
                        <TableCell className="font-bold text-warning">
                          ${selectedUser.currentDebt?.toFixed(2) || "0.00"}
                        </TableCell>
                        <TableCell></TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              )}

              {selectedUser.accountType === "credit" && userOrders.length === 0 && (
                <Alert>
                  <AlertDescription>Este usuario no tiene pedidos fiados pendientes.</AlertDescription>
                </Alert>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
