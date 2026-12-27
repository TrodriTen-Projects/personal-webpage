import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props { children: ReactNode }
interface State { hasError: boolean }

/** Si un componente falla al renderizar, muestra una salida en vez de una página en blanco. */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Error de render:', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-negro px-6 text-center text-hueso">
        <p className="titulo text-3xl">Algo salió mal</p>
        <p className="max-w-md opacity-70">Recarga la página o vuelve al inicio.</p>
        <div className="flex gap-3">
          <button type="button" onClick={() => window.location.reload()} className="rounded-full bg-amarillo px-6 py-2.5 font-extrabold text-negro">
            Recargar
          </button>
          <a href="/" className="rounded-full border-[1.5px] border-hueso px-6 py-2.5 font-extrabold">
            Ir al inicio
          </a>
        </div>
      </div>
    );
  }
}
