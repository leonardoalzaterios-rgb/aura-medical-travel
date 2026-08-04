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
  Loader2
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

export function AdminDashboard() {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('dashboard');

  // Estados para Usuarios
  const [usuarios, setUsuarios] = useState([]);
  const [loadingUsuarios, setLoadingUsuarios] = useState(false);

  // Estados para Modal de Creación
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rol, setRol] = useState('medico');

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
      pais: '🇺🇸 Estados Unidos',
      procedimiento: 'Rinoplastia Ultrasónica',
      estado: 'En Valoración',
      estadoColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      fecha: '03 Ago 2026'
    },
    {
      id: 'PAT-1093',
      nombre: 'John Smith',
      pais: '🇨🇦 Canadá',
      procedimiento: 'Implantes Mamarios Ergónomicos',
      estado: 'Aprobado',
      estadoColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      fecha: '02 Ago 2026'
    },
    {
      id: 'PAT-1094',
      nombre: 'Carlos Gómez',
      pais: '🇲🇽 México',
      procedimiento: 'Bypass Gástrico Laparoscópico',
      estado: 'Pendiente Vuelo',
      estadoColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
      fecha: '01 Ago 2026'
    }
  ];

  const getRoleBadge = (userRol) => {
    switch (userRol) {
      case 'admin':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'medico':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'paciente':
        return 'bg-sky-500/10 text-sky-400 border-sky-500/20';
      case 'agencia_viajes':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'chofer':
        return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
      default:
        return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20';
    }
  };

  const handleCreateUserSubmit = (e) => {
    e.preventDefault();
    console.log('Crear usuario:', { nombre, email, password, rol });
    alert('UI de creación lista. Pendiente enlazar endpoint seguro');
    setIsModalOpen(false);
    setNombre('');
    setEmail('');
    setPassword('');
    setRol('medico');
  };

  // 1. Módulo Principal Dashboard (KPIs + Tabla)
  const renderDashboard = () => (
    <>
      {/* KPI Metrics Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        <div className="bg-zinc-900 border border-white/5 rounded-xl p-6 shadow-lg relative overflow-hidden group hover:border-white/10 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium text-zinc-400">Pacientes Activos</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white">12</span>
            <span className="text-xs text-emerald-400 font-medium">+8% esta semana</span>
          </div>
        </div>

        <div className="bg-zinc-900 border border-white/5 rounded-xl p-6 shadow-lg relative overflow-hidden group hover:border-white/10 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium text-zinc-400">Cirugías este Mes</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white">4</span>
            <span className="text-xs text-zinc-400 font-medium">2 programadas</span>
          </div>
        </div>

        <div className="bg-zinc-900 border border-white/5 rounded-xl p-6 shadow-lg relative overflow-hidden group hover:border-white/10 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium text-zinc-400">Vuelos Pendientes</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Plane className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white">3</span>
            <span className="text-xs text-zinc-400 font-medium">Próximo en 12h</span>
          </div>
        </div>

        <div className="bg-zinc-900 border border-white/5 rounded-xl p-6 shadow-lg relative overflow-hidden group hover:border-white/10 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium text-zinc-400">Alertas Médicas</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-emerald-400">0</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Sistema Seguro
            </span>
          </div>
        </div>
      </section>

      {/* Recent Patients Table */}
      <section className="bg-zinc-900/50 border border-white/5 rounded-xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-white">Últimos Pacientes en Triage</h2>
            <p className="text-xs text-zinc-400 mt-0.5">Seguimiento en tiempo real del flujo pre-quirúrgico</p>
          </div>
          <button 
            type="button"
            onClick={() => setActiveView('triage')}
            className="text-xs font-medium text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer"
          >
            <span>Ver todos</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-zinc-400 font-medium">
                <th className="pb-3 px-4">Nombre</th>
                <th className="pb-3 px-4">País</th>
                <th className="pb-3 px-4">Procedimiento</th>
                <th className="pb-3 px-4">Estado</th>
                <th className="pb-3 px-4 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {mockPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="py-4 px-4 font-medium text-white flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center text-zinc-300 font-semibold text-xs shrink-0">
                      {patient.nombre.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-white font-medium">{patient.nombre}</p>
                      <p className="text-[10px] text-zinc-500">{patient.id} • {patient.fecha}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-zinc-300">
                    {patient.pais}
                  </td>
                  <td className="py-4 px-4 text-zinc-300">
                    {patient.procedimiento}
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium border ${patient.estadoColor}`}>
                      {patient.estado}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button 
                      type="button"
                      className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white border border-white/10 transition-colors text-xs font-medium cursor-pointer"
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
      {/* Top Header dentro del módulo */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-zinc-900/50 border border-white/5 rounded-xl p-6 shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-white">Gestión de Usuarios y Roles</h2>
          <p className="text-xs text-zinc-400 mt-1">Directorio global de actores del sistema y permisos asignados en Supabase</p>
        </div>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-medium text-xs transition-colors cursor-pointer shadow-lg shadow-emerald-950/40 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Nuevo Usuario</span>
        </button>
      </div>

      {/* Tabla de Usuarios */}
      <div className="bg-zinc-900/50 border border-white/5 rounded-xl p-6 shadow-xl">
        {loadingUsuarios ? (
          <div className="flex flex-col items-center justify-center py-12 text-zinc-400">
            <Loader2 className="w-8 h-8 animate-spin text-emerald-400 mb-3" />
            <p className="text-xs">Cargando base de datos de usuarios...</p>
          </div>
        ) : usuarios.length === 0 ? (
          <div className="text-center py-12 text-zinc-400">
            <UserPlus className="w-10 h-10 mx-auto text-zinc-600 mb-3" />
            <p className="text-sm font-medium text-zinc-300">No hay usuarios registrados</p>
            <p className="text-xs text-zinc-500 mt-1">Haz clic en "+ Nuevo Usuario" para dar de alta el primer perfil.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-zinc-400 font-medium">
                  <th className="pb-3 px-4">Nombre</th>
                  <th className="pb-3 px-4">Rol</th>
                  <th className="pb-3 px-4">ID</th>
                  <th className="pb-3 px-4">Fecha de Creación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {usuarios.map((u) => (
                  <tr key={u.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-4 font-medium text-white flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center text-zinc-300 font-semibold text-xs shrink-0">
                        {(u.nombre || u.email || 'U').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-white font-medium">{u.nombre || 'Sin nombre'}</p>
                        <p className="text-[10px] text-zinc-500">{u.email || u.correo || 'N/A'}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border ${getRoleBadge(u.rol)}`}>
                        {u.rol || 'sin_rol'}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono text-zinc-400 text-[11px]">
                      {u.id ? `${u.id.slice(0, 8)}...` : 'N/A'}
                    </td>
                    <td className="py-4 px-4 text-zinc-400 text-[11px]">
                      {u.creado_en ? new Date(u.creado_en).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Reciente'}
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

  // 3. Placeholder Módulo Triage & Pacientes
  const renderTriage = () => (
    <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-12 text-center shadow-xl backdrop-blur-sm flex flex-col items-center justify-center min-h-[400px]">
      <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
        <Users className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">Módulo de Triage & Pacientes</h2>
      <p className="text-sm text-zinc-400 max-w-md mb-6">
        Sección en construcción. Aquí podrás gestionar las valoraciones clínicas, historial médico y expedientes pre-quirúrgicos.
      </p>
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800 text-zinc-300 text-xs font-medium border border-white/10">
        <Clock className="w-3.5 h-3.5 text-emerald-400" />
        Próximamente disponible
      </span>
    </div>
  );

  // 4. Placeholder Módulo Directorio Médico
  const renderDirectorio = () => (
    <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-12 text-center shadow-xl backdrop-blur-sm flex flex-col items-center justify-center min-h-[400px]">
      <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
        <UserCheck className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">Directorio Médico & Especialistas</h2>
      <p className="text-sm text-zinc-400 max-w-md mb-6">
        Sección en construcción. Gestión de cirujanos acreditados, agendas de disponibilidad y certificaciones internacionales.
      </p>
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800 text-zinc-300 text-xs font-medium border border-white/10">
        <Clock className="w-3.5 h-3.5 text-emerald-400" />
        Próximamente disponible
      </span>
    </div>
  );

  // 5. Placeholder Módulo Logística & Viajes
  const renderLogistica = () => (
    <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-12 text-center shadow-xl backdrop-blur-sm flex flex-col items-center justify-center min-h-[400px]">
      <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
        <MapPin className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">Logística & Gestión de Viajes</h2>
      <p className="text-sm text-zinc-400 max-w-md mb-6">
        Sección en construcción. Asignaciones de choferes privados, coordinación de vuelos y hospedajes post-operatorios.
      </p>
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800 text-zinc-300 text-xs font-medium border border-white/10">
        <Clock className="w-3.5 h-3.5 text-emerald-400" />
        Próximamente disponible
      </span>
    </div>
  );

  // Selección dinámica de la vista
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

  // Título dinámico para el header principal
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

  return (
    <div className="min-h-screen bg-black text-white flex selection:bg-emerald-500 selection:text-white font-sans">
      {/* 1. Sidebar Left */}
      <aside className="w-64 bg-zinc-950 border-r border-white/10 p-6 flex flex-col justify-between shrink-0">
        <div>
          {/* Logo Aura Medical */}
          <div className="flex items-center gap-2 mb-10 px-2">
            <span className="text-2xl font-extrabold tracking-widest text-white">AURA</span>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              Medical
            </span>
          </div>

          {/* Nav Links con Interactividad & Estilos Dinámicos */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-400' : 'text-zinc-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom: Sign Out */}
        <div className="pt-6 border-t border-white/10">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer group"
          >
            <LogOut className="w-5 h-5 text-zinc-400 group-hover:text-red-400 transition-colors" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* 2. Main Content Area */}
      <main className="flex-1 bg-black p-8 overflow-y-auto min-w-0">
        {/* Header Top Bar */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              {getHeaderTitle()}
            </h1>
            <p className="text-sm text-zinc-400 mt-1">
              Bienvenido al Panel de Control de Aura Medical Travel
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Search Bar */}
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Buscar paciente, médico..."
                className="pl-10 pr-4 py-2 bg-zinc-900 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none w-64"
              />
            </div>

            {/* Notification Icon */}
            <button 
              type="button"
              className="p-2.5 rounded-xl bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white transition-colors relative cursor-pointer"
              aria-label="Notificaciones"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </button>

            {/* Admin Profile */}
            <div className="flex items-center gap-3 pl-2 border-l border-white/10">
              <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center font-bold text-xs">
                AD
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-white">Admin General</p>
                <p className="text-[11px] text-zinc-400">admin@aura.com</p>
              </div>
            </div>
          </div>
        </header>

        {/* 3. Renderizado Condicional del Contenido Principal */}
        {renderContent()}
      </main>

      {/* Modal Creación de Usuario */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div 
            className="absolute inset-0" 
            onClick={() => setIsModalOpen(false)} 
            aria-hidden="true" 
          />

          <div className="relative bg-zinc-950 border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl overflow-hidden z-10">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white transition-colors rounded-lg hover:bg-white/5 cursor-pointer"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-3">
                <UserPlus className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">Crear Nuevo Usuario</h3>
              <p className="text-xs text-zinc-400 mt-1">Registra un nuevo actor en la plataforma Aura</p>
            </div>

            <form onSubmit={handleCreateUserSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Nombre Completo</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. Dr. Roberto Gómez"
                    className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-white/10 rounded-xl text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Correo Electrónico</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="usuario@aura.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-white/10 rounded-xl text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Contraseña Temporal</label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-white/10 rounded-xl text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Rol de Usuario</label>
                <select
                  value={rol}
                  onChange={(e) => setRol(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-900 border border-white/10 rounded-xl text-sm text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all cursor-pointer"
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
                className="bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-medium w-full py-3 rounded-xl mt-6 transition-colors cursor-pointer shadow-lg shadow-emerald-950/40 text-sm"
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
