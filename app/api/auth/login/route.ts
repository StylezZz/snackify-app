import { NextRequest, NextResponse } from 'next/server';
import { authenticate, setAuthCookie } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email y contraseña son requeridos' },
        { status: 400 }
      );
    }

    const result = await authenticate({ email, password });

    if (!result.success || !result.user) {
      return NextResponse.json(
        { success: false, error: result.error || 'Error de autenticación' },
        { status: 401 }
      );
    }

    // Establecer cookie de sesión
    await setAuthCookie(result.user);

    // Determinar URL de redirección basada en el rol
    const redirectUrl = result.user.role === 'admin' ? '/dashboard' : '/menu';

    return NextResponse.json({
      success: true,
      user: result.user,
      redirectUrl
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}