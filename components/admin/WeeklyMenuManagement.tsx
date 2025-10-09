/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  Calendar,
  Plus,
  Edit,
  Trash2,
  Upload,
  Download,
  Save,
  Eye,
  CheckCircle,
  Clock,
  DollarSign,
  AlertCircle,
  XCircle
} from "lucide-react"
import { toast } from "sonner"

interface WeeklyLunch {
  id: string
  name: string
  price: number
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday'
  week: string // YYYY-MM-DD formato de la fecha del lunes de esa semana
  description?: string
  isAvailable: boolean
  createdAt: string
}

interface WeekMenu {
  week: string
  monday?: WeeklyLunch
  tuesday?: WeeklyLunch
  wednesday?: WeeklyLunch
  thursday?: WeeklyLunch
  friday?: WeeklyLunch
}

const DAYS = [
  { key: 'monday', label: 'Lunes', color: 'bg-blue-50 border-blue-200' },
  { key: 'tuesday', label: 'Martes', color: 'bg-green-50 border-green-200' },
  { key: 'wednesday', label: 'Miércoles', color: 'bg-yellow-50 border-yellow-200' },
  { key: 'thursday', label: 'Jueves', color: 'bg-purple-50 border-purple-200' },
  { key: 'friday', label: 'Viernes', color: 'bg-pink-50 border-pink-200' },
] as const

