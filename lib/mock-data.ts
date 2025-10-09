export interface User {
  id: string
  email: string
  name: string
  role: "admin" | "user"
  avatar?: string
  // Campos adicionales para gestión de usuarios
  studentId?: string
  phone?: string
  institution?: string
  accountType?: "regular" | "credit"
  accountStatus?: "active" | "suspended" | "inactive"
  enrollmentDate?: string
  creditLimit?: number
  currentDebt?: number
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
  available: boolean
  preparationTime: number // in minutes
  ingredients?: string[]
}

export interface OrderConfig {
  type: "personal" | "for-someone" | "gift"
  recipientName?: string
  recipientPhone?: string
  giftMessage?: string
  specialInstructions?: string
}

export interface PaymentData {
  method: string
  cardNumber: string
  transactionId: string
  timestamp: string
}

export interface Order {
  id: string
  userId: string
  userName: string
  items: OrderItem[]
  total: number
  status: "pending" | "preparing" | "ready" | "completed" | "cancelled"
  pickupTime: string
  createdAt: string
  estimatedReady: string
  orderConfig?: OrderConfig
  specialInstructions?: string
  paymentStatus?: "paid" | "credit" | "pending"
}

export interface OrderItem {
  productId: string
  productName: string
  quantity: number
  price: number
  notes?: string
}

