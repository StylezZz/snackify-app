"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { storageService } from "@/lib/storage"
import type { Product } from "@/lib/mock-data"
import { Calendar, Save, RotateCcw, Coffee, Clock } from "lucide-react"

interface WeeklyMenu {
  [key: string]: string[] // day -> productIds
}

const DAYS_OF_WEEK = [
  { key: "monday", label: "Lunes" },
  { key: "tuesday", label: "Martes" },
  { key: "wednesday", label: "Miércoles" },
  { key: "thursday", label: "Jueves" },
  { key: "friday", label: "Viernes" },
  { key: "saturday", label: "Sábado" },
  { key: "sunday", label: "Domingo" },
]

export function WeeklyMenuManagement() {
  const [products, setProducts] = useState<Product[]>([])
  const [weeklyMenu, setWeeklyMenu] = useState<WeeklyMenu>({})
  const [selectedDay, setSelectedDay] = useState("monday")
  const [hasChanges, setHasChanges] = useState(false)

  useEffect(() => {
    const loadedProducts = storageService.getProducts()
    setProducts(loadedProducts)

    // Load existing weekly menu or create default
    const savedMenu = storageService.getWeeklyMenu()
    if (savedMenu) {
      setWeeklyMenu(savedMenu)
    } else {
      // Initialize with all products available every day
      const defaultMenu: WeeklyMenu = {}
      DAYS_OF_WEEK.forEach((day) => {
        defaultMenu[day.key] = loadedProducts.map((p) => p.id)
      })
      setWeeklyMenu(defaultMenu)
    }
  }, [])

  const toggleProductForDay = (dayKey: string, productId: string) => {
    setWeeklyMenu((prev) => {
      const dayProducts = prev[dayKey] || []
      const newDayProducts = dayProducts.includes(productId)
        ? dayProducts.filter((id) => id !== productId)
        : [...dayProducts, productId]

      const newMenu = {
        ...prev,
        [dayKey]: newDayProducts,
      }

      setHasChanges(true)
      return newMenu
    })
  }

  const selectAllForDay = (dayKey: string) => {
    setWeeklyMenu((prev) => ({
      ...prev,
      [dayKey]: products.map((p) => p.id),
    }))
    setHasChanges(true)
  }

  const clearAllForDay = (dayKey: string) => {
    setWeeklyMenu((prev) => ({
      ...prev,
      [dayKey]: [],
    }))
    setHasChanges(true)
  }

  const copyFromPreviousDay = (dayKey: string) => {
    const dayIndex = DAYS_OF_WEEK.findIndex((d) => d.key === dayKey)
    if (dayIndex > 0) {
      const previousDay = DAYS_OF_WEEK[dayIndex - 1].key
      setWeeklyMenu((prev) => ({
        ...prev,
        [dayKey]: [...(prev[previousDay] || [])],
      }))
      setHasChanges(true)
    }
  }

  const saveWeeklyMenu = () => {
    storageService.saveWeeklyMenu(weeklyMenu)
    setHasChanges(false)

    // Update product availability based on current day (map Date.getDay to Monday-first index)
    const todayIndex = (new Date().getDay() + 6) % 7 // convert Sunday=0..Saturday=6 to Monday=0..Sunday=6
    const todayKey = DAYS_OF_WEEK[todayIndex]?.key || "monday"
    const availableToday = weeklyMenu[todayKey] || []

    const updatedProducts = products.map((product) => ({
      ...product,
      available: availableToday.includes(product.id),
    }))

    storageService.saveProducts(updatedProducts)
    setProducts(updatedProducts)
  }

  const resetToDefault = () => {
    const defaultMenu: WeeklyMenu = {}
    DAYS_OF_WEEK.forEach((day) => {
      defaultMenu[day.key] = products.map((p) => p.id)
    })
    setWeeklyMenu(defaultMenu)
    setHasChanges(true)
  }

  const getProductsByCategory = () => {
    const categories = Array.from(new Set(products.map((p) => p.category)))
    return categories.map((category) => ({
      category,
      products: products.filter((p) => p.category === category),
    }))
  }

  const getSelectedCount = (dayKey: string) => {
    return weeklyMenu[dayKey]?.length || 0
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Calendar className="h-6 w-6" />
            Menú Semanal
          </h2>
          <p className="text-muted-foreground">Configura qué productos estarán disponibles cada día de la semana</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={resetToDefault}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Restaurar
          </Button>
          <Button onClick={saveWeeklyMenu} disabled={!hasChanges}>
            <Save className="h-4 w-4 mr-2" />
            Guardar Cambios
          </Button>
        </div>
      </div>

      {hasChanges && (
        <Card className="border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950">
          <CardContent className="pt-4">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              Tienes cambios sin guardar. No olvides hacer clic en (Guardar Cambios) para aplicar la configuración.
            </p>
          </CardContent>
        </Card>
      )}

      <Tabs value={selectedDay} onValueChange={setSelectedDay}>
        <TabsList className="grid w-full grid-cols-7">
          {DAYS_OF_WEEK.map((day) => (
            <TabsTrigger key={day.key} value={day.key} className="text-xs">
              <div className="text-center">
                <div>{day.label.slice(0, 3)}</div>
                <Badge variant="secondary" className="text-xs mt-1">
                  {getSelectedCount(day.key)}
                </Badge>
              </div>
            </TabsTrigger>
          ))}
        </TabsList>

        {DAYS_OF_WEEK.map((day) => (
          <TabsContent key={day.key} value={day.key} className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Coffee className="h-5 w-5" />
                    Menú para {day.label}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    {DAYS_OF_WEEK.findIndex((d) => d.key === day.key) > 0 && (
                      <Button variant="outline" size="sm" onClick={() => copyFromPreviousDay(day.key)}>
                        Copiar día anterior
                      </Button>
                    )}
                    <Button variant="outline" size="sm" onClick={() => selectAllForDay(day.key)}>
                      Seleccionar todo
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => clearAllForDay(day.key)}>
                      Limpiar todo
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  {getSelectedCount(day.key)} de {products.length} productos seleccionados
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {getProductsByCategory().map(({ category, products: categoryProducts }) => (
                    <div key={category} className="space-y-3">
                      <h3 className="font-semibold text-lg border-b pb-2">{category}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {categoryProducts.map((product) => {
                          const isSelected = weeklyMenu[day.key]?.includes(product.id) || false
                          return (
                            <div
                              key={product.id}
                              className={`flex items-center space-x-3 p-3 border rounded-lg transition-colors ${
                                isSelected ? "bg-primary/5 border-primary/20" : "hover:bg-muted/50"
                              }`}
                            >
                              <Checkbox
                                id={`${day.key}-${product.id}`}
                                checked={isSelected}
                                onCheckedChange={() => toggleProductForDay(day.key, product.id)}
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <label
                                    htmlFor={`${day.key}-${product.id}`}
                                    className="font-medium cursor-pointer truncate"
                                  >
                                    {product.name}
                                  </label>
                                  <Badge variant="outline" className="text-xs">
                                    ${product.price}
                                  </Badge>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                  <Clock className="h-3 w-3" />
                                  <span>{product.preparationTime} min</span>
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
