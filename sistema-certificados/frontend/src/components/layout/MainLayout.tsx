import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';
import { useSidebar } from '@/hooks/useSidebar';
import { cn } from '@/lib/utils';

export const MainLayout = () => {
  const { isOpen, isMobile } = useSidebar();

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className={cn(
        "flex flex-col flex-1 overflow-hidden transition-all duration-300",
        !isMobile && isOpen && "lg:ml-0",
        !isMobile && !isOpen && "lg:ml-0"
      )}>
        <Header />
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-background via-muted/20 to-background p-4 sm:p-6">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};
