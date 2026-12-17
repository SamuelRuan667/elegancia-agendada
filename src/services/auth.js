import { supabase } from './supabase';

const FUNCTION_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/login`;

export async function login(email, senha) {
  const { data, error } = await supabase.functions.invoke('login', {
    body: {
      email,
      senha,
    },
  });

  if (error) {
    throw new Error('Não foi possível realizar o login.');
  }

  if (!data?.token || !data?.usuario) {
    throw new Error(data?.error || 'Resposta inválida do servidor.');
  }

  localStorage.setItem('authToken', data.token);
  localStorage.setItem('usuarioLogado', JSON.stringify(data.usuario));

  return data.usuario;
}

export function logout() {
  localStorage.removeItem('authToken');
  localStorage.removeItem('usuarioLogado');
}

export function getUsuarioLogado() {
  const usuario = localStorage.getItem('usuarioLogado');

  return usuario ? JSON.parse(usuario) : null;
}

export function getAuthToken() {
  return localStorage.getItem('authToken');
}

export function isAdmin() {
  return getUsuarioLogado()?.perfil === 'admin';
}