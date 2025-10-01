import React, { useState } from 'react';
import { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Coffee,
  Utensils,
  Cake,
  Cookie,
  ImageIcon
} from 'lucide-react';
import { mockProducts, formatPrice, generateId } from '../data/mockData';
import ProductCard from './ProductCard';
import { toast } from 'sonner';

const ProductsManagement = () => {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Estado del formulario
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'bebidas' as Product['category'],
    preparationTime: '',
    available: true
  });

  // Categorías con iconos
  const categories = [
    { id: 'all', label: 'Todos', icon: Search, count: products.length },
    { id: 'bebidas', label: 'Bebidas', icon: Coffee, count: products.filter(p => p.category === 'bebidas').length },
    { id: 'comidas', label: 'Comidas', icon: Utensils, count: products.filter(p => p.category === 'comidas').length },
    { id: 'postres', label: 'Postres', icon: Cake, count: products.filter(p => p.category === 'postres').length },
    { id: 'snacks', label: 'Snacks', icon: Cookie, count: products.filter(p => p.category === 'snacks').length },
  ];

  // Filtrar productos
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category: 'bebidas',
      preparationTime: '',
      available: true
    });
  };

  const handleCreate = () => {
    if (!formData.name || !formData.price || !formData.preparationTime) {
      toast(
 "Por favor completa todos los campos requeridos",
);
      return;
    }

    const newProduct: Product = {
      id: generateId(),
      name: formData.name,
      description: formData.description,
      price: parseInt(formData.price),
      category: formData.category,
      image: '/api/placeholder/300/200',
      available: formData.available,
      preparationTime: parseInt(formData.preparationTime),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setProducts(prev => [newProduct, ...prev]);
    setIsCreateDialogOpen(false);
    resetForm();

    toast("Producto creado");
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      category: product.category,
      preparationTime: product.preparationTime.toString(),
      available: product.available
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdate = () => {
    if (!editingProduct || !formData.name || !formData.price || !formData.preparationTime) {
      toast("Por favor completa todos los campos requeridos");
      return;
    }

    const updatedProduct: Product = {
      ...editingProduct,
      name: formData.name,
      description: formData.description,
      price: parseInt(formData.price),
      category: formData.category,
      preparationTime: parseInt(formData.preparationTime),
      available: formData.available,
      updatedAt: new Date().toISOString(),
    };

    setProducts(prev => prev.map(p => p.id === editingProduct.id ? updatedProduct : p));
    setIsEditDialogOpen(false);
    setEditingProduct(null);
    resetForm();

    toast("Producto actualizado");
  };

  const handleDelete = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      setProducts(prev => prev.filter(p => p.id !== productId));
      toast(`Producto eliminado: ${product.name} ha sido eliminado del menú`);
    }
  };

  const toggleAvailability = (productId: string) => {
    setProducts(prev => prev.map(p => 
      p.id === productId 
        ? { ...p, available: !p.available, updatedAt: new Date().toISOString() }
        : p
    ));
  };

  const ProductManagementCard = ({ product }: { product: Product }) => (
    <Card className="shadow-soft hover:shadow-medium transition-shadow">
      <div className="relative">
        <img
          src="/api/placeholder/300/200"
          alt={product.name}
          className="w-full h-32 object-cover rounded-t-lg"
        />
        <Badge 
          className={`absolute top-2 left-2 ${
            product.available 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}
        >
          {product.available ? 'Disponible' : 'No Disponible'}
        </Badge>
        <Badge 
          className="absolute top-2 right-2 bg-primary/90 text-white"
        >
          {product.category}
        </Badge>
      </div>
      
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{product.name}</CardTitle>
        <CardDescription className="line-clamp-2">
          {product.description}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-primary">
            {formatPrice(product.price)}
          </span>
          <span className="text-sm text-muted-foreground">
            {product.preparationTime} min
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Switch
              checked={product.available}
              onCheckedChange={() => toggleAvailability(product.id)}
            />
            <Label className="text-sm">Disponible</Label>
          </div>
          
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleEdit(product)}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleDelete(product.id)}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const ProductFormDialog = ({ 
    isOpen, 
    onClose, 
    onSubmit, 
    title, 
    description 
  }: {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: () => void;
    title: string;
    description: string;
  }) => (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Nombre del producto *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Ej: Café Americano"
            />
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="description">Descripción</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe el producto..."
              className="min-h-[80px]"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="price">Precio (CLP) *</Label>
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                placeholder="2500"
              />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="preparationTime">Tiempo (min) *</Label>
              <Input
                id="preparationTime"
                type="number"
                value={formData.preparationTime}
                onChange={(e) => setFormData(prev => ({ ...prev, preparationTime: e.target.value }))}
                placeholder="5"
              />
            </div>
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="category">Categoría</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => setFormData(prev => ({ ...prev, category: value as Product['category'] }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bebidas">Bebidas</SelectItem>
                <SelectItem value="comidas">Comidas</SelectItem>
                <SelectItem value="postres">Postres</SelectItem>
                <SelectItem value="snacks">Snacks</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center space-x-2">
            <Switch
              checked={formData.available}
              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, available: checked }))}
            />
            <Label>Producto disponible</Label>
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={onSubmit} className="bg-gradient-primary hover:opacity-90">
            {editingProduct ? 'Actualizar' : 'Crear'} Producto
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Gestión de Productos</h1>
          <p className="text-muted-foreground">
            Administra el menú de la cafetería
          </p>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary hover:opacity-90">
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Producto
            </Button>
          </DialogTrigger>
        </Dialog>
      </div>

      {/* Filtros y búsqueda */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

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

        {/* Vista de gestión */}
        {categories.map((category) => (
          <TabsContent key={category.id} value={category.id}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductManagementCard key={product.id} product={product} />
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <div className="text-muted-foreground">
                    <ImageIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium mb-2">No se encontraron productos</p>
                    <p className="text-sm">
                      {searchTerm 
                        ? 'Intenta con otros términos de búsqueda'
                        : 'No hay productos en esta categoría'
                      }
                    </p>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Diálogos de formulario */}
      <ProductFormDialog
        isOpen={isCreateDialogOpen}
        onClose={() => {
          setIsCreateDialogOpen(false);
          resetForm();
        }}
        onSubmit={handleCreate}
        title="Crear Nuevo Producto"
        description="Agrega un nuevo producto al menú de la cafetería"
      />

      <ProductFormDialog
        isOpen={isEditDialogOpen}
        onClose={() => {
          setIsEditDialogOpen(false);
          setEditingProduct(null);
          resetForm();
        }}
        onSubmit={handleUpdate}
        title="Editar Producto"
        description="Modifica la información del producto"
      />
    </div>
  );
};

export default ProductsManagement;