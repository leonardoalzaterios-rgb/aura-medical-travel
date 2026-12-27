import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  Plane,
  LogOut,
  ShieldCheck,
  Activity,
  Search,
  Bell,
  ChevronRight,
  Clock,
  UserCheck,
  MapPin,
  UserPlus,
  User,
  Mail,
  Lock,
  X,
  Plus,
  Loader2,
  AlertTriangle,
  Menu,
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import AuraLogo from '../components/AuraLogo';

export function AdminDashboard() {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Estados para Usuarios
  const [usuarios, setUsuarios] = useState([]);
  const [loadingUsuarios, setLoadingUsuarios] = useState(false);

  // Estados para Modal de Creación
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rol, setRol] = useState('medico');
  const [createNotice, setCreateNotice] = useState('');

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.error('Error al cerrar sesión:', err);
    } finally {
      navigate('/');
    }
  };

  // Fetch de perfiles de Supabase al ingresar a la pestaña 'usuarios'
  useEffect(() => {
    if (activeView === 'usuarios') {
      const fetchUsuarios = async () => {
        setLoadingUsuarios(true);
        try {
          const { data, error } = await supabase
            .from('perfiles')
            .select('*')
            .order('creado_en', { ascending: false });

          if (error) {
            console.error('Error al obtener usuarios:', error);
          } else {
            setUsuarios(data || []);
          }
        } catch (err) {
          console.error('Error inesperado al cargar usuarios:', err);
        } finally {
          setLoadingUsuarios(false);
        }
      };

      fetchUsuarios();
    }
  }, [activeView]);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'usuarios', label: 'Usuarios & Roles', icon: UserPlus },
    { id: 'triage', label: 'Triage & Pacientes', icon: Users },
    { id: 'directorio', label: 'Directorio Médico', icon: Stethoscope },
    { id: 'logistica', label: 'Logística & Viajes', icon: Plane },
  ];

  const mockPatients = [
    {
      id: 'PAT-1092',
      nombre: 'María Rodríguez',
      pais: 'Estados Unidos',
      procedimiento: 'Rinoplastia Ultrasónica',
      estado: 'En Valoración',
      estadoColor: 'bg-amber-50 text-amber-800 border-amber-200',
      fecha: '03 Ago 2026',
    },
    {
      id: 'PAT-1093',
      nombre: 'John Smith',
      pais: 'Canadá',
      procedimiento: 'Cirugía Reconstructiva',
      estado: 'Aprobado',
      estadoColor: 'bg-emerald-50 text-aura-jade border-emerald-200',
      fecha: '02 Ago 2026',
    },
    {
      id: 'PAT-1094',
      nombre: 'Carlos Gómez',
      pais: 'México',
      procedimiento: 'Rehabilitación Oral',
      estado: 'Pendiente Vuelo',
      estadoColor: 'bg-sky-50 text-sky-800 border-sky-200',
      fecha: '01 Ago 2026',
    },
  ];

  const getRoleBadge = (userRol) => {
    switch (userRol) {
      case 'admin':
        return 'bg-aura-navy/10 text-aura-navy border-aura-navy/25';
      case 'medico':
        return 'bg-emerald-50 text-aura-jade border-emerald-200';
      case 'paciente':
        return 'bg-sky-50 text-sky-800 border-sky-200';
      case 'agencia_viajes':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'chofer':
        return 'bg-indigo-50 text-indigo-800 border-indigo-200';
      default:
        return 'bg-slate-100 text-aura-slate border-slate-200';
    }
  };

  const handleCreateUserSubmit = (e) => {
    e.preventDefault();
    console.log('Crear usuario (pendiente endpoint seguro):', { nombre, email, rol });
    setCreateNotice(
      'Formulario validado. La creación de cuentas se activará al conectar el endpoint seguro (Supabase Edge Function / n8n) para preservar tu sesión de administrador.'
    );
    setNombre('');
    setEmail('');
    setPassword('');
    setRol('medico');
  };

  const handleNavClick = (id) => {
    setActiveView(id);
    setIsMobileSidebarOpen(false);
  };

  // 1. Módulo Principal Dashboard (KPIs + Tabla)
  const renderDashboard = () => (
    <>
      {/* KPI Metrics Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="bg-aura-ivory border border-aura-border rounded-2xl p-6 shadow-xs hover:border-aura-gold/70 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-aura-slate">
              Pacientes Activos
            </span>
            <div className="p-2 rounded-xl bg-aura-jade/10 text-aura-jade border border-aura-jade/20">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-serif text-3xl font-bold text-aura-navy">12</span>
            <span className="text-xs text-aura-jade font-semibold">+8% esta semana</span>
          </div>
        </div>

        <div className="bg-aura-ivory border border-aura-border rounded-2xl p-6 shadow-xs hover:border-aura-gold/70 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-aura-slate">
              Cirugías este Mes
            </span>
            <div className="p-2 rounded-xl bg-aura-navy/10 text-aura-navy border border-aura-navy/15">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-serif text-3xl font-bold text-aura-navy">4</span>
            <span className="text-xs text-aura-slate font-medium">2 programadas</span>
          </div>
        </div>

        <div className="bg-aura-ivory border border-aura-border rounded-2xl p-6 shadow-xs hover:border-aura-gold/70 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-aura-slate">
              Vuelos Pendientes
            </span>
            <div className="p-2 rounded-xl bg-aura-gold/15 text-aura-gold border border-aura-gold/30">
              <Plane className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-serif text-3xl font-bold text-aura-navy">3</span>
            <span className="text-xs text-aura-slate font-medium">Próximo en 12h</span>
          </div>
        </div>

        <div className="bg-aura-ivory border border-aura-border rounded-2xl p-6 shadow-xs hover:border-aura-gold/70 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-aura-slate">
              Alertas Médicas
            </span>
            <div className="p-2 rounded-xl bg-aura-jade/10 text-aura-jade border border-aura-jade/20">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-serif text-3xl font-bold text-aura-jade">0</span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-aura-jade border border-emerald-200">
              Sistema Seguro
            </span>
          </div>
        </div>
      </section>

      {/* Recent Patients Table */}
      <section className="bg-aura-ivory border border-aura-border rounded-2xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-serif text-xl font-semibold text-aura-navy">
              Últimos Pacientes en Triage
            </h2>
            <p className="text-xs text-aura-slate mt-0.5">
              Seguimiento en tiempo real del flujo prequirúrgico y logístico
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveView('triage')}
            className="text-xs font-semibold text-aura-jade hover:text-aura-jade-hover flex items-center gap-1 cursor-pointer"
          >
            <span>Ver todos</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-aura-border text-aura-slate font-semibold uppercase tracking-wider text-[11px]">
                <th className="pb-3 px-4">Paciente</th>
                <th className="pb-3 px-4">País</th>
                <th className="pb-3 px-4">Procedimiento</th>
                <th className="pb-3 px-4">Estado</th>
                <th className="pb-3 px-4 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-aura-border/70">
              {mockPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-aura-cream/60 transition-colors">
                  <td className="py-4 px-4 font-medium text-aura-ink flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-aura-navy text-aura-cream flex items-center justify-center font-semibold text-xs shrink-0">
                      {patient.nombre
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <p className="text-aura-navy font-semibold">{patient.nombre}</p>
                      <p className="text-[11px] text-aura-slate">
                        {patient.id} · {patient.fecha}
                      </p>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-aura-ink">{patient.pais}</td>
                  <td className="py-4 px-4 text-aura-ink">{patient.procedimiento}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border ${patient.estadoColor}`}
                    >
                      {patient.estado}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => setActiveView('triage')}
                      className="px-3.5 py-1.5 rounded-lg bg-aura-cream hover:bg-aura-navy hover:text-aura-cream text-aura-navy border border-aura-border transition-colors text-xs font-semibold cursor-pointer"
                    >
                      Ver Expediente
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );

  // 2. Módulo Gestión de Usuarios y Roles
  const renderUsuarios = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-aura-ivory border border-aura-border rounded-2xl p-6 shadow-xs">
        <div>
          <h2 className="font-serif text-xl font-semibold text-aura-navy">
            Gestión de Usuarios y Roles
          </h2>
          <p className="text-xs text-aura-slate mt-1">
            Directorio global de actores del sistema y permisos RBAC registrados en Supabase
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setCreateNotice('');
            setIsModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-aura-jade hover:bg-aura-jade-hover text-aura-ivory font-semibold text-xs transition-colors cursor-pointer shadow-sm shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Nuevo Usuario</span>
        </button>
      </div>

      {/* Explicit security notice banner */}
      <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed">
        <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold">Alta segura pendiente de endpoint:</span> La creación de
          nuevos usuarios desde el panel está preparada en UI y se enlazará a una Edge Function /
          webhook seguro de n8n para evitar cerrar la sesión activa del administrador.
        </div>
      </div>

      {/* Tabla de Usuarios */}
      <div className="bg-aura-ivory border border-aura-border rounded-2xl p-6 shadow-xs">
        {loadingUsuarios ? (
          <div className="flex flex-col items-center justify-center py-12 text-aura-slate">
            <Loader2 className="w-7 h-7 animate-spin text-aura-jade mb-3" />
            <p className="text-xs font-medium">Cargando directorio de usuarios desde Supabase...</p>
          </div>
        ) : usuarios.length === 0 ? (
          <div className="text-center py-12 text-aura-slate">
            <div className="w-12 h-12 rounded-2xl bg-aura-cream border border-aura-border flex items-center justify-center mx-auto mb-3 text-aura-navy">
              <UserPlus className="w-5 h-5" />
            </div>
            <p className="text-sm font-semibold text-aura-navy">
              No hay usuarios visibles en perfiles
            </p>
            <p className="text-xs text-aura-slate mt-1 max-w-md mx-auto">
              Verifica las políticas RLS de lectura para tu rol administrador o registra el primer
              perfil cuando el endpoint seguro esté activo.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-aura-border text-aura-slate font-semibold uppercase tracking-wider text-[11px]">
                  <th className="pb-3 px-4">Usuario</th>
                  <th className="pb-3 px-4">Rol RBAC</th>
                  <th className="pb-3 px-4">ID</th>
                  <th className="pb-3 px-4">Fecha de Creación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-aura-border/70">
                {usuarios.map((u) => (
                  <tr key={u.id} className="hover:bg-aura-cream/60 transition-colors">
                    <td className="py-4 px-4 font-medium text-aura-ink flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-aura-navy text-aura-cream flex items-center justify-center font-semibold text-xs shrink-0">
                        {(u.nombre || u.email || 'U')
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                      <div>
                        <p className="text-aura-navy font-semibold">{u.nombre || 'Sin nombre'}</p>
                        <p className="text-[11px] text-aura-slate">
                          {u.email || u.correo || 'Sin correo registrado'}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border ${getRoleBadge(
                          u.rol
                        )}`}
                      >
                        {u.rol || 'sin_rol'}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono text-aura-slate text-[11px]">
                      {u.id ? `${u.id.slice(0, 8)}…` : 'N/A'}
                    </td>
                    <td className="py-4 px-4 text-aura-slate text-[11px]">
                      {u.creado_en
                        ? new Date(u.creado_en).toLocaleDateString('es-ES', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })
                        : 'Reciente'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );

  // 3. Módulo Triage & Pacientes
  const renderTriage = () => (
    <div className="bg-aura-ivory border border-aura-border rounded-2xl p-12 text-center shadow-xs flex flex-col items-center justify-center min-h-[380px]">
      <div className="w-14 h-14 rounded-2xl bg-aura-jade/10 border border-aura-jade/20 text-aura-jade flex items-center justify-center mb-5">
        <Users className="w-7 h-7" />
      </div>
      <h2 className="font-serif text-2xl font-semibold text-aura-navy mb-2">
        Módulo de Triage & Pacientes
      </h2>
      <p className="text-sm text-aura-slate max-w-md mb-6 leading-relaxed">
        Centralizará valoraciones clínicas, recepción desde Concierge WhatsApp, expedientes
        prequirúrgicos y seguimiento posoperatorio.
      </p>
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-aura-cream text-aura-navy text-xs font-semibold border border-aura-border">
        <Clock className="w-3.5 h-3.5 text-aura-gold" />
        Próxima fase operativa
      </span>
    </div>
  );

  // 4. Módulo Directorio Médico
  const renderDirectorio = () => (
    <div className="bg-aura-ivory border border-aura-border rounded-2xl p-12 text-center shadow-xs flex flex-col items-center justify-center min-h-[380px]">
      <div className="w-14 h-14 rounded-2xl bg-aura-jade/10 border border-aura-jade/20 text-aura-jade flex items-center justify-center mb-5">
        <UserCheck className="w-7 h-7" />
      </div>
      <h2 className="font-serif text-2xl font-semibold text-aura-navy mb-2">
        Directorio Médico & Especialistas
      </h2>
      <p className="text-sm text-aura-slate max-w-md mb-6 leading-relaxed">
        Gestión de cirujanos acreditados, habilitaciones clínicas vigentes, disponibilidad de
        quirófano y evaluaciones NPS.
      </p>
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-aura-cream text-aura-navy text-xs font-semibold border border-aura-border">
        <Clock className="w-3.5 h-3.5 text-aura-gold" />
        Próxima fase operativa
      </span>
    </div>
  );

  // 5. Módulo Logística & Viajes
  const renderLogistica = () => (
    <div className="bg-aura-ivory border border-aura-border rounded-2xl p-12 text-center shadow-xs flex flex-col items-center justify-center min-h-[380px]">
      <div className="w-14 h-14 rounded-2xl bg-aura-jade/10 border border-aura-jade/20 text-aura-jade flex items-center justify-center mb-5">
        <MapPin className="w-7 h-7" />
      </div>
      <h2 className="font-serif text-2xl font-semibold text-aura-navy mb-2">
        Logística & Gestión de Viajes
      </h2>
      <p className="text-sm text-aura-slate max-w-md mb-6 leading-relaxed">
        Coordinación de vuelos, hoteles 5★ de recuperación, asignaciones de choferes privados y
        rondas de enfermería 24/7.
      </p>
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-aura-cream text-aura-navy text-xs font-semibold border border-aura-border">
        <Clock className="w-3.5 h-3.5 text-aura-gold" />
        Próxima fase operativa
      </span>
    </div>
  );

  const renderContent = () => {
    switch (activeView) {
      case 'usuarios':
        return renderUsuarios();
      case 'triage':
        return renderTriage();
      case 'directorio':
        return renderDirectorio();
      case 'logistica':
        return renderLogistica();
      case 'dashboard':
      default:
        return renderDashboard();
    }
  };

  const getHeaderTitle = () => {
    switch (activeView) {
      case 'usuarios':
        return 'Usuarios & Roles';
      case 'triage':
        return 'Triage & Pacientes';
      case 'directorio':
        return 'Directorio Médico';
      case 'logistica':
        return 'Logística & Viajes';
      case 'dashboard':
      default:
        return 'Resumen Operativo';
    }
  };

  const SidebarContent = (
    <div className="h-full flex flex-col justify-between p-6">
      <div>
        <div className="mb-10 px-1 flex items-center justify-between">
          <AuraLogo variant="light" size="sm" showTagline />
          <button
            type="button"
            onClick={() => setIsMobileSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-aura-cream/70 hover:text-aura-cream"
            aria-label="Cerrar menú lateral"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-aura-cream/12 text-aura-cream border border-aura-gold/40 shadow-xs'
                    : 'text-aura-cream/70 hover:text-aura-cream hover:bg-aura-cream/5'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${isActive ? 'text-aura-gold' : 'text-aura-cream/60'}`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-6 border-t border-aura-cream/10">
        <button
          type="button"
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-aura-cream/75 hover:text-rose-200 hover:bg-rose-500/15 transition-all cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-aura-cream text-aura-ink flex selection:bg-aura-jade selection:text-aura-ivory font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-68 bg-aura-navy border-r border-aura-gold/20 shrink-0">
        {SidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-aura-navy/60 backdrop-blur-xs"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-aura-navy h-full shadow-2xl z-10">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 bg-aura-cream p-5 sm:p-8 overflow-y-auto min-w-0">
        {/* Header Top Bar */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-aura-border">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-aura-ivory border border-aura-border text-aura-navy"
              aria-label="Abrir navegación"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-aura-navy tracking-tight">
                {getHeaderTitle()}
              </h1>
              <p className="text-xs sm:text-sm text-aura-slate mt-0.5">
                Centro de Orquestación · AURA Medical Travel
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Bar */}
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-aura-slate" />
              <input
                type="text"
                placeholder="Buscar paciente, médico..."
                className="pl-10 pr-4 py-2 bg-aura-ivory border border-aura-border rounded-xl text-xs text-aura-ink placeholder:text-aura-slate/70 focus:border-aura-jade focus:outline-none w-60"
              />
            </div>

            {/* Notification Icon */}
            <button
              type="button"
              className="p-2.5 rounded-xl bg-aura-ivory border border-aura-border text-aura-slate hover:text-aura-navy transition-colors relative cursor-pointer"
              aria-label="Notificaciones"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-aura-jade" />
            </button>

            {/* Admin Profile */}
            <div className="flex items-center gap-2.5 pl-3 border-l border-aura-border">
              <div className="w-9 h-9 rounded-full bg-aura-navy text-aura-cream border border-aura-gold/40 flex items-center justify-center font-bold text-xs">
                AD
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-aura-navy">Admin General</p>
                <p className="text-[11px] text-aura-slate">Control Operativo</p>
              </div>
            </div>
          </div>
        </header>

        {/* Renderizado Condicional del Contenido Principal */}
        {renderContent()}
      </main>

      {/* Modal Creación de Usuario */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-aura-navy/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="absolute inset-0"
            onClick={() => setIsModalOpen(false)}
            aria-hidden="true"
          />

          <div className="relative bg-aura-ivory border border-aura-gold/40 rounded-3xl p-8 max-w-md w-full shadow-2xl overflow-hidden z-10">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-aura-navy via-aura-gold to-aura-jade" />

            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-aura-slate hover:text-aura-navy transition-colors rounded-xl hover:bg-aura-cream cursor-pointer"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-5">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-aura-jade/10 border border-aura-jade/20 text-aura-jade mb-3">
                <UserPlus className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-aura-navy tracking-tight">
                Crear Nuevo Usuario
              </h3>
              <p className="text-xs text-aura-slate mt-1">
                Registra un nuevo actor en el ecosistema AURA
              </p>
            </div>

            {/* Explicit warning about secure backend endpoint */}
            <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] leading-relaxed flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                Pendiente conectar endpoint seguro (Edge Function / n8n). No modifica ni cierra tu
                sesión actual de administrador.
              </span>
            </div>

            {createNotice && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-aura-jade text-xs font-medium leading-relaxed">
                {createNotice}
              </div>
            )}

            <form onSubmit={handleCreateUserSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-aura-navy mb-1">
                  Nombre Completo
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-aura-slate" />
                  <input
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. Dr. Roberto Gómez"
                    className="w-full pl-10 pr-4 py-2.5 bg-aura-cream border border-aura-border rounded-xl text-sm text-aura-ink placeholder:text-aura-slate/60 focus:border-aura-jade focus:ring-1 focus:ring-aura-jade focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-aura-navy mb-1">
                  Correo Electrónico
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-aura-slate" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="usuario@auramedicaltravel.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-aura-cream border border-aura-border rounded-xl text-sm text-aura-ink placeholder:text-aura-slate/60 focus:border-aura-jade focus:ring-1 focus:ring-aura-jade focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-aura-navy mb-1">
                  Contraseña Temporal
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-aura-slate" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 bg-aura-cream border border-aura-border rounded-xl text-sm text-aura-ink placeholder:text-aura-slate/60 focus:border-aura-jade focus:ring-1 focus:ring-aura-jade focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-aura-navy mb-1">
                  Rol de Usuario
                </label>
                <select
                  value={rol}
                  onChange={(e) => setRol(e.target.value)}
                  className="w-full px-4 py-2.5 bg-aura-cream border border-aura-border rounded-xl text-sm text-aura-ink focus:border-aura-jade focus:ring-1 focus:ring-aura-jade focus:outline-none cursor-pointer"
                >
                  <option value="medico">Médico / Especialista</option>
                  <option value="paciente">Paciente</option>
                  <option value="agencia_viajes">Agencia de Viajes</option>
                  <option value="chofer">Chofer de Transporte</option>
                  <option value="admin">Administrador General</option>
                </select>
              </div>

              <button
                type="submit"
                className="bg-aura-jade hover:bg-aura-jade-hover text-aura-ivory font-semibold w-full py-3 rounded-xl mt-2 transition-colors cursor-pointer shadow-sm text-sm"
              >
                Guardar Usuario
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
