import { supabase } from '../lib/supabaseClient'

export const loginUsuario = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  if (error) throw error
  return data
}

export const cerrarSesion = async () => {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export const obtenerSesionActual = async () => {
  const { data, error } = await supabase.auth.getSession()
  if (error) throw error
  return data.session
}