export const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@universidad.edu",
    name: "María González",
    role: "admin",
    avatar: "/admin-woman.png",
  },
  {
    id: "2",
    email: "juan.perez@estudiante.edu",
    name: "Juan Pérez",
    role: "user",
    avatar: "/student-man.jpg",
    studentId: "2024-0001",
    phone: "+51 987654321",
    institution: "Universidad Nacional",
    accountType: "credit",
    accountStatus: "active",
    enrollmentDate: "2024-01-15T08:00:00.000Z",
    creditLimit: 150.00,
    currentDebt: 45.50,
  },
  {
    id: "3",
    email: "ana.martinez@estudiante.edu",
    name: "Ana Martínez",
    role: "user",
    avatar: "/student-woman.png",
    studentId: "2024-0002",
    phone: "+51 912345678",
    institution: "Universidad Nacional",
    accountType: "credit",
    accountStatus: "active",
    enrollmentDate: "2024-01-20T08:00:00.000Z",
    creditLimit: 100.00,
    currentDebt: 78.25,
  },
  {
    id: "4",
    email: "carlos.rodriguez@estudiante.edu",
    name: "Carlos Rodríguez",
    role: "user",
    studentId: "2024-0003",
    phone: "+51 998877665",
    institution: "Universidad Nacional",
    accountType: "regular",
    accountStatus: "active",
    enrollmentDate: "2024-02-01T08:00:00.000Z",
  },
  {
    id: "5",
    email: "lucia.torres@estudiante.edu",
    name: "Lucía Torres",
    role: "user",
    studentId: "2024-0004",
    phone: "+51 955443322",
    institution: "Universidad Nacional",
    accountType: "credit",
    accountStatus: "suspended",
    enrollmentDate: "2024-01-10T08:00:00.000Z",
    creditLimit: 80.00,
    currentDebt: 85.75, // Sobre el límite
  },
  {
    id: "6",
    email: "miguel.santos@estudiante.edu",
    name: "Miguel Santos",
    role: "user",
    studentId: "2024-0005",
    phone: "+51 966778899",
    institution: "Universidad Nacional",
    accountType: "credit",
    accountStatus: "active",
    enrollmentDate: "2024-02-15T08:00:00.000Z",
    creditLimit: 120.00,
    currentDebt: 25.00,
  },
]

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Café Americano",
    description: "Café negro recién preparado, ideal para comenzar el día",
    price: 2.5,
    category: "Bebidas Calientes",
    image: "/img/american-coffee-cup.jpg",
    available: true,
    preparationTime: 3,
    ingredients: ["Café arábica", "Agua filtrada"],
  },
  {
    id: "2",
    name: "Cappuccino",
    description: "Espresso con leche vaporizada y espuma cremosa",
    price: 3.75,
    category: "Bebidas Calientes",
    image: "/img/cappuccino-coffee.png",
    available: true,
    preparationTime: 5,
    ingredients: ["Espresso", "Leche", "Espuma de leche"],
  },
  {
    id: "9",
    name: "Latte",
    description: "Espresso suave con abundante leche vaporizada",
    price: 3.5,
    category: "Bebidas Calientes",
    image: "/img/latte-coffee-art.jpg",
    available: true,
    preparationTime: 4,
    ingredients: ["Espresso", "Leche vaporizada"],
  },
  {
    id: "10",
    name: "Mocha",
    description: "Espresso con chocolate caliente y crema batida",
    price: 4.25,
    category: "Bebidas Calientes",
    image: "/img/mocha-coffee-chocolate.jpg",
    available: true,
    preparationTime: 6,
    ingredients: ["Espresso", "Chocolate", "Leche", "Crema batida"],
  },
  {
    id: "11",
    name: "Té Chai Latte",
    description: "Té especiado con leche vaporizada y canela",
    price: 3.25,
    category: "Bebidas Calientes",
    image: "/img/chai-latte-tea.jpg",
    available: true,
    preparationTime: 5,
    ingredients: ["Té chai", "Leche", "Especias", "Canela"],
  },
  {
    id: "12",
    name: "Chocolate Caliente",
    description: "Chocolate belga caliente con malvaviscos",
    price: 3.0,
    category: "Bebidas Calientes",
    image: "/img/hot-chocolate-marshmallows.jpg",
    available: true,
    preparationTime: 4,
    ingredients: ["Chocolate belga", "Leche", "Malvaviscos"],
  },
  {
    id: "5",
    name: "Smoothie de Frutas",
    description: "Batido natural con mango, plátano y yogurt griego",
    price: 4.0,
    category: "Bebidas Frías",
    image: "/img/fruit-smoothie-mango.jpg",
    available: true,
    preparationTime: 4,
    ingredients: ["Mango", "Plátano", "Yogurt griego", "Miel"],
  },
  {
    id: "7",
    name: "Agua Mineral",
    description: "Agua mineral natural 500ml",
    price: 1.25,
    category: "Bebidas Frías",
    image: "/img/mineral-water-bottle.jpg",
    available: true,
    preparationTime: 1,
    ingredients: ["Agua mineral"],
  },
  {
    id: "13",
    name: "Café Frío",
    description: "Cold brew con hielo y leche fría opcional",
    price: 3.25,
    category: "Bebidas Frías",
    image: "/img/iced-cold-brew.png",
    available: true,
    preparationTime: 3,
    ingredients: ["Cold brew", "Hielo", "Leche fría"],
  },
  {
    id: "14",
    name: "Frappé de Vainilla",
    description: "Bebida helada con café, vainilla y crema batida",
    price: 4.5,
    category: "Bebidas Frías",
    image: "/img/vanilla-frappe-iced-coffee.jpg",
    available: true,
    preparationTime: 5,
    ingredients: ["Café", "Vainilla", "Hielo", "Crema batida"],
  },
  {
    id: "15",
    name: "Limonada Natural",
    description: "Limonada fresca con menta y hielo",
    price: 2.75,
    category: "Bebidas Frías",
    image: "/img/fresh-lemonade-mint.jpg",
    available: true,
    preparationTime: 3,
    ingredients: ["Limón", "Menta", "Azúcar", "Hielo"],
  },
  {
    id: "16",
    name: "Smoothie Verde",
    description: "Batido detox con espinaca, manzana y jengibre",
    price: 4.25,
    category: "Bebidas Frías",
    image: "/img/green-smoothie-spinach-apple.jpg",
    available: true,
    preparationTime: 4,
    ingredients: ["Espinaca", "Manzana", "Jengibre", "Limón"],
  },
  {
    id: "17",
    name: "Jugo de Naranja",
    description: "Jugo de naranja natural recién exprimido",
    price: 3.0,
    category: "Bebidas Frías",
    image: "/img/fresh-orange-juice.png",
    available: true,
    preparationTime: 2,
    ingredients: ["Naranjas frescas"],
  },
  {
    id: "18",
    name: "Té Helado",
    description: "Té negro helado con limón y menta",
    price: 2.5,
    category: "Bebidas Frías",
    image: "/img/iced-tea-lemon-mint.jpg",
    available: true,
    preparationTime: 3,
    ingredients: ["Té negro", "Limón", "Menta", "Hielo"],
  },
  {
    id: "3",
    name: "Sándwich de Jamón y Queso",
    description: "Pan integral con jamón de pavo, queso suizo y vegetales frescos",
    price: 4.25,
    category: "Sándwiches",
    image: "/img/ham-cheese-sandwich.png",
    available: true,
    preparationTime: 8,
    ingredients: ["Pan integral", "Jamón de pavo", "Queso suizo", "Lechuga", "Tomate"],
  },
  {
    id: "4",
    name: "Ensalada César",
    description: "Lechuga romana, crutones, parmesano y aderezo césar",
    price: 5.5,
    category: "Ensaladas",
    image: "/img/caesar-salad.png",
    available: true,
    preparationTime: 6,
    ingredients: ["Lechuga romana", "Crutones", "Queso parmesano", "Aderezo césar"],
  },
  {
    id: "19",
    name: "Wrap de Pollo",
    description: "Tortilla integral con pollo a la parrilla, vegetales y salsa ranch",
    price: 5.75,
    category: "Sándwiches",
    image: "/img/chicken-wrap-tortilla.jpg",
    available: true,
    preparationTime: 10,
    ingredients: ["Tortilla integral", "Pollo a la parrilla", "Lechuga", "Tomate", "Salsa ranch"],
  },
  {
    id: "20",
    name: "Quesadilla de Queso",
    description: "Tortilla de harina con queso derretido y pico de gallo",
    price: 4.5,
    category: "Sándwiches",
    image: "/img/cheese-quesadilla.jpg",
    available: true,
    preparationTime: 7,
    ingredients: ["Tortilla de harina", "Queso mixto", "Pico de gallo"],
  },
  {
    id: "21",
    name: "Ensalada Mediterránea",
    description: "Mix de lechugas, aceitunas, queso feta, tomates cherry",
    price: 6.0,
    category: "Ensaladas",
    image: "/img/mediterranean-salad-feta.jpg",
    available: true,
    preparationTime: 5,
    ingredients: ["Mix de lechugas", "Aceitunas", "Queso feta", "Tomates cherry", "Vinagreta"],
  },
  {
    id: "6",
    name: "Muffin de Arándanos",
    description: "Muffin casero con arándanos frescos y azúcar glass",
    price: 2.75,
    category: "Postres",
    image: "/img/blueberry-muffin.png",
    available: true,
    preparationTime: 2,
    ingredients: ["Harina", "Arándanos", "Huevos", "Mantequilla", "Azúcar"],
  },
  {
    id: "8",
    name: "Croissant de Chocolate",
    description: "Croissant francés relleno de chocolate belga",
    price: 3.25,
    category: "Postres",
    image: "/img/chocolate-croissant.png",
    available: false,
    preparationTime: 3,
    ingredients: ["Masa hojaldre", "Chocolate belga", "Mantequilla"],
  },
  {
    id: "22",
    name: "Cheesecake de Fresa",
    description: "Porción de cheesecake con salsa de fresas naturales",
    price: 4.5,
    category: "Postres",
    image: "/img/strawberry-cheesecake.png",
    available: true,
    preparationTime: 3,
    ingredients: ["Queso crema", "Fresas", "Galletas", "Azúcar"],
  },
  {
    id: "23",
    name: "Brownie con Helado",
    description: "Brownie de chocolate tibio con helado de vainilla",
    price: 4.0,
    category: "Postres",
    image: "/img/brownie-ice-cream.jpg",
    available: true,
    preparationTime: 4,
    ingredients: ["Chocolate", "Nueces", "Helado de vainilla"],
  },
  {
    id: "24",
    name: "Galletas de Avena",
    description: "Pack de 3 galletas caseras de avena con pasas",
    price: 2.25,
    category: "Postres",
    image: "/img/oatmeal-cookies-raisins.jpg",
    available: true,
    preparationTime: 1,
    ingredients: ["Avena", "Pasas", "Canela", "Miel"],
  },
]

