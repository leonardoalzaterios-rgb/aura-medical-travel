import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Car, ArrowLeft, LogOut, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import AuraLogo from '../components/AuraLogo';

export function DriverApp() {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
    } finally {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-aura-cream text-aura-ink flex flex-col font-sans">
      <header className="bg-aura-navy border-b border-aura-gold/25 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <AuraLogo variant="light" size="sm" showTagline />
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-aura-cream/80 hover:text-aura-cream transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Inicio</span>
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-aura-cream/10 hover:bg-rose-500/20 text-aura-cream text-xs font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Salir</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full bg-aura-ivory border border-aura-border rounded-3xl p-8 sm:p-10 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-aura-navy/10 border border-aura-navy/15 text-aura-navy flex items-center justify-center shrink-0">
              <Car className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-aura-gold">
                Operación en Terreno · RBAC Transporte
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-aura-navy">
                App de Transporte — Asignaciones
              </h1>
            </div>
          </div>

          <p className="text-sm text-aura-slate leading-relaxed mb-8">
            Consola operativa para conductores privados AURA. Consulta recogidas en aeropuerto,
            traslados hotel-clínica y confirmación de estado en tiempo real.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="p-4 rounded-2xl bg-aura-cream border border-aura-border">
              <MapPin className="w-5 h-5 text-aura-jade mb-2" />
              <p className="text-xs font-bold text-aura-navy">Rutas Asignadas</p>
              <p className="text-[11px] text-aura-slate mt-1">Sin traslados activos hoy</p>
            </div>
            <div className="p-4 rounded-2xl bg-aura-cream border border-aura-border">
              <Clock className="w-5 h-5 text-aura-gold mb-2" />
              <p className="text-xs font-bold text-aura-navy">Vuelos en Vivo</p>
              <p className="text-[11px] text-aura-slate mt-1">Ajuste automático por demora</p>
            </div>
            <div className="p-4 rounded-2xl bg-aura-cream border border-aura-border">
              <ShieldCheck className="w-5 h-5 text-aura-navy mb-2" />
              <p className="text-xs font-bold text-aura-navy">Protocolo Confort</p>
              <p className="text-[11px] text-aura-slate mt-1">Cuidado posquirúrgico</p>
            </div>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-aura-navy hover:bg-aura-navy-soft text-aura-cream transition-colors text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4 text-aura-gold" />
            <span>Volver a la página principal</span>
          </Link>
        </div>
      </main>
    </div>
  );
}

export default DriverApp;
