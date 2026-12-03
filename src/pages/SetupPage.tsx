import { FormEvent, useState } from "react";
import { useAuth } from "../auth";
import { Message, Msg } from "../components";
import { Button, Centered, Input, Muted } from "../styles";
import { updateName } from "../services";

export default function SetupPage() {
  const { session, reloadProfile } = useAuth();
  const [name, setName] = useState("");
  const [msg, setMsg] = useState<Message>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const n = name.trim();
    if (n.length < 2 || n.length > 60)
      return setMsg({ text: "O nome deve ter entre 2 e 60 caracteres.", bad: true });
    setBusy(true);
    try {
      await updateName(session!.user.id, n);
      await reloadProfile();
    } catch (err) {
      setMsg({ text: (err as Error).message, bad: true });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Centered style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 60 }}>👤</div>
        <h1>Como podemos te chamar?</h1>
        <Muted $center>
          Informe seu nome para que os outros participantes possam identificar você nos grupos.
        </Muted>
      </Centered>
      <form onSubmit={submit}>
        <Input
          placeholder="Digite seu nome"
          maxLength={60}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Msg m={msg} />
        <Button disabled={busy}>Continuar</Button>
      </form>
    </>
  );
}
