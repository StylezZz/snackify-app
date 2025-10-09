import { mockUsers, type User } from "./mock-data"

export class AuthService {
  private static instance: AuthService
  private currentUser: User | null = null

  private constructor() {
    // Load user from localStorage on initialization
    if (typeof window !== "undefined") {
      const savedUser = localStorage.getItem("currentUser")
      if (savedUser) {
        this.currentUser = JSON.parse(savedUser)
      }
    }
  }

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService()
    }
    return AuthService.instance
  }

  async login(email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const user = mockUsers.find((u) => u.email === email)

    if (!user) {
      return { success: false, error: "Usuario no encontrado" }
    }

    // In a real app, you'd verify the password hash
    // For demo purposes, any password works
    if (password.length < 3) {
      return { success: false, error: "Contraseña muy corta" }
    }

    this.currentUser = user
    if (typeof window !== "undefined") {
      localStorage.setItem("currentUser", JSON.stringify(user))
    }

    return { success: true, user }
  }

  logout(): void {
    this.currentUser = null
    if (typeof window !== "undefined") {
      localStorage.removeItem("currentUser")
    }
  }

  getCurrentUser(): User | null {
    return this.currentUser
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null
  }

  isAdmin(): boolean {
    return this.currentUser?.role === "admin"
  }

  // Función authenticate que maneja tanto token como credenciales
  async authenticate(credentials?: { email: string; password: string } | string): Promise<{ success: boolean; user?: User; error?: string }> {
    if (typeof credentials === "object" && credentials.email && credentials.password) {
      // Autenticación por credenciales (email/password)
      return await this.login(credentials.email, credentials.password)
    } else if (typeof credentials === "string") {
      // Autenticación por token
      // En una app real, validarías el token con el servidor
      // Por ahora, simplemente retornamos el usuario actual si existe
      if (this.currentUser) {
        return { success: true, user: this.currentUser }
      }
      return { success: false, error: "Token inválido" }
    } else {
      // Sin credenciales, verificar si hay usuario actual
      if (this.currentUser) {
        return { success: true, user: this.currentUser }
      }
      return { success: false, error: "No autenticado" }
    }
  }

  async setAuthCookie(user: User): Promise<void> {
    // En una app real, establecerías cookies seguras
    if (typeof window !== "undefined") {
      // Usando localStorage por simplicidad en el demo
      localStorage.setItem("currentUser", JSON.stringify(user))
      // También podrías usar document.cookie aquí
      document.cookie = `auth_token=${user.id}; path=/; max-age=86400; SameSite=Strict`
    }
    this.currentUser = user
  }

  clearAuthCookie(): void {
    if (typeof window !== "undefined") {
      document.cookie = "auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
    }
  }

  async removeAuthCookie(): Promise<void> {
    // Combinar logout y clearAuthCookie
    this.logout()
    this.clearAuthCookie()
  }
}

export const authService = AuthService.getInstance()

// Exportar funciones individuales para compatibilidad con la API
export const authenticate = (credentials?: { email: string; password: string } | string) => 
  authService.authenticate(credentials)

export const setAuthCookie = (user: User) => 
  authService.setAuthCookie(user)

export const clearAuthCookie = () => 
  authService.clearAuthCookie()

export const removeAuthCookie = () => 
  authService.removeAuthCookie()