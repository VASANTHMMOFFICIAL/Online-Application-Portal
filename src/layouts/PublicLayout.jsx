import { Outlet } from 'react-router-dom';
import PublicHeader from '../components/PublicHeader.jsx';
import Footer from '../components/Footer.jsx';

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface dark:bg-slate-950">
      <PublicHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
