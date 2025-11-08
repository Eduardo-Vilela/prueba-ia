/** @type {import('next').NextConfig} */
const nextConfig = {
  // No usar ISR - cada request renderiza SSR
  // Los componentes async con fetch no usan cache por defecto en App Router
}

module.exports = nextConfig

