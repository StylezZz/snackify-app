'use client';
import React from 'react';
import { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Plus } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';
import cafeAmericano from '@/public/img/cafe-americano.jpg';
import cappuccino from '@/public/img/cappuccino.jpg';
import smoothieFresa from '@/public/img/smoothie-fresa.jpg';
import sandwichClub from '@/public/img/sandwich-club.jpg';
import ensaladaCesar from '@/public/img/ensalada-cesar.jpg';
import brownieHelado from '@/public/img/brownie-helado.jpg';
import { StaticImageData } from 'next/image';

interface ProductCardProps {
  product: Product;
  showAddButton?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, showAddButton = true }) => {
  const { addItem } = useCart();

  const getProductImage = (imagePath: string) => {
    const imageMap: { [key: string]: string | StaticImageData } = {
      'public/img/cafe-americano.jpg': cafeAmericano,
      'public/img/cappuccino.jpg': cappuccino,
      'public/img/smoothie-fresa.jpg': smoothieFresa,
      'public/img/sandwich-club.jpg': sandwichClub,
      'public/img/ensalada-cesar.jpg': ensaladaCesar,
      'public/img/brownie-helado.jpg': brownieHelado,
    };
    return imageMap[imagePath] || '/api/placeholder/300/200';
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      bebidas: 'bg-blue-100 text-blue-800 border-blue-200',
      comidas: 'bg-green-100 text-green-800 border-green-200',
      postres: 'bg-pink-100 text-pink-800 border-pink-200',
      snacks: 'bg-yellow-100 text-yellow-800 border-yellow-200'
    };
    return colors[category as keyof typeof colors] || 'bg-secondary';
  };

  const formatPrice = (price: number) => {
    return `S/. ${(price / 100).toFixed(2)}`;
  };

  const handleAddToCart = () => {
    // pass the full product so addItem receives a Product (matches its parameter type)
    addItem(product);
    toast.success(`${product.name} agregado al carrito`);
  };

  return (
    <Card className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1 bg-gradient-card">
      <div className="relative overflow-hidden rounded-t-lg">
        <img
          src={
            typeof getProductImage(product.image) === 'string'
              ? getProductImage(product.image) as string
              : (getProductImage(product.image) as StaticImageData).src
          }
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {!product.available && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="destructive" className="text-lg px-4 py-2">
              No Disponible
            </Badge>
          </div>
        )}
        <Badge 
          className={`absolute top-3 left-3 ${getCategoryColor(product.category)}`}
        >
          {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
        </Badge>
      </div>

      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </CardTitle>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">
              {formatPrice(product.price)}
            </p>
          </div>
        </div>
        <CardDescription className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>{product.preparationTime} min</span>
        </div>
      </CardContent>

      {showAddButton && (
        <CardFooter className="pt-4">
          <Button
            onClick={handleAddToCart}
            disabled={!product.available}
            className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
            size="lg"
          >
            <Plus className="h-4 w-4 mr-2" />
            Agregar al carrito
          </Button>
        </CardFooter>
      )}
    </Card>
  );
};

export default ProductCard;