'use client';
import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import Header from '@/components/Header';
import UserMenu from '@/components/UserMenu';
import CartSidebar from '@/components/CartSidebar';
import CheckoutPage from '@/components/CheckoutPage';
import OrderSuccessPage from '@/components/OrderSuccessPage';
import UserOrders from '@/components/UserOrders';
import LoginPage from '@/components/LoginPage';

type ClientePage = 'menu' | 'orders' | 'checkout' | 'success';

export default function ClientePage() {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState<ClientePage>('menu');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [successOrderId, setSuccessOrderId] = useState<string>('');

  const handleNavigation = (page: string) => {
    setCurrentPage(page as ClientePage);
    setIsCartOpen(false);
  };

  const handleCartClick = () => {
    setIsCartOpen(true);
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setCurrentPage('checkout');
  };

  const handleCheckoutBack = () => {
    setCurrentPage('menu');
    setIsCartOpen(true);
  };

  const handleOrderSuccess = (orderId: string) => {
    setSuccessOrderId(orderId);
    setCurrentPage('success');
  };

  const handleSuccessContinue = () => {
    setCurrentPage('orders');
  };

  // Si no hay usuario autenticado, mostrar página de login
  if (!user) {
    return <LoginPage />;
  }

  // Verificar que sea un usuario cliente (no admin)
  if (user.role === 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Acceso Restringido</h1>
          <p className="text-muted-foreground mb-4">
            Esta sección es solo para estudiantes y clientes.
          </p>
          <a 
            href="/admin" 
            className="text-primary hover:underline"
          >
            Ir al panel de administrador
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header de navegación */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigation}
        onCartClick={handleCartClick}
      />

      {/* Contenido principal */}
      <main className="pb-6">
        {currentPage === 'menu' && <UserMenu />}
        {currentPage === 'orders' && <UserOrders />}
        {currentPage === 'checkout' && (
          <CheckoutPage 
            onBack={handleCheckoutBack}
            onSuccess={handleOrderSuccess}
          />
        )}
        {currentPage === 'success' && (
          <OrderSuccessPage
            orderId={successOrderId}
            onContinue={handleSuccessContinue}
          />
        )}
      </main>

      {/* Carrito lateral */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />
    </div>
  );
}