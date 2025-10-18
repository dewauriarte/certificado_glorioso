import { useQuery } from '@tanstack/react-query';
import api from '@/services/api';
import { 
  Activity, 
  CheckCircle, 
  Users, 
  FileText, 
  Mail, 
  DollarSign,
  TrendingUp,
  Clock
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const Home = () => {
  const { data: health, isLoading } = useQuery({
    queryKey: ['health'],
    queryFn: async () => {
      const response = await api.get('/health');
      return response.data;
    },
  });

  const stats = [
    {
      title: 'Total Estudiantes',
      value: '0',
      description: 'Activos en el sistema',
      icon: Users,
      trend: '+0%',
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-br from-blue-500 to-blue-600',
      lightBg: 'bg-blue-50',
    },
    {
      title: 'Certificados Emitidos',
      value: '0',
      description: 'Este mes',
      icon: FileText,
      trend: '+0%',
      color: 'text-emerald-600',
      bgColor: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
      lightBg: 'bg-emerald-50',
    },
    {
      title: 'Solicitudes Pendientes',
      value: '0',
      description: 'Por procesar',
      icon: Mail,
      trend: '0',
      color: 'text-amber-600',
      bgColor: 'bg-gradient-to-br from-amber-500 to-amber-600',
      lightBg: 'bg-amber-50',
    },
    {
      title: 'Pagos del Mes',
      value: '$0',
      description: 'Ingresos totales',
      icon: DollarSign,
      trend: '+0%',
      color: 'text-purple-600',
      bgColor: 'bg-gradient-to-br from-purple-500 to-purple-600',
      lightBg: 'bg-purple-50',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Bienvenido al Sistema de Gestión de Certificados
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`p-3 rounded-xl ${stat.bgColor} shadow-md`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold tracking-tight">{stat.value}</div>
                <div className="flex items-center justify-between mt-3">
                  <p className="text-xs text-muted-foreground">
                    {stat.description}
                  </p>
                  <Badge variant="secondary" className={`text-xs ${stat.lightBg} ${stat.color} border-0`}>
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {stat.trend}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* System Status Card */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Estado del Sistema</CardTitle>
              <CardDescription>Información de conectividad con el backend</CardDescription>
            </div>
            <div className={`p-3 rounded-full ${health ? 'bg-emerald-100' : 'bg-gray-100'}`}>
              <Activity className={`h-5 w-5 ${health ? 'text-emerald-600 animate-pulse' : 'text-gray-400'}`} />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
              <Clock className="h-5 w-5 animate-spin text-primary" />
              <span className="text-sm font-medium">Verificando conexión...</span>
            </div>
          ) : health ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                <span className="text-sm font-medium">Estado:</span>
                <Badge className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white border-0">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  {health.status}
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm font-medium">Servicio:</span>
                <span className="text-sm text-muted-foreground font-mono">{health.service}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm font-medium">Última actualización:</span>
                <span className="text-sm text-muted-foreground">
                  {new Date(health.timestamp).toLocaleString('es-ES')}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <Badge variant="destructive" className="shadow-sm">Error de conexión</Badge>
              <span className="text-sm text-muted-foreground">
                No se pudo conectar con el backend
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
