/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { AuthProvider } from '../contexts/AuthContext';
import { CartProvider } from '../contexts/CartContext';
import { OrderProvider } from '../contexts/OrderContext';
import LoginPage from './LoginPage';
import Header from './Header';
import UserMenu from './UserMenu';
import CartSidebar from './CartSidebar';
import CheckoutPage from './CheckoutPage';
import OrderSuccessPage from './OrderSuccessPage';
import AdminDashboard from './AdminDashboard';
import OrdersManagement from './OrdersManagement';
import ProductsManagement from './ProductsManagement';
import UserOrders from './UserOrders';
import { useRouter } from 'next/navigation';

type UserPage = 'menu' | 'orders' | 'checkout' | 'success';
type AdminPage = 'dashboard' | 'orders' | 'products';

const AppContent = () => {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState<UserPage | AdminPage>(
    user?.role === 'admin' ? 'dashboard' : 'menu'
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [successOrderId, setSuccessOrderId] = useState<string>('');

  useEffect(()=>{
    if(!isLoading){
      if(!user){
        router.push('/login');
      }else if(user.role === 'admin'){
        router.push('/admin/dashboard');
      }else{
        router.push('/cliente/menu');
      }
    }
  }, [user, isLoading, router]);

  const isAdmin = user?.role === 'admin';

  const handleNavigation = (page: string) => {
    setCurrentPage(page as any);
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
    setCurrentPage(isAdmin ? 'dashboard' : 'orders');
  };

  if(isLoading){
    return(
      <div className='min-h-screen flex items-center justify-center'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-primary mx-auto mb-4'></div>
          <p className='text-muted-foreground'>Cargando...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <LoginPage />;
  }

  return (
    <div className="min-h-screen ">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigation}
        onCartClick={!isAdmin ? handleCartClick : undefined}
      />
      
      <main className="pb-6">
        {/* Páginas de usuario */}
        {!isAdmin && (
          <>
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
          </>
        )}

        {/* Páginas de administrador */}
        {isAdmin && (
          <>
            {currentPage === 'dashboard' && <AdminDashboard />}
            {currentPage === 'orders' && <OrdersManagement />}
            {currentPage === 'products' && <ProductsManagement />}
          </>
        )}
      </main>

      {/* Carrito lateral - solo para usuarios */}
      {!isAdmin && (
        <CartSidebar
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          //onCheckout={handleCheckout}
        />
      )}
    </div>
  );
};

const MainApp = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <OrderProvider>
          <AppContent />
        </OrderProvider>
      </CartProvider>
    </AuthProvider>
  );
};

export default MainApp;