/**
 * Store global para Usuarios usando Zustand
 * Cachea los usuarios para evitar peticiones repetidas
 */

import { create } from 'zustand';
import { getAllUsers } from '../services/usersService';
import { BalanzaUser } from '../types';

interface UsersStore {
  // Estado
  users: BalanzaUser[];
  loading: boolean;
  error: string | null;
  lastFetch: number | null;
  
  // Acciones
  fetchUsers: () => Promise<void>;
  invalidate: () => void;
  reset: () => void;
}

// Cache duration: 2 minutos
const CACHE_DURATION = 2 * 60 * 1000;

export const useUsersStore = create<UsersStore>((set, get) => ({
  // Estado inicial
  users: [],
  loading: false,
  error: null,
  lastFetch: null,

  // Cargar usuarios (con cache inteligente)
  fetchUsers: async () => {
    const state = get();
    
    // Si ya hay datos en cache y no han expirado, no hacer petición
    if (
      state.users.length > 0 &&
      state.lastFetch &&
      Date.now() - state.lastFetch < CACHE_DURATION
    ) {
      console.log('🎯 Usando usuarios desde cache (no hacer petición)');
      return;
    }

    // Si ya está cargando, no duplicar petición
    if (state.loading) {
      console.log('⏳ Ya se están cargando los usuarios, esperar...');
      return;
    }

    try {
      set({ loading: true, error: null });
      console.log('📡 Cargando usuarios desde /users/list...');
      
      const data = await getAllUsers();
      
      set({
        users: data,
        loading: false,
        lastFetch: Date.now(),
      });
      
      console.log('✅ Usuarios cargados y guardados en store:', data);
    } catch (err: any) {
      set({
        error: err.message || 'Error al cargar usuarios',
        loading: false,
      });
      console.error('❌ Error al cargar usuarios:', err);
    }
  },

  // Invalidar cache (forzar recarga en próxima consulta)
  invalidate: () => {
    console.log('🔄 Cache de usuarios invalidado');
    set({ lastFetch: null });
  },

  // Reset completo del store
  reset: () => {
    console.log('🔄 Store de usuarios reseteado');
    set({
      users: [],
      loading: false,
      error: null,
      lastFetch: null,
    });
  },
}));

