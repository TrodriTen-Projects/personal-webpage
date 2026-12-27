import { Suspense } from 'react';
import App from './App';
import ErrorBoundary from './components/ui/ErrorBoundary';
import { Isotipo } from './components/ui/Logo';

function Loader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-negro text-hueso">
      <Isotipo className="late h-14 w-auto" />
    </div>
  );
}

/** Árbol común al cliente (main.tsx) y al prerender (entry-server.tsx): debe ser idéntico en ambos. */
export default function Root() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Loader />}>
        <App />
      </Suspense>
    </ErrorBoundary>
  );
}
