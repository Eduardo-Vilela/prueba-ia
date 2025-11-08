/**
 * Store global para Roles usando Zustand
 * Cachea los roles para evitar peticiones repetidas
 */

import { create } from 'zustand';
import { getAllRoles, BalanzaRole } from '../services/rolesService';

interface RolesStore {
  // Estado
  roles: BalanzaRole[];
  loading: boolean;
  error: string | null;
  lastFetch: number | null;
  
  // Acciones
  fetchRoles: () => Promise<void>;
  invalidate: () => void;
  reset: () => void;
}

// Cache duration: 5 minutos (los roles no cambian frecuentemente)
const CACHE_DURATION = 5 * 60 * 1000;

export const useRolesStore = create<RolesStore>((set, get) => ({
  // Estado inicial
  roles: [],
  loading: false,
  error: null,
  lastFetch: null,

  // Cargar roles (con cache inteligente)
  fetchRoles: async () => {
    const state = get();
    
    // Si ya hay datos en cache y no han expirado, no hacer petición
    if (
      state.roles.length > 0 &&
      state.lastFetch &&
      Date.now() - state.lastFetch < CACHE_DURATION
    ) {
      console.log('🎯 Usando roles desde cache (no hacer petición)');
      return;
    }

    // Si ya está cargando, no duplicar petición
    if (state.loading) {
      console.log('⏳ Ya se están cargando los roles, esperar...');
      return;
    }

    try {
      set({ loading: true, error: null });
      console.log('📡 Cargando roles desde /roles/list...');
      
      const data = await getAllRoles();
      
      set({
        roles: data,
        loading: false,
        lastFetch: Date.now(),
      });
      
      console.log('✅ Roles cargados y guardados en store:', data);
    } catch (err: any) {
      set({
        error: err.message || 'Error al cargar roles',
        loading: false,
      });
      console.error('❌ Error al cargar roles:', err);
    }
  },

  // Invalidar cache (forzar recarga en próxima consulta)
  invalidate: () => {
    console.log('🔄 Cache de roles invalidado');
    set({ lastFetch: null });
  },

  // Reset completo del store
  reset: () => {
    console.log('🔄 Store de roles reseteado');
    set({
      roles: [],
      loading: false,
      error: null,
      lastFetch: null,
    });
  },
}));

