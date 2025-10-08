import { redirect } from 'next/navigation';

export default function Home() {
  // El middleware se encargará de la redirección
  // Esta página nunca debería verse
  redirect('/login');
}