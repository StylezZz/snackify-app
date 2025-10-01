import React, { useState, useMemo } from 'react';
import { Product } from '@/lib/types';
import ProductCard from './ProductCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Filter, Coffee, Utensils, Cake, Cookie } from 'lucide-react';
import { mockProducts } from '../data/mockData';

const UserMenu = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'time'>('name');

  // Categorías con iconos
  const categories = [
    { id: 'all', label: 'Todo', icon: Filter, count: mockProducts.length },
    { id: 'bebidas', label: 'Bebidas', icon: Coffee, count: mockProducts.filter(p => p.category === 'bebidas').length },
    { id: 'comidas', label: 'Comidas', icon: Utensils, count: mockProducts.filter(p => p.category === 'comidas').length },
    { id: 'postres', label: 'Postres', icon: Cake, count: mockProducts.filter(p => p.category === 'postres').length },
    { id: 'snacks', label: 'Snacks', icon: Cookie, count: mockProducts.filter(p => p.category === 'snacks').length },
  ];

  // Filtrar y ordenar productos
  const filteredProducts = useMemo(() => {
    let filtered = mockProducts.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory && product.available;
    });

    // Ordenar productos
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'time':
          return a.preparationTime - b.preparationTime;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header con búsqueda */}
      <div className="mb-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
            Menú de la Cafetería
          </h1>
          <p className="text-muted-foreground">
            Descubre nuestras deliciosas opciones preparadas con ingredientes frescos
          </p>
        </div>

        {/* Búsqueda */}
        <div className="relative max-w-md mx-auto mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Opciones de orden */}
        <div className="flex justify-center gap-2 mb-6">
          <Button 
            variant={sortBy === 'name' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSortBy('name')}
          >
            Nombre
          </Button>
          <Button 
            variant={sortBy === 'price' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSortBy('price')}
          >
            Precio
          </Button>
          <Button 
            variant={sortBy === 'time' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSortBy('time')}
          >
            Tiempo
          </Button>
        </div>
      </div>

      {/* Navegación por categorías */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
        <TabsList className="grid w-full grid-cols-5 mb-8">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <TabsTrigger 
                key={category.id} 
                value={category.id}
                className="flex flex-col gap-1 py-3"
              >
                <Icon className="h-4 w-4" />
                <span className="text-xs font-medium">{category.label}</span>
                <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                  {category.count}
                </Badge>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {/* Contenido de productos */}
        {categories.map((category) => (
          <TabsContent key={category.id} value={category.id}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <div className="text-muted-foreground">
                    <Filter className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium mb-2">No se encontraron productos</p>
                    <p className="text-sm">
                      {searchTerm 
                        ? 'Intenta con otros términos de búsqueda'
                        : 'No hay productos disponibles en esta categoría'
                      }
                    </p>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Estadísticas rápidas */}
      <div className="mt-12 bg-gradient-card rounded-lg p-6 text-center">
        <h3 className="text-lg font-semibold mb-4">¿Sabías que...?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
          <div>
            <p className="font-medium text-primary">⏱️ Tiempo promedio</p>
            <p>5-8 minutos de preparación</p>
          </div>
          <div>
            <p className="font-medium text-primary">🏆 Más popular</p>
            <p>Café Americano y Sandwich Club</p>
          </div>
          <div>
            <p className="font-medium text-primary">🌱 Opciones saludables</p>
            <p>Ensaladas y smoothies frescos</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserMenu;