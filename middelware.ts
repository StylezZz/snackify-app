import { cookies } from 'next/headers';
import { User } from '@/lib/types';
import { mockUsers } from '@/data/mockData';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResult {
  success: boolean;
  user?: User;
  error?: string;
}

// Contraseñas de prueba
const validPasswords: { [key: string]: string } = {
  'admin@cafeteria.edu': 'admin123',
  'juan.perez@estudiante.edu': 'student123',
  'ana.silva@estudiante.edu': 'student123'
};

export async function authenticate(credentials: LoginCredentials): Promise<AuthResult> {
  const { email, password } = credentials;

  // Simular delay de red
  await new Promise(resolve => setTimeout(resolve, 500));

  // Buscar usuario
  const foundUser = mockUsers.find(u => u.email === email);

  if (!foundUser) {
    return {
      success: false,
      error: 'Usuario no encontrado'
    };
  }

  // Validar contraseña
  if (validPasswords[email] !== password) {
    return {
      success: false,
      error: 'Contraseña incorrecta'
    };
  }

  return {
    success: true,
    user: foundUser
  };
}

export async function setAuthCookie(user: User) {
  const cookieStore = await cookies();
  cookieStore.set('current_user', JSON.stringify(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 días
    path: '/',
  });
}

export async function removeAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete('current_user');
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get('current_user');
    
    if (!userCookie) {
      return null;
    }

    const user = JSON.parse(userCookie.value);
    return user;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
}