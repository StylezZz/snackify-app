export interface User {
  id: string
  name: string
  email: string
  role: 'user' | 'admin'
  studentId?: string
  faculty?: string
  status: 'active' | 'inactive'
  createdAt: string
  lastLogin?: string
  totalOrders?: number
  
  // Nuevos campos
  gradeLevel?: 'primaria' | 'secundaria' | 'graduado'
  gradeNumber?: number
  unpaidOrders?: number
  pendingAmount?: number
  unpaidOrdersList?: UnpaidOrder[]
}

export interface UnpaidOrder {
  id: string
  date: string
  items: string[]
  amount: number
  daysPending: number
}


export interface Product {
    id: string
    name: string
    description: string
    price: number
    category: 'bebidas' | 'snacks' | 'comidas' | 'postres'
    image: string
    available: boolean
    preparationTime: number
    createdAt: string
    updatedAt: string
}

export interface CartItem {
    product: Product
    quantity: number
    notes?: string
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  items: CartItem[];
  total: number;
  status: 'received' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  pickupTime: string;
  paymentMethod: 'card' | 'cash' | 'student_card';
  notes?: string;
  createdAt: string;
  updatedAt: string;
  estimatedTime?: number; // tiempo estimado en minutos
}

export interface OrderSummary {
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  averagePreparationTime: number;
  todayOrders: number;
  pendingOrders: number;
}

export interface PaymentData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
}