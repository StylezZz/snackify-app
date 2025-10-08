import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { OrderProvider } from '@/contexts/OrderContext';
import AdminHeader from '@/components/AdminHeader';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  if (user.role !== 'admin') {
    redirect('/menu');
  }

  return (
    <OrderProvider>
      <div className="min-h-screen bg-background">
        <AdminHeader user={user} />
        <main className="pb-6">{children}</main>
      </div>
    </OrderProvider>
  );
}