import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Coffee, 
  ShoppingCart, 
  User, 
  LogOut, 
  Settings,
  Bell,
  Menu 
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface HeaderProps {
  onCartClick?: () => void;
  onMenuClick?: () => void;
  currentPage?: string;
  onNavigate?: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  onCartClick, 
  onMenuClick, 
  currentPage = 'menu',
  onNavigate 
}) => {
  const { user, logout } = useAuth();
  const { getCartItemsCount } = useCart();
  const cartItemsCount = getCartItemsCount();

  const isAdmin = user?.role === 'admin';

  const navigationItems = isAdmin 
    ? [
        { id: 'dashboard', label: 'Dashboard', icon: Settings },
        { id: 'products', label: 'Productos', icon: Coffee },
        { id: 'orders', label: 'Pedidos', icon: ShoppingCart },
      ]
    : [
        { id: 'menu', label: 'Menú', icon: Coffee },
        { id: 'orders', label: 'Mis Pedidos', icon: ShoppingCart },
      ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-border shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo y título */}
          <div className="flex items-center gap-4">
            {onMenuClick && (
              <Button variant="ghost" size="sm" onClick={onMenuClick} className="lg:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            )}
            
            <div className="flex items-center gap-3">
              <div className="bg-gradient-primary rounded-full p-2">
                <Coffee className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">
                  Cafetería Universitaria
                </h1>
                <p className="text-xs text-muted-foreground hidden sm:block">
                  {isAdmin ? 'Panel Administrativo' : 'Sistema de Pedidos'}
                </p>
              </div>
            </div>
          </div>

          {/* Navegación central - solo desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  className={`gap-2 ${isActive ? 'bg-gradient-primary text-white' : ''}`}
                  onClick={() => onNavigate?.(item.id)}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Button>
              );
            })}
          </nav>

          {/* Acciones del usuario */}
          <div className="flex items-center gap-3">
            {/* Notificaciones */}
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-warning">
                2
              </Badge>
            </Button>

            {/* Carrito - solo para usuarios */}
            {!isAdmin && onCartClick && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onCartClick}
                className="relative"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartItemsCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-primary">
                    {cartItemsCount}
                  </Badge>
                )}
              </Button>
            )}

            {/* Menú del usuario */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <div className="bg-gradient-primary rounded-full p-1.5">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {isAdmin ? 'Administrador' : 'Estudiante'}
                    </p>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div>
                    <p className="font-medium">{user?.name}</p>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                
                {/* Navegación móvil */}
                <div className="lg:hidden">
                  {navigationItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.id;
                    
                    return (
                      <DropdownMenuItem
                        key={item.id}
                        onClick={() => onNavigate?.(item.id)}
                        className={isActive ? 'bg-muted' : ''}
                      >
                        <Icon className="h-4 w-4 mr-2" />
                        {item.label}
                      </DropdownMenuItem>
                    );
                  })}
                  <DropdownMenuSeparator />
                </div>

                <DropdownMenuItem onClick={logout} className="text-destructive">
                  <LogOut className="h-4 w-4 mr-2" />
                  Cerrar Sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;