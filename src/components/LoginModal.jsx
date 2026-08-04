import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Loader2, X, ShieldCheck } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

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

      console.log('Auth Data:', authData);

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
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      {/* Overlay backdrop clickable area */}
      <div 
        className="absolute inset-0" 
        onClick={onClose} 
        aria-hidden="true" 
      />

      {/* Card container */}
      <div className="relative bg-zinc-950 border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl overflow-hidden z-10">
        {/* Glow ambient background accents */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white transition-colors rounded-lg hover:bg-white/5 cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-semibold text-white tracking-tight">
            Acceso Seguro Aura
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Ingresa tus credenciales para acceder al portal
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium flex items-center justify-center animate-fade-in text-center">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Input */}
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Correo Electrónico
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@ejemplo.com"
                disabled={loading}
                className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-white/10 rounded-xl text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all disabled:opacity-50"
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Contraseña
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={loading}
                className="w-full pl-10 pr-10 py-2.5 bg-zinc-900 border border-white/10 rounded-xl text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all disabled:opacity-50"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="solid bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-medium w-full py-3 rounded-xl mt-6 flex items-center justify-center space-x-2 transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-emerald-950/40"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Verificando...</span>
              </>
            ) : (
              <span>Ingresar al Portal</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
