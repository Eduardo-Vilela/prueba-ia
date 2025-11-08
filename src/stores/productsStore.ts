/**
 * Store global para Productos usando Zustand
 * Cachea los productos para evitar peticiones repetidas
 */

import { create } from 'zustand';
import { getAllProducts } from '../services/productsService';
import { BalanzaProduct } from '../types';

interface ProductsStore {
  // Estado
  products: BalanzaProduct[];
  loading: boolean;
  error: string | null;
  lastFetch: number | null;
  
  // Acciones
  fetchProducts: () => Promise<void>;
  invalidate: () => void;
  reset: () => void;
}

// Cache duration: 2 minutos (productos cambian más frecuentemente)
const CACHE_DURATION = 2 * 60 * 1000;

export const useProductsStore = create<ProductsStore>((set, get) => ({
  // Estado inicial
  products: [],
  loading: false,
  error: null,
  lastFetch: null,

  // Cargar productos (con cache inteligente)
  fetchProducts: async () => {
    const state = get();
    
    // Si ya hay datos en cache y no han expirado, no hacer petición
    if (
      state.products.length > 0 &&
      state.lastFetch &&
      Date.now() - state.lastFetch < CACHE_DURATION
    ) {
      console.log('🎯 Usando productos desde cache (no hacer petición)');
      return;
    }

    // Si ya está cargando, no duplicar petición
    if (state.loading) {
      console.log('⏳ Ya se están cargando los productos, esperar...');
      return;
    }

    try {
      set({ loading: true, error: null });
      console.log('📡 Cargando productos desde /products/list...');
      
      const data = await getAllProducts();
      
      set({
        products: data,
        loading: false,
        lastFetch: Date.now(),
      });
      
      console.log('✅ Productos cargados y guardados en store:', data);
    } catch (err: any) {
      set({
        error: err.message || 'Error al cargar productos',
        loading: false,
      });
      console.error('❌ Error al cargar productos:', err);
    }
  },

  // Invalidar cache (forzar recarga en próxima consulta)
  invalidate: () => {
    console.log('🔄 Cache de productos invalidado');
    set({ lastFetch: null });
  },

  // Reset completo del store
  reset: () => {
    console.log('🔄 Store de productos reseteado');
    set({
      products: [],
      loading: false,
      error: null,
      lastFetch: null,
    });
  },
}));

