/**
 * Layout del cliente que maneja el sidebar y navbar condicionalmente
 * Oculta el sidebar y navbar en páginas de autenticación
 */

'use client';

import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Ocultar sidebar y navbar en páginas de auth
  const isAuthPage = pathname.startsWith('/auth/');
  
  if (isAuthPage) {
    // Sin sidebar ni navbar - solo el contenido (fullscreen)
    return (
      <main className="w-100 bg-light" style={{ minHeight: '100vh' }}>
        {children}
      </main>
    );
  }
  
  // Con sidebar y navbar - layout normal
  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Navbar />
        <main className="flex-grow-1 bg-light p-4" style={{ overflowY: 'auto' }}>
          {children}
        </main>
      </div>
    </div>
  );
}

