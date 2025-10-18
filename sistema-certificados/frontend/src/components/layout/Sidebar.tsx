import { Home, Users, FileText, Mail, DollarSign, Settings, GraduationCap, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useSidebar } from '@/hooks/useSidebar';
import { useEffect } from 'react';
import { cn } from '@/lib/utils';

const menuItems = [
  { icon: Home, label: 'Dashboard', path: '/', badge: null },
  { icon: Users, label: 'Estudiantes', path: '/estudiantes', badge: null },
  { icon: FileText, label: 'Certificados', path: '/certificados', badge: null },
  { icon: Mail, label: 'Solicitudes', path: '/solicitudes', badge: '3' },
  { icon: DollarSign, label: 'Pagos', path: '/pagos', badge: null },
];

const settingsItems = [
  { icon: Settings, label: 'Configuración', path: '/configuracion' },
];

export const Sidebar = () => {
  const location = useLocation();
  const { isOpen, isMobile, close, setIsMobile } = useSidebar();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [setIsMobile]);

  useEffect(() => {
    if (isMobile) {
      close();
    }
  }, [location.pathname, isMobile, close]);

  return (
    <>
      {/* Overlay para móviles */}
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={close}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50",
          "flex h-screen w-64 flex-col",
          "bg-background border-r",
          "transition-transform duration-300 ease-in-out",
          isMobile && !isOpen && "-translate-x-full",
          !isMobile && !isOpen && "-translate-x-full lg:translate-x-0 lg:w-20"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6">
          <div className={cn(
            "flex items-center gap-3 transition-opacity duration-200",
            !isMobile && !isOpen && "lg:opacity-0"
          )}>
            <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center flex-shrink-0 shadow-md">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className={cn(
              "flex flex-col overflow-hidden transition-all duration-200",
              !isMobile && !isOpen && "lg:w-0 lg:opacity-0"
            )}>
              <span className="text-sm font-semibold text-foreground whitespace-nowrap">Certificados</span>
              <span className="text-xs text-foreground/60 whitespace-nowrap">Sistema de Gestión</span>
            </div>
          </div>
          
          {isMobile && (
            <Button 
              variant="ghost" 
              size="icon"
              onClick={close}
              className="hover:bg-accent"
            >
              <X className="h-5 w-5" />
            </Button>
          )}
        </div>

        <Separator />

        {/* Navigation */}
        <nav className="flex-1 space-y-2 p-4 overflow-y-auto">
          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start gap-3 transition-all",
                      "text-foreground",
                      "hover:bg-accent",
                      isActive && "bg-accent font-medium",
                      !isMobile && !isOpen && "lg:justify-center lg:px-2"
                    )}
                  >
                    <Icon className="h-5 w-5 flex-shrink-0" />
                    <span className={cn(
                      "flex-1 text-left transition-all duration-200",
                      !isMobile && !isOpen && "lg:hidden"
                    )}>
                      {item.label}
                    </span>
                    {item.badge && isOpen && (
                      <Badge 
                        variant="default" 
                        className="ml-auto"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </Button>
                </Link>
              );
            })}
          </div>

          <Separator className="my-4" />

          <div className="space-y-1">
            {settingsItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start gap-3 transition-all",
                      "text-foreground",
                      "hover:bg-accent",
                      isActive && "bg-accent font-medium",
                      !isMobile && !isOpen && "lg:justify-center lg:px-2"
                    )}
                  >
                    <Icon className="h-5 w-5 flex-shrink-0" />
                    <span className={cn(
                      "transition-all duration-200",
                      !isMobile && !isOpen && "lg:hidden"
                    )}>
                      {item.label}
                    </span>
                  </Button>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className={cn(
          "p-4 transition-all duration-200",
          !isMobile && !isOpen && "lg:p-2"
        )}>
          <div className={cn(
            "rounded-lg bg-muted p-3 transition-all duration-200 border",
            !isMobile && !isOpen && "lg:p-2"
          )}>
            <p className={cn(
              "text-xs font-medium transition-all duration-200",
              !isMobile && !isOpen && "lg:hidden"
            )}>
              Sistema de Certificados
            </p>
            <p className={cn(
              "text-xs text-muted-foreground mt-1 transition-all duration-200",
              !isMobile && !isOpen && "lg:hidden"
            )}>
              v1.0.0
            </p>
            {!isMobile && !isOpen && (
              <div className="hidden lg:flex justify-center">
                <GraduationCap className="h-4 w-4 text-muted-foreground" />
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};
