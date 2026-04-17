import React, { useState, useEffect, useMemo } from 'react';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  BarChart3, 
  MapPin, 
  Search, 
  Bell, 
  Menu, 
  LayoutDashboard,
  FileText,
  TrendingDown,
  TrendingUp,
  Package,
  Bike
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// UTILS
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// TYPES
type IncidentStatus = 'pending' | 'resolved' | 'processing';
type IncidentType = 'retraso' | 'entrega_fallida' | 'reclamacion';

interface Incident {
  id: string;
  type: IncidentType;
  status: IncidentStatus;
  zone: string;
  orderId: string;
  timestamp: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
}

interface ZoneMetrics {
  zone: string;
  incidents: number;
  avgResolutionTime: number; // minutes
  totalOrders: number;
}

// MOCK DATA
const INITIAL_INCIDENTS: Incident[] = [
  { id: '1', type: 'retraso', status: 'pending', zone: 'Madrid - Centro', orderId: 'ORD-9912', timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), description: 'Repartidor bloqueado por tráfico intenso.', priority: 'high' },
  { id: '2', type: 'entrega_fallida', status: 'processing', zone: 'Barcelona - Eixample', orderId: 'ORD-8823', timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), description: 'Cliente no responde al timbre ni al teléfono.', priority: 'medium' },
  { id: '3', type: 'reclamacion', status: 'resolved', zone: 'Valencia - Ruzafa', orderId: 'ORD-7734', timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), description: 'Pedido incompleto: falta bebida.', priority: 'low' },
];

const DAILY_REPORTS = [
  { time: '08:00', Madrid: 12, Barcelona: 8, Valencia: 5 },
  { time: '10:00', Madrid: 18, Barcelona: 15, Valencia: 7 },
  { time: '12:00', Madrid: 25, Barcelona: 22, Valencia: 12 },
  { time: '14:00', Madrid: 35, Barcelona: 30, Valencia: 20 },
  { time: '16:00', Madrid: 28, Barcelona: 25, Valencia: 15 },
  { time: '18:00', Madrid: 40, Barcelona: 38, Valencia: 25 },
  { time: '20:00', Madrid: 55, Barcelona: 45, Valencia: 30 },
  { time: '22:00', Madrid: 30, Barcelona: 25, Valencia: 15 },
];

const ZONE_DATA: ZoneMetrics[] = [
  { zone: 'Madrid - Centro', incidents: 145, avgResolutionTime: 18, totalOrders: 2100 },
  { zone: 'Barcelona - Eixample', incidents: 122, avgResolutionTime: 22, totalOrders: 1850 },
  { zone: 'Valencia - Ruzafa', incidents: 88, avgResolutionTime: 15, totalOrders: 1200 },
  { zone: 'Sevilla - Nervión', incidents: 65, avgResolutionTime: 25, totalOrders: 950 },
];

// COMPONENTS

const StatusBadge = ({ status }: { status: IncidentStatus }) => {
  const styles = {
    pending: 'bg-red-100 text-red-700 border-red-200',
    processing: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    resolved: 'bg-green-100 text-green-700 border-green-200',
  };

  const labels = {
    pending: 'Pendiente',
    processing: 'En Proceso',
    resolved: 'Resuelto',
  };

  return (
    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-semibold border", styles[status])}>
      {labels[status]}
    </span>
  );
};

