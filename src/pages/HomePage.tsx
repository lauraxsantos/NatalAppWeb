import { FormEvent, useState } from "react";

import { useAuth } from "../auth";
import { celebrate } from "../lib/confetti";
import { Gift, Loading, Message, Msg, Snow } from "../components";
import {
  Banner,
  Button,
  Card,
  Code,
  Cols,
  Empty,
  Err,
  Eyebrow,
  GCard,
  GGrid,
  Gifts,
  Input,
  Muted,
  Pill,
  Pop,
  Sec,
} from "../styles";
import { useAsync } from "../hooks";

import { statusText } from "../lib/utils";
import { createGroup, fetchGroups, joinGroup } from "../services";

export default function HomePage() {
  const { profile } = useAuth();
  const groups = useAsync(fetchGroups, []);
  const [groupName, setGroupName] = useState("");
  const [code, setCode] = useState("");
  const [created, setCreated] = useState<string | null>(null);
  const [msg, setMsg] = useState<Message>(null);
  const [busy, setBusy] = useState(false);

  async function run(fn: () => Promise<void>) {
    setMsg(null);
    setBusy(true);
    try {
      await fn();
      groups.reload();
    } catch (err) {
      setMsg({ text: (err as Error).message, bad: true });
    } finally {
      setBusy(false);
    }
  }

  const onCreate = (e: FormEvent) => {
    e.preventDefault();
    const name = groupName.trim();
    if (!name) return setMsg({ text: "Informe o nome do grupo.", bad: true });
    void run(async () => {
      const r = await createGroup(name);
      setCreated(r.inviteCode);
      celebrate();
      setGroupName("");
      setMsg({ text: "Grupo criado com sucesso!" });
    });
  };

  const onJoin = (e: FormEvent) => {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (!c) return setMsg({ text: "Informe o código do convite.", bad: true });
    void run(async () => {
      await joinGroup(c);
      setCode("");
      setMsg({ text: "Você entrou no grupo!" });
    });
  };

  return (
    <>
      <Card as="div" style={{ background: "none", boxShadow: "none", padding: 0 }}>
        <h1>Olá, {profile?.name} 👋</h1>
        <Muted>O Natal fica melhor quando compartilhado.</Muted>
      </Card>
      <Cols>
        <div>
          <Banner>
            <Snow inside />
            <Gifts>
              <Gift size={54} />
              <Gift size={74} color="#E7BD72" ribbon="#C96B65" />
              <Gift size={54} color="#A8BDA8" />
            </Gifts>
            <Eyebrow>UM NATAL ESPECIAL</Eyebrow>
            <h2>Presentear é o presente.</h2>
            <p>Compartilhe momentos, carinho e boas surpresas.</p>
          </Banner>
          <Card as="form" onSubmit={onCreate}>
            <h3>🎄 Criar um grupo</h3>
            <Input
              placeholder="Nome do grupo"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
            />
            <Button disabled={busy}>Criar grupo</Button>
            {created && (
              <Pop>
                <Muted>Código de convite</Muted>
                <Code>{created}</Code>
                <Muted>Compartilhe esse código com os participantes.</Muted>
              </Pop>
            )}
          </Card>
          <Card as="form" onSubmit={onJoin}>
            <h3>🔑 Entrar com código</h3>
            <Input
              placeholder="Código do convite"
              autoCapitalize="characters"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <Button $v="ghost" disabled={busy}>
              Entrar em grupo
            </Button>
          </Card>
          <Msg m={msg} />
        </div>
        <div>
          <Sec>Meus grupos</Sec>
          {groups.loading && !groups.data ? (
            <Loading />
          ) : groups.error ? (
            <Err>{groups.error}</Err>
          ) : !groups.data?.length ? (
            <Empty>
              <Gift size={80} />
              <Muted $center>
                Você ainda não participa de nenhum grupo.
                <br />
                Crie um ou entre com um código.
              </Muted>
            </Empty>
          ) : (
            <GGrid>
              {groups.data.map((g) => (
                <GCard key={g.id} to={`/${g.id}`}>
                  <Gift size={44} color={g.status === "drawn" ? "#315C4C" : "#C96B65"} />
                  <h3>{g.name}</h3>
                  <Muted>👥 {g.member_count} participantes</Muted>
                  <Pill $v={g.status === "drawn" ? "ok" : undefined}>● {statusText(g.status)}</Pill>
                </GCard>
              ))}
            </GGrid>
          )}
        </div>
      </Cols>
    </>
  );
}
