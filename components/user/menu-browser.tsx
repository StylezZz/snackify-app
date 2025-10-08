"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { storageService } from "@/lib/storage"
import type { Product } from "@/lib/mock-data"
import { Plus, Search, Filter, Clock, ShoppingCart } from "lucide-react"

interface MenuBrowserProps {
  onCartUpdate: () => void
}

export function MenuBrowser({ onCartUpdate }: MenuBrowserProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")

  useEffect(() => {
    const loadedProducts = storageService.getProducts().filter((p) => p.available)
    setProducts(loadedProducts)
    setFilteredProducts(loadedProducts)
  }, [])

  useEffect(() => {
    let filtered = products

    if (searchTerm) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter((product) => product.category === categoryFilter)
    }

    setFilteredProducts(filtered)
  }, [products, searchTerm, categoryFilter])

  const categories = Array.from(new Set(products.map((p) => p.category)))

  const addToCart = (productId: string) => {
    const cart = storageService.getCart()
    const existingItem = cart.find((item) => item.productId === productId)

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      cart.push({ productId, quantity: 1 })
    }

    storageService.saveCart(cart)
    onCartUpdate()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Menú Disponible</h2>
        <p className="text-muted-foreground">Descubre nuestros deliciosos productos</p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Buscar y Filtrar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar productos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Todas las categorías" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las categorías</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.length === 0 ? (
          <div className="col-span-full">
            <Card>
              <CardContent className="flex items-center justify-center py-12">
                <div className="text-center">
                  <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No hay productos disponibles</h3>
                  <p className="text-muted-foreground">
                    {searchTerm || categoryFilter !== "all"
                      ? "No se encontraron productos con los filtros aplicados"
                      : "No hay productos disponibles en este momento"}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          filteredProducts.map((product) => (
            <Card key={product.id} className="hover:shadow-lg transition-shadow group">
              <CardHeader className="pb-3">
                <div className="aspect-square relative mb-3 bg-muted rounded-lg overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                      {product.category}
                    </Badge>
                  </div>
                </div>
                <div>
                  <CardTitle className="text-lg text-balance">{product.name}</CardTitle>
                  <CardDescription className="text-sm mt-1 text-pretty">{product.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{product.preparationTime} min</span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</div>
                  </div>
                </div>

                {product.ingredients && (
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium">Ingredientes: </span>
                    {product.ingredients.join(", ")}
                  </div>
                )}

                <Button onClick={() => addToCart(product.id)} className="w-full" size="lg">
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar al Carrito
                </Button>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