const PriorityBadge = ({ priority }: { priority: 'low' | 'medium' | 'high' }) => {
  const styles = {
    low: 'text-gray-500',
    medium: 'text-orange-500',
    high: 'text-red-600 font-bold',
  };

  return (
    <span className={cn("text-xs uppercase tracking-wider", styles[priority])}>
      {priority === 'high' && '!!! '}
      {priority}
    </span>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'realtime' | 'reports'>('realtime');
  const [incidents, setIncidents] = useState<Incident[]>(INITIAL_INCIDENTS);
  const [isMenuOpen, setIsMenuOpen] = useState(true);

  // Simulation of real-time event injection
  useEffect(() => {
    const interval = setInterval(() => {
      const zones = ['Madrid - Centro', 'Barcelona - Eixample', 'Valencia - Ruzafa', 'Sevilla - Nervión', 'Zaragoza', 'Bilbao'];
      const types: IncidentType[] = ['retraso', 'entrega_fallida', 'reclamacion'];
      const priorities: ('low' | 'medium' | 'high')[] = ['low', 'medium', 'high'];
      
      const newIncident: Incident = {
        id: Math.random().toString(36).substr(2, 9),
        type: types[Math.floor(Math.random() * types.length)],
        status: 'pending',
        zone: zones[Math.floor(Math.random() * zones.length)],
        orderId: `ORD-${Math.floor(Math.random() * 9000) + 1000}`,
        timestamp: new Date().toISOString(),
        description: 'Nueva incidencia detectada en el flujo en tiempo real.',
        priority: priorities[Math.floor(Math.random() * priorities.length)]
      };

      setIncidents(prev => [newIncident, ...prev].slice(0, 50));
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const architectureInfo = useMemo(() => (
    <div className="bg-card-white p-6 rounded-2xl card-shadow border border-slate-100 space-y-4 text-sm">
      <h2 className="text-globo-green font-bold flex items-center gap-2 uppercase tracking-wider before:content-[''] before:w-1 before:h-4 before:bg-globo-yellow before:rounded-full">
        Estrategia de Streaming (Speed Layer)
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="bg-slate-50 border border-dashed border-globo-green rounded-lg p-4 font-mono text-[9px] leading-relaxed text-slate-600">
            [Event Producer: App/Courier] --(Protobuf)--&gt; <br/>
            [Kafka Cluster / PubSub] --(Consumer Group)--&gt; <br/>
            [Real-time Worker / Go] --(Alerting Engine)--&gt; <br/>
            [WebSocket/Push Notification]
          </div>
          <div className="space-y-1">
            <p className="text-text-main font-bold">Flujo A: Tiempo Real</p>
            <p className="text-xs text-text-muted leading-relaxed">
              Cada cambio de estado en un pedido dispara un mensaje asíncrono. Latencia sub-segundo para alertas críticas.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4">
          <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50">
            <span className="text-[10px] uppercase font-bold text-text-muted block mb-1 tracking-widest">Trigger Recomendado</span>
            <span className="text-lg font-black text-globo-green uppercase">Event-Driven</span>
          </div>
          <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50">
            <span className="text-[10px] uppercase font-bold text-text-muted block mb-1 tracking-widest">SLA Objetivo</span>
            <span className="text-lg font-black text-text-main">99.9% {'<'} 500ms</span>
          </div>
        </div>
      </div>
    </div>
  ), []);

  return (
    <div className="min-h-screen bg-bg-light text-text-main font-sans flex overflow-hidden">
      {/* Sidebar */}
      <aside className={cn(
        "bg-globo-dark text-white flex-shrink-0 transition-all duration-300 flex flex-col",
        isMenuOpen ? "w-64" : "w-16"
      )}>
        <div className="h-16 flex items-center px-4 gap-3 bg-globo-yellow border-b-4 border-globo-green shrink-0">
          <div className="bg-globo-dark p-1.5 rounded-lg flex items-center justify-center">
            <Bike className="text-globo-yellow w-5 h-5" />
          </div>
          {isMenuOpen && <span className="font-black text-globo-dark text-xl tracking-tighter uppercase">GLOVO</span>}
        </div>

        <nav className="flex-1 py-6 space-y-1">
          <SidebarItem 
            icon={<LayoutDashboard />} 
            label="Tiempo Real" 
            isActive={activeTab === 'realtime'} 
            onClick={() => setActiveTab('realtime')}
            collapsed={!isMenuOpen}
          />
          <SidebarItem 
            icon={<BarChart3 />} 
            label="Reportes" 
            isActive={activeTab === 'reports'} 
            onClick={() => setActiveTab('reports')}
            collapsed={!isMenuOpen}
          />
        </nav>

        <div className="p-4 border-t border-white/10">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-full flex items-center justify-center p-2 hover:bg-white/5 rounded-lg transition-colors text-white/40"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-globo-yellow border-b-4 border-globo-green flex items-center justify-between px-8 shrink-0 shadow-sm relative z-10">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-bold text-globo-dark flex items-center gap-2">
              {activeTab === 'realtime' ? 'Gestión de Incidencias Operativas' : 'Arquitectura de Datos Batch'}
            </h1>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-[10px] font-bold text-globo-dark/60 uppercase tracking-widest hidden lg:block">
              Sra. Architect - V2.0.2
            </div>
            <div className="flex items-center gap-4">
              <div className="relative group">
                <Bell className="w-5 h-5 text-globo-dark/60 cursor-pointer hover:text-globo-dark" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-danger text-white text-[10px] flex items-center justify-center rounded-full border-2 border-globo-yellow font-bold">
                  {incidents.filter(i => i.status === 'pending').length}
                </span>
              </div>
              <div className="h-8 w-8 rounded-full bg-globo-dark flex items-center justify-center text-globo-yellow font-bold text-sm">
                LC
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable View */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar bg-bg-light">
          
          {/* Architecture Overlay if shown */}
          {activeTab === 'realtime' ? (
            <>
              {architectureInfo}
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <MetricCard 
                  title="Incidencias Hoy" 
                  value={incidents.length + 342} 
                  trend="+12%" 
                  trendType="up"
                  icon={<AlertTriangle className="text-red-500" />}
                />
                <MetricCard 
                  title="Tiempo Resolu." 
                  value="18m" 
                  trend="-4m" 
                  trendType="down"
                  icon={<Clock className="text-blue-500" />}
                />
                <MetricCard 
                  title="Entregas Fallidas" 
                  value="24" 
                  trend="+2" 
                  trendType="up"
                  icon={<Package className="text-orange-500" />}
                />
                <MetricCard 
                  title="Zonas Activas" 
                  value="12" 
                  icon={<MapPin className="text-green-500" />}
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Real-time List */}
                <div className="lg:col-span-2 space-y-4">
                  <h2 className="text-globo-green font-bold flex items-center gap-2 uppercase tracking-wider before:content-[''] before:w-1 before:h-4 before:bg-globo-yellow before:rounded-full mb-4">
                    Últimas Incidencias Operativas
                  </h2>

                  <div className="bg-card-white rounded-2xl card-shadow overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead className="bg-[#FAFAFA] border-b-2 border-slate-100">
                          <tr>
                            <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">Info Pedido</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">Zona</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">Prioridad</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">Estado</th>
                            <th className="px-6 py-4"></th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          <AnimatePresence initial={false}>
                            {incidents.map((incident) => (
                              <motion.tr 
                                key={incident.id}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                className="hover:bg-slate-50 transition-colors group"
                              >
                                <td className="px-6 py-4">
                                  <div className="flex flex-col">
                                    <span className="font-medium text-slate-900">{incident.orderId}</span>
                                    <span className="text-xs text-slate-400 font-mono tracking-tighter">{new Date(incident.timestamp).toLocaleTimeString()}</span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600">
                                  {incident.zone}
                                </td>
                                <td className="px-6 py-4">
                                  <PriorityBadge priority={incident.priority} />
                                </td>
                                <td className="px-6 py-4">
                                  <StatusBadge status={incident.status} />
                                </td>
                                <td className="px-6 py-4 text-right">
                                  <button className="bg-slate-100 hover:bg-[#FFC244] hover:text-black transition-all p-2 rounded-lg opacity-0 group-hover:opacity-100">
                                    <Menu className="w-3.5 h-3.5" />
                                  </button>
                                </td>
                              </motion.tr>
                            ))}
                          </AnimatePresence>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Right Sidebar stats */}
                <div className="space-y-6">
                  <h2 className="text-globo-green font-bold flex items-center gap-2 uppercase tracking-wider before:content-[''] before:w-1 before:h-4 before:bg-globo-yellow before:rounded-full">
                    Broker de Mensajería
                  </h2>
                  <div className="bg-card-white p-6 rounded-2xl card-shadow space-y-4">
                    <p className="text-[9px] font-bold text-text-muted uppercase tracking-widest">Eventos de Entrada / seg</p>
                    <div className="h-[180px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={DAILY_REPORTS.slice(-6)}>
                          <Area type="monotone" dataKey="Madrid" stroke="#00A082" strokeWidth={3} fill="#00A08211" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-[10px]">
                      <span className="text-text-muted font-bold uppercase tracking-widest">Service Mesh: <span className="text-globo-green">Healthy</span></span>
                    </div>
                  </div>

                  <div className="bg-globo-dark p-6 rounded-2xl text-white shadow-xl">
                    <h3 className="font-black text-[10px] uppercase tracking-widest text-globo-yellow mb-4 underline decoration-globo-green decoration-2 underline-offset-4">Protocolo de Escalado</h3>
                    <div className="space-y-4">
                      <AlertItem title="Zaragoza" message="Picos de demanda detectados. Activando Multiplier Engine." type="warning" />
                      <AlertItem title="Global" message="Broker Kafka operando con latencia óptima (42ms)." type="success" />
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Batch Architecture Section */}
              <div className="bg-card-white p-6 rounded-2xl card-shadow border border-slate-100 space-y-6">
                <h2 className="text-globo-green font-bold flex items-center gap-2 uppercase tracking-wider before:content-[''] before:w-1 before:h-4 before:bg-globo-yellow before:rounded-full">
                  Arquitectura Flujo B (Batch Diario)
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="bg-slate-50 border border-dashed border-globo-green rounded-lg p-4 font-mono text-[9px] leading-relaxed text-slate-600">
                      [Read Replica DB / Data Lake] <br/>
                      [Airflow DAG / Cron Job] --(SQL Aggregations)--&gt; <br/>
                      [Report Generator] --(S3 Storage / Email)--&gt; <br/>
                      [Dashboard de Operaciones]
                    </div>
                    <p className="text-xs text-text-muted leading-relaxed">
                      Procesamiento programado sobre réplicas de lectura para evitar impacto en producción. Agregaciones pesadas resueltas en ventana de baja demanda.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50">
                      <span className="text-[9px] uppercase font-bold text-text-muted block mb-1 tracking-[0.15em]">Trigger Recomendado</span>
                      <span className="text-sm font-black text-globo-dark uppercase tracking-tighter">Scheduled (Cron)</span>
                    </div>
                    <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50">
                      <span className="text-[9px] uppercase font-bold text-text-muted block mb-1 tracking-[0.15em]">Volumen Estimado</span>
                      <span className="text-sm font-black text-globo-dark tracking-tighter">2M+ Registros/día</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reports Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-card-white p-8 rounded-2xl card-shadow space-y-6">
                  <h3 className="text-sm font-black text-text-main uppercase tracking-widest">Distribución de Incidencias</h3>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={ZONE_DATA} layout="vertical">
                        <XAxis type="number" hide />
                        <YAxis dataKey="zone" type="category" axisLine={false} tickLine={false} fontSize={10} width={100} />
                        <Tooltip cursor={{ fill: '#F8FAFC' }} />
                        <Bar dataKey="incidents" fill="#00A082" radius={[0, 4, 4, 0]} barSize={20} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-card-white p-8 rounded-2xl card-shadow space-y-6">
                  <h3 className="text-sm font-black text-text-main uppercase tracking-widest">Tiempo de Respuesta (Media 24h)</h3>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={DAILY_REPORTS}>
                        <XAxis dataKey="time" fontSize={10} hide />
                        <YAxis hide />
                        <Tooltip />
                        <Line type="stepAfter" dataKey="Madrid" stroke="#FFC244" strokeWidth={4} dot={false} />
                        <Line type="stepAfter" dataKey="Barcelona" stroke="#2D333D" strokeWidth={2} dot={false} opacity={0.3} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Detail Table */}
              <div className="bg-card-white rounded-2xl card-shadow overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="text-globo-green font-bold flex items-center gap-2 uppercase tracking-wider before:content-[''] before:w-1 before:h-4 before:bg-globo-yellow before:rounded-full">
                    Métricas Detalladas por Zona
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-[#FAFAFA] text-[9px] text-text-muted uppercase font-black tracking-widest">
                      <tr>
                        <th className="px-8 py-4">Zona Operativa</th>
                        <th className="px-8 py-4 text-center">Incidencias</th>
                        <th className="px-8 py-4 text-center">T. Resolución</th>
                        <th className="px-8 py-4 text-center">Ratio Error</th>
                        <th className="px-8 py-4">Estado Salud</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {ZONE_DATA.map((zone) => (
                        <tr key={zone.zone} className="hover:bg-slate-50 transition-colors">
                          <td className="px-8 py-4 font-bold text-text-main">{zone.zone}</td>
                          <td className="px-8 py-4 text-center font-mono">{zone.incidents}</td>
                          <td className="px-8 py-4 text-center text-text-muted font-mono">{zone.avgResolutionTime}m</td>
                          <td className="px-8 py-4 text-center">
                            <div className="w-24 h-1.5 bg-slate-100 rounded-full mx-auto overflow-hidden">
                              <div 
                                className="h-full bg-globo-yellow" 
                                style={{ width: `${(zone.incidents / (zone.totalOrders / 10))}%` }} 
                              />
                            </div>
                          </td>
                          <td className="px-8 py-4">
                            <span className={cn(
                              "text-[9px] font-black uppercase tracking-tighter px-2 py-1 rounded",
                              zone.avgResolutionTime < 20 ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                            )}>
                              {zone.avgResolutionTime < 20 ? 'Excelente' : 'Revisión Necesaria'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Risk Table (as in theme proposal) */}
              <div className="bg-card-white rounded-2xl card-shadow overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-100">
                  <h2 className="text-globo-green font-bold flex items-center gap-2 uppercase tracking-wider before:content-[''] before:w-1 before:h-4 before:bg-globo-yellow before:rounded-full">
                    Análisis de Triggers y Riesgos
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-[#FAFAFA] border-b-2 border-slate-100">
                      <tr>
                        <th className="px-8 py-4 font-black text-text-muted uppercase tracking-[0.2em]">Trigger</th>
                        <th className="px-8 py-4 font-black text-text-muted uppercase tracking-[0.2em]">Uso Ideal</th>
                        <th className="px-8 py-4 font-black text-text-muted uppercase tracking-[0.2em]">Riesgo Principal</th>
                        <th className="px-8 py-4 font-black text-text-muted uppercase tracking-[0.2em] text-center">Escalabilidad</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <RiskRow trigger="Event-Driven" usage="Incidencias Inmediatas" risk="Orden de mensajes" riskLevel="high" scalability="Excelente" />
                      <RiskRow trigger="Cron Jobs" usage="Reportes de Negocio" risk="Picos de carga en DB" riskLevel="high" scalability="Limitada" />
                      <RiskRow trigger="Polling" usage="Integraciones Legacy" risk="Desperdicio Recursos" riskLevel="low" scalability="Baja" />
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="h-16 bg-globo-dark text-white flex items-center justify-between px-8 shrink-0">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Arquitectura Recomendada:</span>
            <span className="text-xs font-bold font-mono">HÍBRIDO EVENTOS + BATCH SOBRE DATA LAKE</span>
          </div>
          <div className="bg-globo-green px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-xl shadow-globo-green/20">
            ✓ RECOMENDACIÓN: KAFKA + AIRFLOW
          </div>
        </footer>
      </main>
    </div>
  );
}

// SUB-COMPONENTS

const MetricCard = ({ title, value, trend, trendType, icon }: { title: string, value: string | number, trend?: string, trendType?: 'up' | 'down', icon: React.ReactNode }) => (
  <div className="bg-card-white p-6 rounded-2xl card-shadow border border-slate-50 space-y-3 hover:translate-y-[-2px] transition-transform">
    <div className="flex items-center justify-between">
      <div className="p-2 bg-slate-50 rounded-xl">{icon}</div>
      {trend && (
        <span className={cn(
          "text-[9px] font-black px-2 py-0.5 rounded-full flex items-center gap-1",
          trendType === 'up' ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-600"
        )}>
          {trend}
        </span>
      )}
    </div>
    <div className="space-y-1">
      <p className="text-[9px] font-bold text-text-muted uppercase tracking-[0.2em]">{title}</p>
      <p className="text-3xl font-black tracking-tight text-text-main">{value}</p>
    </div>
  </div>
);

const AlertItem = ({ title, message, type }: { title: string, message: string, type: 'warning' | 'success' }) => (
  <div className={cn(
    "p-3 rounded-xl border-l-4",
    type === 'warning' ? "bg-amber-500/10 border-amber-500" : "bg-emerald-500/10 border-emerald-500"
  )}>
    <p className="text-[10px] font-black uppercase tracking-widest text-white mb-0.5">{title}</p>
    <p className="text-[11px] text-white/70 leading-relaxed">{message}</p>
  </div>
);

const SidebarItem = ({ icon, label, isActive, onClick, collapsed }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void, collapsed: boolean }) => (
  <button 
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-4 py-3 rounded-2xl transition-all font-bold px-4 mx-2",
      isActive ? "bg-globo-yellow text-globo-dark shadow-xl shadow-globo-yellow/20 translate-x-1" : "text-white/30 hover:text-white/80 hover:bg-white/5",
      collapsed && "justify-center mx-1"
    )}
  >
    {React.cloneElement(icon as React.ReactElement, { size: 18, strokeWidth: isActive ? 3 : 2 })}
    {!collapsed && <span className="text-[10px] uppercase font-black tracking-widest">{label}</span>}
  </button>
);

const RiskRow = ({ trigger, usage, risk, riskLevel, scalability }: { trigger: string, usage: string, risk: string, riskLevel: 'high' | 'low', scalability: string }) => (
  <tr className="hover:bg-slate-50 transition-colors">
    <td className="px-8 py-4"><strong>{trigger}</strong></td>
    <td className="px-8 py-4 text-text-muted">{usage}</td>
    <td className="px-8 py-4">
      <span className={cn(
        "px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest",
        riskLevel === 'high' ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-600"
      )}>
        {risk}
      </span>
    </td>
    <td className="px-8 py-4 text-center font-bold">{scalability}</td>
  </tr>
);
