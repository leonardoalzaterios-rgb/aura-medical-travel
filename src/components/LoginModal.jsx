import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Loader2, X, ShieldCheck } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import AuraLogo from './AuraLogo';

export const LoginModal = ({ isOpen = false, onClose }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Por favor, completa todos los campos.');
      return;
    }

    setLoading(true);

    try {
      // 1. Autenticación con Supabase
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        throw new Error('Credenciales inválidas. Por favor, verifica tus datos.');
      }

      if (!authData?.user) {
        throw new Error('No se pudo obtener la información del usuario.');
      }

      // 2. Consulta a la tabla 'perfiles' para obtener el rol
      const { data, error: profileError } = await supabase
        .from('perfiles')
        .select('rol')
        .eq('id', authData.user.id)
        .single();

      if (profileError || !data) {
        console.error('Error al consultar perfil:', profileError);
        throw new Error('No se encontró un rol asignado para este usuario.');
      }

      // 3. Redirección estricta según el rol (RBAC)
      switch (data.rol) {
        case 'admin':
          if (onClose) onClose();
          navigate('/admin');
          break;
        case 'medico':
          if (onClose) onClose();
          navigate('/medico');
          break;
        case 'paciente':
          if (onClose) onClose();
          navigate('/paciente');
          break;
        case 'agencia_viajes':
          if (onClose) onClose();
          navigate('/agencia');
          break;
        case 'chofer':
          if (onClose) onClose();
          navigate('/chofer');
          break;
        default:
          throw new Error('Rol no reconocido.');
      }
    } catch (err) {
      console.error('Error en proceso de login:', err);
      setError(err.message || 'Ocurrió un error inesperado al iniciar sesión.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-aura-navy/75 backdrop-blur-sm flex items-center justify-center p-4">
      {/* Overlay backdrop clickable area */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      {/* Card container */}
      <div className="relative bg-aura-ivory border border-aura-gold/40 rounded-3xl p-8 max-w-md w-full shadow-2xl overflow-hidden z-10">
        {/* Top subtle gold accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-aura-navy via-aura-gold to-aura-jade" />

        {/* Close Button */}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-aura-slate hover:text-aura-navy transition-colors rounded-xl hover:bg-aura-cream cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Header */}
        <div className="text-center mb-7">
          <div className="flex justify-center mb-4">
            <AuraLogo variant="dark" layout="horizontal" size="sm" />
          </div>
          <h2 className="font-serif text-2xl font-semibold text-aura-navy tracking-tight">
            Acceso a Portales AURA
          </h2>
          <p className="text-xs text-aura-slate mt-1.5">
            Autenticación segura con control de acceso por roles (RBAC)
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium text-center">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Input */}
          <div>
            <label className="block text-xs font-semibold text-aura-navy mb-1.5">
              Correo Electrónico
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-aura-slate">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nombre@auramedicaltravel.com"
                disabled={loading}
                className="w-full pl-10 pr-4 py-2.5 bg-aura-cream border border-aura-border rounded-xl text-sm text-aura-ink placeholder:text-aura-slate/60 focus:border-aura-jade focus:ring-1 focus:ring-aura-jade focus:outline-none transition-all disabled:opacity-50"
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-xs font-semibold text-aura-navy mb-1.5">
              Contraseña
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-aura-slate">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={loading}
                className="w-full pl-10 pr-10 py-2.5 bg-aura-cream border border-aura-border rounded-xl text-sm text-aura-ink placeholder:text-aura-slate/60 focus:border-aura-jade focus:ring-1 focus:ring-aura-jade focus:outline-none transition-all disabled:opacity-50"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-aura-slate hover:text-aura-navy transition-colors cursor-pointer"
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="bg-aura-jade hover:bg-aura-jade-hover text-aura-ivory font-semibold w-full py-3 rounded-xl mt-4 flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed shadow-md shadow-aura-jade/20 text-sm"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verificando credenciales...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>Ingresar al Portal</span>
              </>
            )}
          </button>
        </form>

        <p className="mt-5 text-[11px] text-center text-aura-slate">
          Serás redirigido automáticamente según tu perfil asignado.
        </p>
      </div>
    </div>
  );
};

export default LoginModal;
