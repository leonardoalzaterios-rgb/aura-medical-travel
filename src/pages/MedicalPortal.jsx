import React from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, ArrowLeft } from 'lucide-react';

export function MedicalPortal() {
  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-xl w-full bg-zinc-950 border border-white/10 rounded-2xl p-8 text-center shadow-2xl relative z-10 backdrop-blur-sm">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-6">
          <Stethoscope className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-white tracking-tight mb-3">
          Portal Médico - Valoraciones
        </h1>
        <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
          Plataforma clínica para especialistas. Revisión de expedientes médicos, dictámenes y seguimiento pre/post-operatorio.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 border border-white/10 hover:border-emerald-500/40 text-zinc-300 hover:text-white transition-all text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a Inicio
        </Link>
      </div>
    </div>
  );
}

export default MedicalPortal;
