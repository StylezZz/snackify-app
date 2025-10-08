"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { authService } from "@/lib/auth"
import { Coffee, Loader2 } from "lucide-react"

interface LoginFormProps {
  onLogin: () => void
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const result = await authService.login(email, password)

    if (result.success) {
      onLogin()
    } else {
      setError(result.error || "Error al iniciar sesión")
    }

    setLoading(false)
  }

  const handleDemoLogin = async (role: "admin" | "user") => {
    const demoCredentials = {
      admin: { email: "admin@universidad.edu", password: "admin123" },
      user: { email: "juan.perez@estudiante.edu", password: "user123" },
    }

    setEmail(demoCredentials[role].email)
    setPassword(demoCredentials[role].password)

    setLoading(true)
    const result = await authService.login(demoCredentials[role].email, demoCredentials[role].password)

    if (result.success) {
      onLogin()
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <Coffee className="h-8 w-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">CafeteriaUni</CardTitle>
          <CardDescription>Sistema de Gestión de Pedidos Universitarios</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Correo Electrónico</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="usuario@universidad.edu"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
            {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Iniciar Sesión
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Cuentas de Demostración</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" onClick={() => handleDemoLogin("admin")} disabled={loading} className="text-xs">
              Demo Admin
            </Button>
            <Button variant="outline" onClick={() => handleDemoLogin("user")} disabled={loading} className="text-xs">
              Demo Usuario
            </Button>
          </div>

          <div className="text-xs text-muted-foreground text-center space-y-1">
            <p>
              <strong>Admin:</strong> admin@universidad.edu
            </p>
            <p>
              <strong>Usuario:</strong> juan.perez@estudiante.edu
            </p>
            <p>Cualquier contraseña funciona para la demo</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
