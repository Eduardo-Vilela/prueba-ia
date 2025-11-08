/**
 * Layout raíz de la aplicación
 * Importa Bootstrap y estructura básica
 * El ClientLayout maneja el sidebar condicionalmente
 */

import type { Metadata } from 'next';
import './globals.scss';
import ClientLayout from '@/components/ClientLayout';

export const metadata: Metadata = {
  title: 'Gym App - Gestión Integral',
  description: 'Sistema de gestión para gimnasios con Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
