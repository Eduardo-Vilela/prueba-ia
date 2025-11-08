/**
 * Formulario de creación/edición de productos - Client Component
 * Adaptado para API de Balanza (clientes)
 * Props: id (opcional, si está presente es modo edición)
 */

'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { 
  getProductByUuid, 
  createProduct, 
  updateProduct
} from '../services/productsService';
import { CreateProductPayload, UpdateProductPayload } from '../types';
import { useProductsStore } from '../stores/productsStore';

interface FormProps {
  id?: string;
}

export default function ProductForm({ id }: FormProps) {
  const router = useRouter();
  const isEditMode = Boolean(id);
  
  // Obtener función para invalidar cache del store
  const invalidate = useProductsStore((state) => state.invalidate);

  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(isEditMode);
  const [error, setError] = useState('');

  // Si es modo edición, cargar datos del producto
  useEffect(() => {
    if (id) {
      loadProduct(id);
    }
  }, [id]);

  const loadProduct = async (productId: string) => {
    try {
      setLoadingData(true);
      const product = await getProductByUuid(productId);
      setName(product.name);
      setCode(product.code.toString());
    } catch (err: any) {
      setError(err.message || 'Error al cargar producto');
    } finally {
      setLoadingData(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isEditMode && id) {
        // Actualizar producto existente
        const payload: UpdateProductPayload = {
          code: parseInt(code),
          name,
        };
        await updateProduct(id, payload);
      } else {
        // Crear nuevo producto
        const payload: CreateProductPayload = {
          code: parseInt(code),
          name,
        };
        await createProduct(payload);
      }

      // Invalidar cache para que se recargue la lista
      invalidate();
      
      // Redirigir a lista y forzar refresh
      router.push('/products');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Error al guardar producto');
      setLoading(false);
    }
  };

  if (loadingData) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="card-title mb-4">
          {isEditMode ? 'Editar Producto' : 'Nuevo Producto'}
        </h2>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="code" className="form-label">
              Código <span className="text-danger">*</span>
            </label>
            <input
              type="number"
              className="form-control"
              id="code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
              disabled={loading}
              placeholder="Ej: 1, 2, 3..."
            />
            <small className="text-muted">
              Número único identificador del producto
            </small>
          </div>

          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Nombre <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={loading}
              placeholder="Ej: Soja, Maíz, Trigo..."
            />
          </div>

          <div className="d-flex gap-2">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Guardando...' : isEditMode ? 'Actualizar' : 'Crear'}
            </button>
            
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => router.back()}
              disabled={loading}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

