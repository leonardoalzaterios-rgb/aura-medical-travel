import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, ArrowLeft, LogOut, Plane, HeartPulse, MessageCircle } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import AuraLogo from '../components/AuraLogo';

export function PatientDashboard() {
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
            <div className="w-14 h-14 rounded-2xl bg-aura-jade/10 border border-aura-jade/20 text-aura-jade flex items-center justify-center shrink-0">
              <Compass className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-aura-gold">
                Portal del Paciente · AURA
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-aura-navy">
                Mi Viaje — Itinerario Interactivo
              </h1>
            </div>
          </div>

          <p className="text-sm text-aura-slate leading-relaxed mb-8">
            Centro de experiencia del paciente. Aquí consultarás tu agenda clínica, vuelos, hotel
            5★, traslados privados, indicaciones posoperatorias y tu canal de alertas 24/7.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="p-4 rounded-2xl bg-aura-cream border border-aura-border">
              <Plane className="w-5 h-5 text-aura-navy mb-2" />
              <p className="text-xs font-bold text-aura-navy">Itinerario & Hotel</p>
              <p className="text-[11px] text-aura-slate mt-1">Pendiente de confirmación</p>
            </div>
            <div className="p-4 rounded-2xl bg-aura-cream border border-aura-border">
              <HeartPulse className="w-5 h-5 text-aura-jade mb-2" />
              <p className="text-xs font-bold text-aura-navy">Plan de Recuperación</p>
              <p className="text-[11px] text-aura-slate mt-1">Enfermería y controles 24/7</p>
            </div>
            <div className="p-4 rounded-2xl bg-aura-cream border border-aura-border">
              <MessageCircle className="w-5 h-5 text-aura-gold mb-2" />
              <p className="text-xs font-bold text-aura-navy">Concierge Directo</p>
              <p className="text-[11px] text-aura-slate mt-1">Soporte bilingüe activo</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://wa.me/573000000000?text=Hola,%20necesito%20ayuda%20en%20mi%20portal%20de%20paciente%20AURA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-aura-jade hover:bg-aura-jade-hover text-aura-ivory transition-colors text-xs font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Hablar con Concierge</span>
            </a>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-aura-cream border border-aura-border hover:border-aura-navy text-aura-navy transition-colors text-xs font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver a Inicio</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default PatientDashboard;
