import { FormEvent, useState } from "react";
import { supabase } from "../lib/supabase";
import { Gift, Message, Msg, Snow } from "../components";
import { AuthLayout, Button, FormCard, Gifts, Hero, HeroIn, Input, Muted, Panel } from "../styles";

export default function AuthPage() {
  const [register, setRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [msg, setMsg] = useState<Message>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setMsg(null);
    const em = email.trim();
    if (!em || !pw) return setMsg({ text: "Preencha o e-mail e a senha.", bad: true });
    if (register && pw !== pw2) return setMsg({ text: "As senhas não coincidem.", bad: true });
    setBusy(true);
    try {
      if (register) {
        const { data, error } = await supabase.auth.signUp({
          email: em,
          password: pw,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        setMsg({
          text: data.session
            ? "Conta criada com sucesso!"
            : "Conta criada! Verifique seu e-mail para confirmar o cadastro.",
        });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: em, password: pw });
        if (error) throw error;
      }
    } catch (err) {
      const authError = err as Error & { code?: string };
      const invalidCredentials =
        authError.code === "invalid_credentials" ||
        authError.message === "Invalid login credentials";
      setMsg({
        text: !register && invalidCredentials ? "E-mail ou senha incorretos." : authError.message,
        bad: true,
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout>
      <Hero>
        <Snow inside />
        <HeroIn>
          <Gifts $big>
            <Gift size={84} />
            <Gift size={116} color="#E7BD72" ribbon="#C96B65" />
            <Gift size={84} color="#A8BDA8" />
          </Gifts>
          <h1>Natal em família</h1>
          <p>Organize o amigo secreto, monte sua lista de desejos e descubra quem você tirou.</p>
        </HeroIn>
      </Hero>
      <Panel>
        <FormCard>
          <h2 style={{ marginTop: 0 }}>{register ? "Criar conta" : "Bem-vindo de volta"}</h2>
          <Muted style={{ marginBottom: 18 }}>
            {register ? "Crie sua conta para participar." : "Entre para descobrir a magia do Natal."}
          </Muted>
          <form onSubmit={submit}>
            <Input
              type="email"
              placeholder="E-mail"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              type="password"
              placeholder="Senha"
              autoComplete={register ? "new-password" : "current-password"}
              value={pw}
              onChange={(e) => setPw(e.target.value)}
            />
            {register && (
              <Input
                type="password"
                placeholder="Confirmar senha"
                autoComplete="new-password"
                value={pw2}
                onChange={(e) => setPw2(e.target.value)}
              />
            )}
            <Msg m={msg} />
            <Button disabled={busy}>{register ? "Criar conta" : "Entrar"}</Button>
          </form>
          <Muted $center>
            {register ? "Já possui uma conta?" : "Ainda não possui uma conta?"}{" "}
            <Button
              type="button"
              $v="link"
              onClick={() => {
                setRegister(!register);
                setMsg(null);
                setPw("");
                setPw2("");
              }}
            >
              {register ? "Entrar" : "Criar conta"}
            </Button>
          </Muted>
        </FormCard>
      </Panel>
    </AuthLayout>
  );
}
