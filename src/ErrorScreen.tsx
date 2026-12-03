import { Component, ReactNode } from "react";

const box = {
  maxWidth: 520,
  margin: "10vh auto",
  padding: 28,
  background: "#fff",
  borderRadius: 20,
  boxShadow: "0 8px 28px rgba(49,92,76,.15)",
  fontFamily: "system-ui,sans-serif",
  color: "#34423B",
  lineHeight: 1.5,
} as const;
const code = { background: "#F6F1E7", padding: "2px 6px", borderRadius: 6 } as const;

export function EnvMissing() {
  return (
    <div style={box}>
      <h2 style={{ marginTop: 0 }}>🎁 Falta configurar o Supabase</h2>
      <p>
        Crie o arquivo <code style={code}>.env</code> na raiz do projeto (copie o{" "}
        <code style={code}>.env.example</code>) com:
      </p>
      <pre style={{ ...code, padding: 12, overflow: "auto" }}>
        {"VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co\nVITE_SUPABASE_KEY=sua-chave-publica"}
      </pre>
      <p>
        Depois <b>pare e rode de novo</b> o <code style={code}>npm run dev</code>.
      </p>
    </div>
  );
}

export class ErrorBoundary extends Component<{ children: ReactNode }, { error?: Error }> {
  state: { error?: Error } = {};
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div style={box}>
        <h2 style={{ marginTop: 0 }}>Ops, algo deu errado</h2>
        <pre style={{ ...code, padding: 12, whiteSpace: "pre-wrap" }}>
          {this.state.error.message}
        </pre>
        <p>Abra o console do navegador (F12) para mais detalhes.</p>
      </div>
    );
  }
}
