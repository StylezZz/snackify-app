import { Product, User, Order } from '@/lib/types';

// Usuarios de prueba
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@cafeteria.edu',
    name: 'María González',
    role: 'admin',
    status: 'active',
    createdAt: '2024-01-15T09:00:00Z'
  },
  {
    id: '2',
    email: 'juan.perez@estudiante.edu',
    name: 'Juan Pérez',
    role: 'user',
    status: 'active',
    createdAt: '2024-01-10T08:00:00Z'
  },
  {
    id: '3',
    email: 'ana.silva@estudiante.edu',
    name: 'Ana Silva',
    role: 'user',
    status: 'active',
    createdAt: '2024-01-12T09:30:00Z'
  }
];

// Productos de cafetería universitaria
export const mockProducts: Product[] = [
  // BEBIDAS
  {
    id: 'p1',
    name: 'Café Americano',
    description: 'Café negro recién molido, aromático y energizante',
    price: 2500,
    category: 'bebidas',
    image: 'src/assets/cafe-americano.jpg',
    available: true,
    preparationTime: 3,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'p2',
    name: 'Cappuccino',
    description: 'Espresso con leche vaporizada y espuma cremosa',
    price: 3500,
    category: 'bebidas',
    image: 'src/assets/cappuccino.jpg',
    available: true,
    preparationTime: 5,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'p3',
    name: 'Té Chai Latte',
    description: 'Mezcla de especias con leche caliente',
    price: 4000,
    category: 'bebidas',
    image: '/api/placeholder/300/200',
    available: true,
    preparationTime: 4,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'p4',
    name: 'Smoothie de Fresa',
    description: 'Batido natural con fresas frescas y yogurt',
    price: 4500,
    category: 'bebidas',
    image: 'src/assets/smoothie-fresa.jpg',
    available: true,
    preparationTime: 3,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'p5',
    name: 'Jugo Natural de Naranja',
    description: 'Jugo recién exprimido de naranjas valencianas',
    price: 3000,
    category: 'bebidas',
    image: '/api/placeholder/300/200',
    available: true,
    preparationTime: 2,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },

  // COMIDAS
  {
    id: 'p6',
    name: 'Sandwich Club Estudiantil',
    description: 'Pan integral con pollo, tocino, lechuga, tomate y mayonesa',
    price: 8500,
    category: 'comidas',
    image: 'src/assets/sandwich-club.jpg',
    available: true,
    preparationTime: 8,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'p7',
    name: 'Ensalada César con Pollo',
    description: 'Lechuga romana, pollo grillado, crutones y aderezo César',
    price: 9000,
    category: 'comidas',
    image: 'src/assets/ensalada-cesar.jpg',
    available: true,
    preparationTime: 6,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'p8',
    name: 'Empanada de Pino',
    description: 'Masa casera rellena de carne, cebolla, aceitunas y huevo',
    price: 3500,
    category: 'comidas',
    image: '/api/placeholder/300/200',
    available: true,
    preparationTime: 10,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'p9',
    name: 'Bowl de Quinoa',
    description: 'Quinoa con verduras asadas, palta y vinagreta de limón',
    price: 7500,
    category: 'comidas',
    image: '/api/placeholder/300/200',
    available: true,
    preparationTime: 7,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },

  // POSTRES
  {
    id: 'p10',
    name: 'Brownie con Helado',
    description: 'Brownie de chocolate tibio con helado de vainilla',
    price: 4500,
    category: 'postres',
    image: 'src/assets/brownie-helado.jpg',
    available: true,
    preparationTime: 3,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'p11',
    name: 'Cheesecake de Frutos Rojos',
    description: 'Tarta de queso cremosa con coulis de frutos rojos',
    price: 4000,
    category: 'postres',
    image: '/api/placeholder/300/200',
    available: true,
    preparationTime: 2,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'p12',
    name: 'Alfajor Artesanal',
    description: 'Galletas con dulce de leche y coco rallado',
    price: 2000,
    category: 'postres',
    image: '/api/placeholder/300/200',
    available: true,
    preparationTime: 1,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },

  // SNACKS
  {
    id: 'p13',
    name: 'Mix de Frutos Secos',
    description: 'Almendras, nueces, pasas y arándanos deshidratados',
    price: 3000,
    category: 'snacks',
    image: '/api/placeholder/300/200',
    available: true,
    preparationTime: 1,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'p14',
    name: 'Galletas de Avena',
    description: 'Galletas caseras con avena, canela y chips de chocolate',
    price: 2500,
    category: 'snacks',
    image: '/api/placeholder/300/200',
    available: true,
    preparationTime: 1,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'p15',
    name: 'Yogurt con Granola',
    description: 'Yogurt natural con granola casera y miel',
    price: 3500,
    category: 'snacks',
    image: '/api/placeholder/300/200',
    available: true,
    preparationTime: 2,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  }
];

// Pedidos de ejemplo
export const mockOrders: Order[] = [
  {
    id: 'o1',
    userId: '2',
    userName: 'Juan Pérez',
    items: [
      { product: mockProducts[0], quantity: 2, notes: 'Sin azúcar' },
      { product: mockProducts[5], quantity: 1 }
    ],
    total: 13500,
    status: 'preparing',
    pickupTime: '2024-09-24T14:30:00Z',
    paymentMethod: 'card',
    notes: 'Para llevar',
    createdAt: '2024-09-24T13:45:00Z',
    updatedAt: '2024-09-24T13:50:00Z',
    estimatedTime: 15
  },
  {
    id: 'o2',
    userId: '3',
    userName: 'Ana Silva',
    items: [
      { product: mockProducts[1], quantity: 1 },
      { product: mockProducts[9], quantity: 1 }
    ],
    total: 8000,
    status: 'ready',
    pickupTime: '2024-09-24T15:00:00Z',
    paymentMethod: 'student_card',
    createdAt: '2024-09-24T14:15:00Z',
    updatedAt: '2024-09-24T14:25:00Z',
    estimatedTime: 8
  },
  {
    id: 'o3',
    userId: '2',
    userName: 'Juan Pérez',
    items: [
      { product: mockProducts[3], quantity: 1 },
      { product: mockProducts[12], quantity: 2 }
    ],
    total: 10500,
    status: 'received',
    pickupTime: '2024-09-24T15:15:00Z',
    paymentMethod: 'cash',
    createdAt: '2024-09-24T14:30:00Z',
    updatedAt: '2024-09-24T14:30:00Z',
    estimatedTime: 5
  }
];

// Función para generar IDs únicos
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Función para formatear precios en pesos chilenos
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0
  }).format(price);
};

// Función para formatear fechas
export const formatDate = (date: string): string => {
  return new Intl.DateTimeFormat('es-CL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(date));
};

// Función para obtener el tiempo relativo
export const getRelativeTime = (date: string): string => {
  const now = new Date();
  const target = new Date(date);
  const diffInMinutes = Math.floor((now.getTime() - target.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'Hace un momento';
  if (diffInMinutes < 60) return `Hace ${diffInMinutes} minuto${diffInMinutes > 1 ? 's' : ''}`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `Hace ${diffInHours} hora${diffInHours > 1 ? 's' : ''}`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  return `Hace ${diffInDays} día${diffInDays > 1 ? 's' : ''}`;
};