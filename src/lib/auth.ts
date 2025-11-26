// Sistema de autenticação simples (localStorage)
// Em produção, usar Supabase ou similar

import { User } from './types';

const AUTH_KEY = 'gift_app_user';
const USERS_KEY = 'gift_app_users';

export interface AuthUser extends User {
  password: string;
}

// Obter usuários do localStorage
function getUsers(): AuthUser[] {
  if (typeof window === 'undefined') return [];
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
}

// Salvar usuários no localStorage
function saveUsers(users: AuthUser[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Registrar novo usuário
export function register(email: string, password: string): { success: boolean; error?: string; user?: User } {
  const users = getUsers();
  
  if (users.find(u => u.email === email)) {
    return { success: false, error: 'E-mail já cadastrado' };
  }

  const newUser: AuthUser = {
    id: crypto.randomUUID(),
    email,
    password,
    createdAt: new Date()
  };

  users.push(newUser);
  saveUsers(users);

  const { password: _, ...userWithoutPassword } = newUser;
  return { success: true, user: userWithoutPassword };
}

// Login
export function login(email: string, password: string): { success: boolean; error?: string; user?: User } {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return { success: false, error: 'E-mail ou senha incorretos' };
  }

  const { password: _, ...userWithoutPassword } = user;
  setCurrentUser(userWithoutPassword);
  return { success: true, user: userWithoutPassword };
}

// Logout
export function logout(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(AUTH_KEY);
}

// Obter usuário atual
export function getCurrentUser(): User | null {
  if (typeof window === 'undefined') return null;
  const user = localStorage.getItem(AUTH_KEY);
  return user ? JSON.parse(user) : null;
}

// Definir usuário atual
export function setCurrentUser(user: User): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

// Verificar se está autenticado
export function isAuthenticated(): boolean {
  return getCurrentUser() !== null;
}

// Resetar senha (simulado)
export function resetPassword(email: string): { success: boolean; error?: string } {
  const users = getUsers();
  const user = users.find(u => u.email === email);

  if (!user) {
    return { success: false, error: 'E-mail não encontrado' };
  }

  // Em produção, enviar e-mail de recuperação
  return { success: true };
}
