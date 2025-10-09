/* eslint-disable @typescript-eslint/no-explicit-any */
import { type Order, type Product, type User, mockOrders, mockProducts, mockUsers } from "./mock-data"

export class StorageService {
  private static instance: StorageService

  private constructor() {}

  static getInstance(): StorageService {
    if (!StorageService.instance) {
      StorageService.instance = new StorageService()
    }
    return StorageService.instance
  }

  // Orders
  getOrders(): Order[] {
    if (typeof window === "undefined") return mockOrders
    const stored = localStorage.getItem("orders")
    return stored ? JSON.parse(stored) : mockOrders
  }

  saveOrder(order: Order): void {
    const orders = this.getOrders()
    const existingIndex = orders.findIndex((o) => o.id === order.id)

    if (existingIndex >= 0) {
      orders[existingIndex] = order
    } else {
      orders.push(order)
    }

    if (typeof window !== "undefined") {
      localStorage.setItem("orders", JSON.stringify(orders))
    }
  }

  updateOrderStatus(orderId: string, status: Order["status"]): void {
    const orders = this.getOrders()
    const order = orders.find((o) => o.id === orderId)
    if (order) {
      order.status = status
      if (typeof window !== "undefined") {
        localStorage.setItem("orders", JSON.stringify(orders))
      }
    }
  }

  // Products
  getProducts(): Product[] {
    if (typeof window === "undefined") return mockProducts
    const stored = localStorage.getItem("products")
    return stored ? JSON.parse(stored) : mockProducts
  }

  saveProduct(product: Product): void {
    const products = this.getProducts()
    const existingIndex = products.findIndex((p) => p.id === product.id)

    if (existingIndex >= 0) {
      products[existingIndex] = product
    } else {
      products.push(product)
    }

    if (typeof window !== "undefined") {
      localStorage.setItem("products", JSON.stringify(products))
    }
  }

  deleteProduct(productId: string): void {
    const products = this.getProducts().filter((p) => p.id !== productId)
    if (typeof window !== "undefined") {
      localStorage.setItem("products", JSON.stringify(products))
    }
  }

  saveProducts(products: Product[]): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("products", JSON.stringify(products))
    }
  }

  // Cart
  getCart(): { productId: string; quantity: number; notes?: string }[] {
    if (typeof window === "undefined") return []
    const stored = localStorage.getItem("cart")
    return stored ? JSON.parse(stored) : []
  }

  saveCart(cart: { productId: string; quantity: number; notes?: string }[]): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("cart", JSON.stringify(cart))
    }
  }

  clearCart(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem("cart")
    }
  }

  getWeeklyMenu(): { [key: string]: string[] } | null {
    if (typeof window === "undefined") return null
    const stored = localStorage.getItem("weeklyMenu")
    return stored ? JSON.parse(stored) : null
  }

  saveWeeklyMenu(weeklyMenu: { [key: string]: string[] }): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("weeklyMenu", JSON.stringify(weeklyMenu))
    }
  }

  saveOrderConfig(config: any): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("orderConfig", JSON.stringify(config))
    }
  }

  getOrderConfig(): any {
    if (typeof window === "undefined") return null
    const stored = localStorage.getItem("orderConfig")
    return stored ? JSON.parse(stored) : null
  }

  clearOrderConfig(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem("orderConfig")
    }
  }

  // Users
  getUsers(): User[] {
    if (typeof window === "undefined") return mockUsers
    const stored = localStorage.getItem("users")
    return stored ? JSON.parse(stored) : mockUsers
  }

  saveUser(user: User): void {
    const users = this.getUsers()
    const existingIndex = users.findIndex((u) => u.id === user.id)

    if (existingIndex >= 0) {
      users[existingIndex] = user
    } else {
      users.push(user)
    }

    if (typeof window !== "undefined") {
      localStorage.setItem("users", JSON.stringify(users))
    }
  }

  deleteUser(userId: string): void {
    const users = this.getUsers().filter((u) => u.id !== userId)
    if (typeof window !== "undefined") {
      localStorage.setItem("users", JSON.stringify(users))
    }
  }

  updateUserStatus(userId: string, status: "active" | "suspended" | "inactive"): void {
    const users = this.getUsers()
    const user = users.find((u) => u.id === userId)
    if (user) {
      user.accountStatus = status
      if (typeof window !== "undefined") {
        localStorage.setItem("users", JSON.stringify(users))
      }
    }
  }

  updateUserDebt(userId: string, amount: number): void {
    const users = this.getUsers()
    const user = users.find((u) => u.id === userId)
    if (user && user.accountType === "credit") {
      user.currentDebt = (user.currentDebt || 0) + amount
      if (typeof window !== "undefined") {
        localStorage.setItem("users", JSON.stringify(users))
      }
    }
  }

  getUserCreditOrders(userId: string): Order[] {
    const orders = this.getOrders()
    return orders.filter((order) => order.userId === userId && order.paymentStatus === "credit")
  }
}

export const storageService = StorageService.getInstance()