export const mockOrders: Order[] = [
  {
    id: "ORD-001",
    userId: "2",
    userName: "Juan Pérez",
    items: [
      { productId: "1", productName: "Café Americano", quantity: 2, price: 2.5 },
      { productId: "3", productName: "Sándwich de Jamón y Queso", quantity: 1, price: 4.25 },
    ],
    total: 9.25,
    status: "preparing",
    pickupTime: "10:30",
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    estimatedReady: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
    orderConfig: { type: "personal" },
    paymentStatus: "paid",
  },
  {
    id: "ORD-002",
    userId: "3",
    userName: "Ana Martínez",
    items: [
      { productId: "2", productName: "Cappuccino", quantity: 1, price: 3.75 },
      { productId: "6", productName: "Muffin de Arándanos", quantity: 1, price: 2.75 },
    ],
    total: 6.5,
    status: "ready",
    pickupTime: "11:00",
    createdAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    estimatedReady: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    orderConfig: { type: "for-someone", recipientName: "Carlos", recipientPhone: "1234567890" },
    paymentStatus: "paid",
  },
  {
    id: "ORD-003",
    userId: "2",
    userName: "Juan Pérez",
    items: [
      { productId: "4", productName: "Ensalada César", quantity: 1, price: 5.5 },
      { productId: "5", productName: "Smoothie de Frutas", quantity: 1, price: 4.0 },
    ],
    total: 9.5,
    status: "completed",
    pickupTime: "09:45",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    estimatedReady: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString(),
    specialInstructions: "Sin gluten",
    paymentStatus: "paid",
  },
  // 🔸 PEDIDOS FIADOS - Juan Pérez
  {
    id: "FIADO-001",
    userId: "2",
    userName: "Juan Pérez",
    items: [
      { productId: "1", productName: "Café Americano", quantity: 3, price: 2.5 },
      { productId: "22", productName: "Cheesecake de Fresa", quantity: 1, price: 4.5 },
    ],
    total: 12.0,
    status: "completed",
    pickupTime: "08:30",
    createdAt: "2024-10-07T08:30:00.000Z",
    estimatedReady: "2024-10-07T08:35:00.000Z",
    paymentStatus: "credit",
    specialInstructions: "Pago fiado - ID: 2024-0001",
  },
  {
    id: "FIADO-002",
    userId: "2",
    userName: "Juan Pérez",
    items: [
      { productId: "2", productName: "Cappuccino", quantity: 2, price: 3.75 },
      { productId: "6", productName: "Muffin de Arándanos", quantity: 2, price: 2.75 },
    ],
    total: 13.0,
    status: "completed",
    pickupTime: "10:15",
    createdAt: "2024-10-08T10:15:00.000Z",
    estimatedReady: "2024-10-08T10:20:00.000Z",
    paymentStatus: "credit",
    specialInstructions: "Pago fiado - ID: 2024-0001",
  },
  {
    id: "FIADO-003",
    userId: "2",
    userName: "Juan Pérez",
    items: [
      { productId: "4", productName: "Ensalada César", quantity: 1, price: 5.5 },
      { productId: "17", productName: "Jugo de Naranja", quantity: 2, price: 3.0 },
      { productId: "23", productName: "Brownie con Helado", quantity: 1, price: 4.0 },
      { productId: "1", productName: "Café Americano", quantity: 3, price: 2.5 },
    ],
    total: 20.5,
    status: "completed",
    pickupTime: "12:00",
    createdAt: "2024-10-09T12:00:00.000Z",
    estimatedReady: "2024-10-09T12:08:00.000Z",
    paymentStatus: "credit",
    specialInstructions: "Pago fiado - Almuerzo grupal",
  },
  // 🔸 PEDIDOS FIADOS - Ana Martínez
  {
    id: "FIADO-004",
    userId: "3",
    userName: "Ana Martínez",
    items: [
      { productId: "2", productName: "Cappuccino", quantity: 1, price: 3.75 },
      { productId: "8", productName: "Croissant de Chocolate", quantity: 2, price: 3.25 },
    ],
    total: 10.25,
    status: "completed",
    pickupTime: "07:45",
    createdAt: "2024-10-06T07:45:00.000Z",
    estimatedReady: "2024-10-06T07:50:00.000Z",
    paymentStatus: "credit",
    specialInstructions: "Pago fiado - ID: 2024-0002",
  },
  {
    id: "FIADO-005",
    userId: "3",
    userName: "Ana Martínez",
    items: [
      { productId: "5", productName: "Smoothie de Frutas", quantity: 1, price: 4.0 },
      { productId: "4", productName: "Ensalada César", quantity: 1, price: 5.5 },
      { productId: "15", productName: "Limonada Natural", quantity: 2, price: 2.75 },
    ],
    total: 15.0,
    status: "completed",
    pickupTime: "11:30",
    createdAt: "2024-10-07T11:30:00.000Z",
    estimatedReady: "2024-10-07T11:37:00.000Z",
    paymentStatus: "credit",
    specialInstructions: "Pago fiado - Almuerzo saludable",
  },
  {
    id: "FIADO-006",
    userId: "3",
    userName: "Ana Martínez",
    items: [
      { productId: "1", productName: "Café Americano", quantity: 4, price: 2.5 },
      { productId: "24", productName: "Galletas de Avena", quantity: 3, price: 2.25 },
      { productId: "22", productName: "Cheesecake de Fresa", quantity: 2, price: 4.5 },
    ],
    total: 26.75,
    status: "completed",
    pickupTime: "14:15",
    createdAt: "2024-10-08T14:15:00.000Z",
    estimatedReady: "2024-10-08T14:22:00.000Z",
    paymentStatus: "credit",
    specialInstructions: "Pago fiado - Reunión de estudio",
  },
  {
    id: "FIADO-007",
    userId: "3",
    userName: "Ana Martínez",
    items: [
      { productId: "16", productName: "Smoothie Verde", quantity: 1, price: 4.25 },
      { productId: "20", productName: "Ensalada Mediterránea", quantity: 1, price: 6.0 },
      { productId: "17", productName: "Jugo de Naranja", quantity: 1, price: 3.0 },
      { productId: "6", productName: "Muffin de Arándanos", quantity: 3, price: 2.75 },
      { productId: "2", productName: "Cappuccino", quantity: 2, price: 3.75 },
    ],
    total: 26.25,
    status: "completed",
    pickupTime: "09:00",
    createdAt: "2024-10-09T09:00:00.000Z",
    estimatedReady: "2024-10-09T09:10:00.000Z",
    paymentStatus: "credit",
    specialInstructions: "Pago fiado - Desayuno para grupo de trabajo final",
  },
  // 🔸 PEDIDOS FIADOS - Lucía Torres (Usuario suspendido por exceder límite)
  {
    id: "FIADO-008",
    userId: "5",
    userName: "Lucía Torres",
    items: [
      { productId: "1", productName: "Café Americano", quantity: 2, price: 2.5 },
      { productId: "3", productName: "Sándwich de Jamón y Queso", quantity: 2, price: 4.25 },
    ],
    total: 13.5,
    status: "completed",
    pickupTime: "08:00",
    createdAt: "2024-10-05T08:00:00.000Z",
    estimatedReady: "2024-10-05T08:07:00.000Z",
    paymentStatus: "credit",
    specialInstructions: "Pago fiado - ID: 2024-0004",
  },
  {
    id: "FIADO-009",
    userId: "5",
    userName: "Lucía Torres",
    items: [
      { productId: "4", productName: "Ensalada César", quantity: 1, price: 5.5 },
      { productId: "5", productName: "Smoothie de Frutas", quantity: 1, price: 4.0 },
      { productId: "22", productName: "Cheesecake de Fresa", quantity: 1, price: 4.5 },
      { productId: "2", productName: "Cappuccino", quantity: 3, price: 3.75 },
    ],
    total: 25.25,
    status: "completed",
    pickupTime: "12:30",
    createdAt: "2024-10-06T12:30:00.000Z",
    estimatedReady: "2024-10-06T12:40:00.000Z",
    paymentStatus: "credit",
    specialInstructions: "Pago fiado - Almuerzo con amigas",
  },
  {
    id: "FIADO-010",
    userId: "5",
    userName: "Lucía Torres",
    items: [
      { productId: "1", productName: "Café Americano", quantity: 5, price: 2.5 },
      { productId: "6", productName: "Muffin de Arándanos", quantity: 4, price: 2.75 },
      { productId: "23", productName: "Brownie con Helado", quantity: 3, price: 4.0 },
      { productId: "17", productName: "Jugo de Naranja", quantity: 3, price: 3.0 },
      { productId: "15", productName: "Limonada Natural", quantity: 2, price: 2.75 },
    ],
    total: 47.0,
    status: "completed",
    pickupTime: "15:45",
    createdAt: "2024-10-07T15:45:00.000Z",
    estimatedReady: "2024-10-07T15:55:00.000Z",
    paymentStatus: "credit",
    specialInstructions: "Pago fiado - Evento de facultad (EXCEDE LÍMITE)",
  },
  // 🔸 PEDIDOS FIADOS - Miguel Santos
  {
    id: "FIADO-011",
    userId: "6",
    userName: "Miguel Santos",
    items: [
      { productId: "2", productName: "Cappuccino", quantity: 1, price: 3.75 },
      { productId: "24", productName: "Galletas de Avena", quantity: 2, price: 2.25 },
    ],
    total: 8.25,
    status: "completed",
    pickupTime: "09:15",
    createdAt: "2024-10-08T09:15:00.000Z",
    estimatedReady: "2024-10-08T09:18:00.000Z",
    paymentStatus: "credit",
    specialInstructions: "Pago fiado - ID: 2024-0005",
  },
  {
    id: "FIADO-012",
    userId: "6",
    userName: "Miguel Santos",
    items: [
      { productId: "4", productName: "Ensalada César", quantity: 1, price: 5.5 },
      { productId: "16", productName: "Smoothie Verde", quantity: 1, price: 4.25 },
      { productId: "1", productName: "Café Americano", quantity: 2, price: 2.5 },
      { productId: "6", productName: "Muffin de Arándanos", quantity: 1, price: 2.75 },
    ],
    total: 16.75,
    status: "completed",
    pickupTime: "13:00",
    createdAt: "2024-10-09T13:00:00.000Z",
    estimatedReady: "2024-10-09T13:08:00.000Z",
    paymentStatus: "credit",
    specialInstructions: "Pago fiado - Almuerzo con compañeros",
  },
]

// Sales data for charts
export const salesData = [
  { name: "Lun", ventas: 245, pedidos: 32 },
  { name: "Mar", ventas: 312, pedidos: 41 },
  { name: "Mié", ventas: 189, pedidos: 28 },
  { name: "Jue", ventas: 278, pedidos: 35 },
  { name: "Vie", ventas: 456, pedidos: 58 },
  { name: "Sáb", ventas: 389, pedidos: 47 },
  { name: "Dom", ventas: 201, pedidos: 26 },
]

export const categoryData = [
  { name: "Bebidas Calientes", value: 30, color: "#3B82F6" },
  { name: "Bebidas Frías", value: 28, color: "#10B981" },
  { name: "Sándwiches", value: 22, color: "#F59E0B" },
  { name: "Ensaladas", value: 12, color: "#EF4444" },
  { name: "Postres", value: 8, color: "#8B5CF6" },
]
