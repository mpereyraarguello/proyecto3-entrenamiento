// pages/vista-prueba/VistaPrueba.tsx

import { Button } from "./components/Button/Button";

// Pantalla temporal para probar componentes. Borrar antes de producción.
export default function VistaPrueba() {
  return (
    <main
      style={{
        maxWidth: 900,
        margin: '0 auto',
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}
    >
      <header style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div
          style={{
            background: 'var(--color-gris-oscuro)',
            borderRadius: 12,
            padding: 12,
            color: 'var(--color-verde-neon)',
            display: 'flex',
          }}
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 3h6" />
            <path d="M10 3v6.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V3" />
            <path d="M7.5 15h9" />
          </svg>
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: '2rem' }}>Vista de prueba</h1>
          <p style={{ margin: 0, color: 'var(--color-gris-verdoso)' }}>
            Probá los componentes compartidos en un solo lugar.
          </p>
        </div>
      </header>

      {/* Agregá acá los componentes que quieras probar */}
      <Button></Button>
    </main>
  );
}