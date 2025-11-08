/**
 * Lista de productos - Client Component
 * Adaptado para usar API de Balanza (/products)
 */

'use client';

import { useState, useEffect } from 'react';
import { deleteProduct, deleteProducts } from '../services/productsService';
import { useProductsStore } from '../stores/productsStore';

export default function ProductList() {
  // Obtener datos del store global (incluyendo lastFetch para saber si ya cargó)
  const { products, loading, error, fetchProducts, invalidate } = useProductsStore();
  const lastFetch = useProductsStore((state) => state.lastFetch);
  
  const [deleting, setDeleting] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    // Solo carga si no hay datos en cache
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = async (uuid: string, name: string) => {
    // Confirmar antes de eliminar
    if (!window.confirm(`¿Estás seguro de eliminar "${name}"?`)) {
      return;
    }

    try {
      setDeleting(uuid);
      await deleteProduct(uuid);
      
      // Invalidar cache y recargar
      invalidate();
      await fetchProducts();
      
      alert('Producto eliminado correctamente');
    } catch (err: any) {
      alert(err.message || 'Error al eliminar producto');
    } finally {
      setDeleting(null);
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(products.map(p => p.uuid));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (uuid: string, checked: boolean) => {
    if (checked) {
      setSelectedIds([...selectedIds, uuid]);
    } else {
      setSelectedIds(selectedIds.filter(id => id !== uuid));
    }
  };

  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) {
      alert('No hay productos seleccionados');
      return;
    }

    if (!window.confirm(`¿Estás seguro de eliminar ${selectedIds.length} producto(s)?`)) {
      return;
    }

    try {
      setDeleting('bulk');
      await deleteProducts(selectedIds);
      
      // Limpiar selección, invalidar cache y recargar
      setSelectedIds([]);
      invalidate();
      await fetchProducts();
      
      alert(`${selectedIds.length} producto(s) eliminado(s) correctamente`);
    } catch (err: any) {
      alert(err.message || 'Error al eliminar productos');
    } finally {
      setDeleting(null);
    }
  };

  // Mostrar spinner si está cargando O si nunca se ha cargado nada
  if (loading || (lastFetch === null && products.length === 0)) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p className="mt-3 text-muted">Cargando productos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  // Solo mostrar este mensaje si YA SE CARGÓ (lastFetch existe) y está vacío
  if (products.length === 0) {
    return (
      <div className="alert alert-info">
        No hay productos registrados todavía.
      </div>
    );
  }

  const allSelected = products.length > 0 && selectedIds.length === products.length;

  return (
    <>
      {/* Barra de selección múltiple */}
      <div className="d-flex justify-content-between align-items-center mb-3 p-3 bg-light rounded">
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            id="selectAll"
            checked={allSelected}
            onChange={(e) => handleSelectAll(e.target.checked)}
          />
          <label className="form-check-label" htmlFor="selectAll">
            Seleccionar todos ({selectedIds.length}/{products.length})
          </label>
        </div>
        
        {selectedIds.length > 0 && (
          <button
            onClick={handleDeleteSelected}
            className="btn btn-danger btn-sm"
            disabled={deleting === 'bulk'}
          >
            {deleting === 'bulk' ? '⏳ Eliminando...' : `🗑️ Eliminar ${selectedIds.length} seleccionado(s)`}
          </button>
        )}
      </div>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
      {products.map((product) => (
        <div key={product.uuid} className="col">
          <div className={`card h-100 shadow-sm ${selectedIds.includes(product.uuid) ? 'border-primary' : ''}`}>
            <div className="card-body">
              {/* Checkbox de selección */}
              <div className="form-check mb-2">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id={`check-${product.uuid}`}
                  checked={selectedIds.includes(product.uuid)}
                  onChange={(e) => handleSelectOne(product.uuid, e.target.checked)}
                />
              </div>
              <h5 className="card-title">{product.name}</h5>
              
              {/* Código del producto */}
              {product.code !== undefined && (
                <p className="card-text text-muted">
                  <strong>Código:</strong> {product.code}
                </p>
              )}
              
              {/* Estado activo */}
              <div className="mb-3">
                {product.active === 1 ? (
                  <span className="badge bg-success">Activo</span>
                ) : (
                  <span className="badge bg-secondary">Inactivo</span>
                )}
              </div>
            </div>
            <div className="card-footer bg-transparent">
              <div className="d-flex gap-2">
                <a
                  href={`/products/${product.uuid}/edit`}
                  className="btn btn-sm btn-outline-primary flex-grow-1"
                >
                  ✏️ Editar
                </a>
                <button
                  onClick={() => handleDelete(product.uuid, product.name)}
                  className="btn btn-sm btn-outline-danger"
                  disabled={deleting === product.uuid}
                >
                  {deleting === product.uuid ? '⏳' : '🗑️'}
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
    </>
  );
}

