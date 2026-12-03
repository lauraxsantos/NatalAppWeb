/** Retorna a URL normalizada se for http(s); caso contrário null. */
export function safeUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:" ? u.href : null;
  } catch {
    return null;
  }
}

export const statusText = (status: string) =>
  status === "drawn" ? "Sorteio realizado" : "Aguardando sorteio";
