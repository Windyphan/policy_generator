import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Dashboard from '@/components/dashboard/Dashboard';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Dashboard />
      </main>
      <Footer />
    </div>
  );
}
