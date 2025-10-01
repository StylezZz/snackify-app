import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Coffee, Users, Clock, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

const LoginPage = () => {
  const { login, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      toast("Error");
      return;
    }

    const success = await login(formData.email, formData.password);
    if (!success) {
      toast("Error de autenticación");
    }
  };

  const handleQuickLogin = (email: string, password: string) => {
    setFormData({ email, password });
    login(email, password);
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
              <Coffee className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white">Cafetería Universitaria</h1>
          </div>
          <p className="text-white/90 text-lg">
            Sistema de gestión de pedidos para optimizar tu experiencia gastronómica
          </p>
        </div>

        {/* Features highlight */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardContent className="pt-6 text-center">
              <Clock className="h-8 w-8 mx-auto mb-2 text-primary-foreground" />
              <h3 className="font-semibold mb-1">Pedidos Rápidos</h3>
              <p className="text-sm text-white/80">Reduce tiempos de espera</p>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardContent className="pt-6 text-center">
              <Users className="h-8 w-8 mx-auto mb-2 text-primary-foreground" />
              <h3 className="font-semibold mb-1">Gestión Inteligente</h3>
              <p className="text-sm text-white/80">Para administradores</p>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardContent className="pt-6 text-center">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-primary-foreground" />
              <h3 className="font-semibold mb-1">Seguimiento</h3>
              <p className="text-sm text-white/80">En tiempo real</p>
            </CardContent>
          </Card>
        </div>

        {/* Login Form */}
        <div className="flex justify-center">
          <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle>Iniciar Sesión</CardTitle>
              <CardDescription>
                Accede a tu cuenta para comenzar a gestionar pedidos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Iniciar Sesión</TabsTrigger>
                  <TabsTrigger value="demo">Cuentas Demo</TabsTrigger>
                </TabsList>
                
                <TabsContent value="login" className="space-y-4">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="usuario@ejemplo.com"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Contraseña</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                        required
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-primary hover:opacity-90"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                    </Button>
                  </form>
                </TabsContent>
                
                <TabsContent value="demo" className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-4 bg-muted rounded-lg">
                      <h4 className="font-medium mb-2 text-primary">👨‍💼 Administrador</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Acceso completo a gestión de productos, pedidos y estadísticas
                      </p>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => handleQuickLogin('admin@cafeteria.edu', 'admin123')}
                        disabled={isLoading}
                      >
                        Ingresar como Administrador
                      </Button>
                    </div>
                    
                    <div className="p-4 bg-muted rounded-lg">
                      <h4 className="font-medium mb-2 text-primary">👨‍🎓 Estudiante</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Realizar pedidos, seguimiento y historial personal
                      </p>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => handleQuickLogin('juan.perez@estudiante.edu', 'student123')}
                        disabled={isLoading}
                      >
                        Ingresar como Estudiante
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-white/70">
          <p className="text-sm">
            Demo funcional de sistema de pedidos de cafetería universitaria
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;