export function WeeklyMenuManagement() {
  const [weekMenus, setWeekMenus] = useState<WeekMenu[]>([])
  const [currentWeek, setCurrentWeek] = useState<string>("")
  const [selectedWeek, setSelectedWeek] = useState<WeekMenu | null>(null)
  const [showAddLunchDialog, setShowAddLunchDialog] = useState(false)
  const [showWeekViewDialog, setShowWeekViewDialog] = useState(false)
  const [editingLunch, setEditingLunch] = useState<WeeklyLunch | null>(null)
  const [newLunch, setNewLunch] = useState<Partial<WeeklyLunch>>({
    name: "",
    price: 0,
    description: "",
    day: 'monday'
  })

  useEffect(() => {
    loadWeeklyMenus()
    setCurrentWeek(getCurrentWeekString())
  }, [])

  // Obtener el lunes de la semana actual en formato YYYY-MM-DD
  const getCurrentWeekString = () => {
    const today = new Date()
    const monday = new Date(today)
    monday.setDate(today.getDate() - today.getDay() + 1)
    return monday.toISOString().split('T')[0]
  }

  // Obtener el rango de fechas de una semana
  const getWeekDateRange = (weekString: string) => {
    const monday = new Date(weekString)
    const friday = new Date(monday)
    friday.setDate(monday.getDate() + 4)
    
    return {
      start: monday.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' }),
      end: friday.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' }),
      year: monday.getFullYear()
    }
  }

  const loadWeeklyMenus = () => {
    // Cargar desde localStorage o datos mock
    const stored = localStorage.getItem('weekly_menus')
    if (stored) {
      setWeekMenus(JSON.parse(stored))
    } else {
      // Datos mock para demostración
      const mockMenus = generateMockWeeklyMenus()
      setWeekMenus(mockMenus)
      localStorage.setItem('weekly_menus', JSON.stringify(mockMenus))
    }
  }

  const generateMockWeeklyMenus = (): WeekMenu[] => {
    const today = new Date()
    const menus: WeekMenu[] = []
    
    // Generar menús para las próximas 3 semanas
    for (let i = -1; i < 3; i++) {
      const weekStart = new Date(today)
      weekStart.setDate(today.getDate() - today.getDay() + 1 + (i * 7))
      const weekString = weekStart.toISOString().split('T')[0]
      
      const menu: WeekMenu = {
        week: weekString,
        monday: {
          id: `lunch-${weekString}-monday`,
          name: "Arroz con Pollo y Ensalada",
          price: 12.50,
          day: 'monday',
          week: weekString,
          description: "Arroz con pollo acompañado de ensalada mixta",
          isAvailable: true,
          createdAt: new Date().toISOString()
        },
        tuesday: {
          id: `lunch-${weekString}-tuesday`,
          name: "Lomo Saltado con Papas",
          price: 14.00,
          day: 'tuesday',
          week: weekString,
          description: "Lomo saltado con papas fritas y arroz",
          isAvailable: true,
          createdAt: new Date().toISOString()
        },
        wednesday: {
          id: `lunch-${weekString}-wednesday`,
          name: "Pescado a la Plancha",
          price: 13.50,
          day: 'wednesday',
          week: weekString,
          description: "Pescado a la plancha con quinoa y verduras",
          isAvailable: true,
          createdAt: new Date().toISOString()
        },
        thursday: {
          id: `lunch-${weekString}-thursday`,
          name: "Ají de Gallina con Arroz",
          price: 13.00,
          day: 'thursday',
          week: weekString,
          description: "Ají de gallina cremoso acompañado de arroz blanco",
          isAvailable: true,
          createdAt: new Date().toISOString()
        },
        friday: {
          id: `lunch-${weekString}-friday`,
          name: "Tallarines Rojos con Pollo",
          price: 11.50,
          day: 'friday',
          week: weekString,
          description: "Tallarines en salsa roja con trozos de pollo",
          isAvailable: true,
          createdAt: new Date().toISOString()
        }
      }
      
      menus.push(menu)
    }
    
    return menus
  }

  const saveWeeklyMenus = (menus: WeekMenu[]) => {
    setWeekMenus(menus)
    localStorage.setItem('weekly_menus', JSON.stringify(menus))
  }

  const handleAddLunch = () => {
    if (!newLunch.name || !newLunch.price || !newLunch.day) {
      toast.error("Por favor completa todos los campos")
      return
    }

    const lunch: WeeklyLunch = {
      id: `lunch-${currentWeek}-${newLunch.day}-${Date.now()}`,
      name: newLunch.name,
      price: newLunch.price,
      day: newLunch.day,
      week: currentWeek,
      description: newLunch.description || "",
      isAvailable: true,
      createdAt: new Date().toISOString()
    }

    const updatedMenus = [...weekMenus]
    const weekIndex = updatedMenus.findIndex(menu => menu.week === currentWeek)
    
    if (weekIndex >= 0) {
      updatedMenus[weekIndex] = {
        ...updatedMenus[weekIndex],
        [newLunch.day]: lunch
      }
    } else {
      const newWeekMenu: WeekMenu = {
        week: currentWeek,
        [newLunch.day]: lunch
      }
      updatedMenus.push(newWeekMenu)
    }

    saveWeeklyMenus(updatedMenus)
    setShowAddLunchDialog(false)
    setNewLunch({ name: "", price: 0, description: "", day: 'monday' })
    toast.success("Almuerzo agregado exitosamente")
  }

  const handleEditLunch = (lunch: WeeklyLunch) => {
    setEditingLunch(lunch)
    setNewLunch({
      name: lunch.name,
      price: lunch.price,
      description: lunch.description,
      day: lunch.day
    })
    setShowAddLunchDialog(true)
  }

  const handleUpdateLunch = () => {
    if (!editingLunch || !newLunch.name || !newLunch.price) {
      toast.error("Por favor completa todos los campos")
      return
    }

    const updatedLunch: WeeklyLunch = {
      ...editingLunch,
      name: newLunch.name,
      price: newLunch.price,
      description: newLunch.description || ""
    }

    const updatedMenus = weekMenus.map(menu => {
      if (menu.week === editingLunch.week) {
        return {
          ...menu,
          [editingLunch.day]: updatedLunch
        }
      }
      return menu
    })

    saveWeeklyMenus(updatedMenus)
    setShowAddLunchDialog(false)
    setEditingLunch(null)
    setNewLunch({ name: "", price: 0, description: "", day: 'monday' })
    toast.success("Almuerzo actualizado exitosamente")
  }

  const handleDeleteLunch = (lunch: WeeklyLunch) => {
    const updatedMenus = weekMenus.map(menu => {
      if (menu.week === lunch.week) {
        const updatedMenu = { ...menu }
        delete updatedMenu[lunch.day]
        return updatedMenu
      }
      return menu
    })

    saveWeeklyMenus(updatedMenus)
    toast.success("Almuerzo eliminado exitosamente")
  }

  const handleToggleAvailability = (lunch: WeeklyLunch) => {
    const updatedMenus = weekMenus.map(menu => {
      if (menu.week === lunch.week) {
        return {
          ...menu,
          [lunch.day]: {
            ...lunch,
            isAvailable: !lunch.isAvailable
          }
        }
      }
      return menu
    })

    saveWeeklyMenus(updatedMenus)
    toast.success(`Almuerzo ${lunch.isAvailable ? 'deshabilitado' : 'habilitado'}`)
  }

  const exportWeeklyMenuCSV = (weekMenu: WeekMenu) => {
    const { start, end, year } = getWeekDateRange(weekMenu.week)
    
    let csv = "Día,Fecha,Almuerzo,Precio,Descripción,Disponible\n"
    
    DAYS.forEach(({ key, label }) => {
      const lunch = weekMenu[key as keyof WeekMenu] as WeeklyLunch
      if (lunch) {
        const date = new Date(weekMenu.week)
        date.setDate(date.getDate() + DAYS.findIndex(d => d.key === key))
        
        csv += `${label},${date.toLocaleDateString('es-ES')},${lunch.name},S/. ${lunch.price.toFixed(2)},"${lunch.description}",${lunch.isAvailable ? 'Sí' : 'No'}\n`
      } else {
        const date = new Date(weekMenu.week)
        date.setDate(date.getDate() + DAYS.findIndex(d => d.key === key))
        csv += `${label},${date.toLocaleDateString('es-ES')},Sin menú,-,-,No\n`
      }
    })

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `menu_semanal_${start}_${end}_${year}.csv`
    link.click()
    
    toast.success("Menú exportado exitosamente")
  }

  const getCurrentWeekMenu = () => {
    return weekMenus.find(menu => menu.week === currentWeek)
  }

  const stats = {
    totalWeeks: weekMenus.length,
    currentWeekComplete: getCurrentWeekMenu() ? 
      DAYS.filter(day => getCurrentWeekMenu()![day.key as keyof WeekMenu]).length : 0,
    totalLunches: weekMenus.reduce((total, menu) => {
      return total + DAYS.filter(day => menu[day.key as keyof WeekMenu]).length
    }, 0),
    avgPrice: weekMenus.length > 0 ? 
      weekMenus.reduce((total, menu) => {
        const prices = DAYS.map(day => menu[day.key as keyof WeekMenu] as WeeklyLunch)
          .filter(Boolean)
          .map(lunch => lunch.price)
        return total + prices.reduce((sum, price) => sum + price, 0)
      }, 0) / weekMenus.reduce((total, menu) => {
        return total + DAYS.filter(day => menu[day.key as keyof WeekMenu]).length
      }, 0) : 0
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Gestión de Menú Semanal</h2>
          <p className="text-muted-foreground">
            Administra los almuerzos para cada día de la semana
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Importar Excel
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Importar Menú desde Excel</DialogTitle>
                <DialogDescription>
                  Funcionalidad de importación (próximamente)
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
          
          <Dialog open={showAddLunchDialog} onOpenChange={setShowAddLunchDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Agregar Almuerzo
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editingLunch ? 'Editar Almuerzo' : 'Agregar Nuevo Almuerzo'}
                </DialogTitle>
                <DialogDescription>
                  {editingLunch ? 'Modifica los datos del almuerzo' : 'Ingresa los datos del nuevo almuerzo'}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div>
                  <Label htmlFor="day">Día de la semana</Label>
                  <select
                    id="day"
                    value={newLunch.day}
                    onChange={(e) => setNewLunch({ ...newLunch, day: e.target.value as any })}
                    className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-md"
                    disabled={!!editingLunch}
                  >
                    {DAYS.map(({ key, label }) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="name">Nombre del almuerzo</Label>
                  <Input
                    id="name"
                    placeholder="Ej: Arroz con pollo y ensalada"
                    value={newLunch.name}
                    onChange={(e) => setNewLunch({ ...newLunch, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="price">Precio (S/.)</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.50"
                    placeholder="12.50"
                    value={newLunch.price}
                    onChange={(e) => setNewLunch({ ...newLunch, price: parseFloat(e.target.value) || 0 })}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Descripción (opcional)</Label>
                  <Input
                    id="description"
                    placeholder="Descripción del plato..."
                    value={newLunch.description}
                    onChange={(e) => setNewLunch({ ...newLunch, description: e.target.value })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => {
                  setShowAddLunchDialog(false)
                  setEditingLunch(null)
                  setNewLunch({ name: "", price: 0, description: "", day: 'monday' })
                }}>
                  Cancelar
                </Button>
                <Button onClick={editingLunch ? handleUpdateLunch : handleAddLunch}>
                  <Save className="h-4 w-4 mr-2" />
                  {editingLunch ? 'Actualizar' : 'Guardar'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Semanas Programadas</p>
                <p className="text-2xl font-bold">{stats.totalWeeks}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Semana Actual</p>
                <p className="text-2xl font-bold">{stats.currentWeekComplete}/5</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-orange-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total Almuerzos</p>
                <p className="text-2xl font-bold">{stats.totalLunches}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Precio Promedio</p>
                <p className="text-2xl font-bold">S/. {stats.avgPrice.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="current" className="space-y-4">
        <TabsList>
          <TabsTrigger value="current">Semana Actual</TabsTrigger>
          <TabsTrigger value="all">Todas las Semanas</TabsTrigger>
          <TabsTrigger value="planning">Planificación</TabsTrigger>
        </TabsList>

        <TabsContent value="current">
          <CurrentWeekView 
            weekMenu={getCurrentWeekMenu()} 
            currentWeek={currentWeek}
            onEditLunch={handleEditLunch}
            onDeleteLunch={handleDeleteLunch}
            onToggleAvailability={handleToggleAvailability}
            onExportWeek={() => getCurrentWeekMenu() && exportWeeklyMenuCSV(getCurrentWeekMenu()!)}
          />
        </TabsContent>

        <TabsContent value="all">
          <AllWeeksView 
            weekMenus={weekMenus}
            onViewWeek={(week) => {
              setSelectedWeek(week)
              setShowWeekViewDialog(true)
            }}
            onExportWeek={exportWeeklyMenuCSV}
            getWeekDateRange={getWeekDateRange}
          />
        </TabsContent>

        <TabsContent value="planning">
          <WeekPlanningView 
            weekMenus={weekMenus}
            onSelectWeek={setCurrentWeek}
            getWeekDateRange={getWeekDateRange}
          />
        </TabsContent>
      </Tabs>

      {/* Week View Dialog */}
      <Dialog open={showWeekViewDialog} onOpenChange={setShowWeekViewDialog}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Vista de Semana</DialogTitle>
            <DialogDescription>
              {selectedWeek && `Menú del ${getWeekDateRange(selectedWeek.week).start} al ${getWeekDateRange(selectedWeek.week).end}`}
            </DialogDescription>
          </DialogHeader>
          {selectedWeek && (
            <CurrentWeekView 
              weekMenu={selectedWeek} 
              currentWeek={selectedWeek.week}
              onEditLunch={handleEditLunch}
              onDeleteLunch={handleDeleteLunch}
              onToggleAvailability={handleToggleAvailability}
              onExportWeek={() => exportWeeklyMenuCSV(selectedWeek)}
              readOnly={true}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Componente para la vista de semana actual
function CurrentWeekView({ 
  weekMenu, 
  currentWeek, 
  onEditLunch, 
  onDeleteLunch, 
  onToggleAvailability, 
  onExportWeek,
  readOnly = false 
}: {
  weekMenu?: WeekMenu
  currentWeek: string
  onEditLunch: (lunch: WeeklyLunch) => void
  onDeleteLunch: (lunch: WeeklyLunch) => void
  onToggleAvailability: (lunch: WeeklyLunch) => void
  onExportWeek: () => void
  readOnly?: boolean
}) {
  const getWeekDateRange = (weekString: string) => {
    const monday = new Date(weekString)
    const friday = new Date(monday)
    friday.setDate(monday.getDate() + 4)
    
    return {
      start: monday.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' }),
      end: friday.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' }),
      year: monday.getFullYear()
    }
  }

  const { start, end } = getWeekDateRange(currentWeek)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">
            Menú Semanal: {start} - {end}
          </h3>
          <p className="text-sm text-muted-foreground">
            {weekMenu ? 
              `${DAYS.filter(day => weekMenu[day.key as keyof WeekMenu]).length} de 5 días programados` :
              'No hay menú programado para esta semana'
            }
          </p>
        </div>
        {weekMenu && !readOnly && (
          <Button variant="outline" onClick={onExportWeek}>
            <Download className="h-4 w-4 mr-2" />
            Exportar Semana
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {DAYS.map(({ key, label, color }) => {
          const lunch = weekMenu?.[key as keyof WeekMenu] as WeeklyLunch

          return (
            <Card key={key} className={`${color} ${!lunch ? 'border-dashed' : ''}`}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center justify-between">
                  {label}
                  {lunch && (
                    <Badge variant={lunch.isAvailable ? "default" : "secondary"}>
                      {lunch.isAvailable ? "Disponible" : "No disponible"}
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {lunch ? (
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-sm">{lunch.name}</h4>
                      <p className="text-2xl font-bold text-green-600">
                        S/. {lunch.price.toFixed(2)}
                      </p>
                      {lunch.description && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {lunch.description}
                        </p>
                      )}
                    </div>
                    {!readOnly && (
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1"
                          onClick={() => onEditLunch(lunch)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1"
                          onClick={() => onToggleAvailability(lunch)}
                        >
                          {lunch.isAvailable ? <XCircle className="h-3 w-3" /> : <CheckCircle className="h-3 w-3" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1"
                          onClick={() => onDeleteLunch(lunch)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <AlertCircle className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">Sin almuerzo</p>
                    {!readOnly && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Haz clic en Agregar Almuerzo
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {weekMenu && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Los almuerzos están programados para ser servidos durante el horario de almuerzo (12:00 PM - 2:00 PM).
            Los estudiantes pueden hacer pedidos con anticipación.
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}

// Componente para vista de todas las semanas
function AllWeeksView({ 
  weekMenus, 
  onViewWeek, 
  onExportWeek, 
  getWeekDateRange 
}: {
  weekMenus: WeekMenu[]
  onViewWeek: (week: WeekMenu) => void
  onExportWeek: (week: WeekMenu) => void
  getWeekDateRange: (week: string) => { start: string, end: string, year: number }
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Historial de Menús Semanales</h3>
        <Badge variant="outline">{weekMenus.length} semana{weekMenus.length !== 1 ? 's' : ''}</Badge>
      </div>

      <div className="grid gap-4">
        {weekMenus
          .sort((a, b) => new Date(b.week).getTime() - new Date(a.week).getTime())
          .map((weekMenu) => {
            const { start, end, year } = getWeekDateRange(weekMenu.week)
            const completedDays = DAYS.filter(day => weekMenu[day.key as keyof WeekMenu]).length
            const totalRevenue = DAYS
              .map(day => weekMenu[day.key as keyof WeekMenu] as WeeklyLunch)
              .filter(Boolean)
              .reduce((sum, lunch) => sum + lunch.price, 0)

            return (
              <Card key={weekMenu.week} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">
                          Semana del {start} - {end}, {year}
                        </h4>
                        <Badge variant={completedDays === 5 ? "default" : "secondary"}>
                          {completedDays}/5 días
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>📅 {completedDays} almuerzos programados</span>
                        <span>💰 Valor total: S/. {totalRevenue.toFixed(2)}</span>
                        <span>📊 Promedio: S/. {completedDays > 0 ? (totalRevenue / completedDays).toFixed(2) : '0.00'}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => onViewWeek(weekMenu)}>
                        <Eye className="h-4 w-4 mr-2" />
                        Ver
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => onExportWeek(weekMenu)}>
                        <Download className="h-4 w-4 mr-2" />
                        Exportar
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        
        {weekMenus.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No hay menús programados</h3>
              <p className="text-muted-foreground">
                Comienza agregando almuerzos para la semana actual
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

// Componente para planificación de semanas
function WeekPlanningView({ 
  weekMenus, 
  onSelectWeek, 
  getWeekDateRange 
}: {
  weekMenus: WeekMenu[]
  onSelectWeek: (week: string) => void
  getWeekDateRange: (week: string) => { start: string, end: string, year: number }
}) {
  // Generar próximas 4 semanas
  const upcomingWeeks = []
  const today = new Date()
  
  for (let i = 0; i < 4; i++) {
    const weekStart = new Date(today)
    weekStart.setDate(today.getDate() - today.getDay() + 1 + (i * 7))
    const weekString = weekStart.toISOString().split('T')[0]
    
    const existingMenu = weekMenus.find(menu => menu.week === weekString)
    const { start, end, year } = getWeekDateRange(weekString)
    const completedDays = existingMenu ? 
      DAYS.filter(day => existingMenu[day.key as keyof WeekMenu]).length : 0

    upcomingWeeks.push({
      week: weekString,
      start,
      end,
      year,
      completedDays,
      isCurrentWeek: i === 0,
      menu: existingMenu
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Planificación de Próximas Semanas</h3>
        <Badge variant="outline">Próximas 4 semanas</Badge>
      </div>

      <div className="grid gap-4">
        {upcomingWeeks.map((week) => (
          <Card 
            key={week.week} 
            className={`hover:shadow-md transition-shadow cursor-pointer ${week.isCurrentWeek ? 'ring-2 ring-blue-500' : ''}`}
            onClick={() => onSelectWeek(week.week)}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">
                      {week.isCurrentWeek && '⭐ '}
                      Semana del {week.start} - {week.end}, {week.year}
                      {week.isCurrentWeek && ' (Actual)'}
                    </h4>
                    <Badge 
                      variant={week.completedDays === 5 ? "default" : week.completedDays > 0 ? "secondary" : "outline"}
                    >
                      {week.completedDays}/5 días
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    {week.completedDays === 0 && <span>📝 Sin programar</span>}
                    {week.completedDays > 0 && week.completedDays < 5 && <span>⚠️ Incompleto</span>}
                    {week.completedDays === 5 && <span>✅ Completo</span>}
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  {week.completedDays > 0 ? 'Editar Semana' : 'Programar Semana'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          💡 <strong>Consejo:</strong> Programa los menús con al menos 1 semana de anticipación para que los estudiantes puedan hacer sus pedidos.
        </AlertDescription>
      </Alert>
    </div>
  )
}