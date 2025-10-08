'use client';
import { CartProvider } from "@/contexts/CartContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { OrderProvider } from "@/contexts/OrderContext";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import LoginPage from "@/components/LoginPage";

function ClienteLayoutContent({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.push('/');
      } else if (user.role === 'admin') {
        router.push('/admin');
      }
    }
  }, [user, isLoading, router]);

  // Mostrar loader mientras verifica autenticación
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Si no hay usuario, mostrar login temporalmente mientras redirige
  if (!user) {
    return <LoginPage />;
  }

  // Si es admin, mostrar mensaje de redirección
  if (user.role === 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Redirigiendo...</h1>
          <p className="text-muted-foreground mb-4">
            Accediendo al panel de administrador...
          </p>
        </div>
      </div>
    );
  }

  return (
    <CartProvider>
      <OrderProvider>
        <div className="min-h-screen bg-background">
          {children}
        </div>
      </OrderProvider>
    </CartProvider>
  );
}

export default function ClienteLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <ClienteLayoutContent>
        {children}
      </ClienteLayoutContent>
    </AuthProvider>
  );
}