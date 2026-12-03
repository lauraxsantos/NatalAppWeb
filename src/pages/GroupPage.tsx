import { useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../auth";
import { Back, Gift, Loading, Message, Msg, Snow } from "../components";
import {
  Avatar,
  Button,
  Err,
  ButtonLink,
  Code,
  Cols,
  Count,
  Eyebrow,
  HeroCard,
  Invite,
  Muted,
  PList,
  Pill,
  Row,
  Sec,
} from "../styles";
import { useAsync } from "../hooks";
import { statusText } from "../lib/utils";
import { fetchGroupDetails, performDraw } from "../services";

export default function GroupPage() {
  const { id = "" } = useParams();
  const { session } = useAuth();
  const { data: g, error, loading, reload } = useAsync(() => fetchGroupDetails(id), [id]);
  const [msg, setMsg] = useState<Message>(null);
  const [drawing, setDrawing] = useState(false);
  const [copied, setCopied] = useState(false);

  if (loading && !g) return <Loading text="Carregando grupo…" />;
  if (error || !g)
    return (
      <>
        <Back to="/" />
        <Err>{error}</Err>
      </>
    );

  const me = session!.user.id;
  const isAdmin = g.participants.some((p) => p.userId === me && p.role === "admin");
  const drawn = g.status === "drawn";

  async function draw() {
    if (
      !confirm(
        "Realizar sorteio?\n\nO sorteio não poderá ser desfeito. Depois dele, as listas de presentes ficarão bloqueadas.",
      )
    )
      return;
    setDrawing(true);
    setMsg(null);
    try {
      await performDraw(id);
      reload();
    } catch (err) {
      setMsg({ text: (err as Error).message, bad: true });
    } finally {
      setDrawing(false);
    }
  }

  return (
    <>
      <Back to="/" />
      <Cols>
        <div>
          <HeroCard>
            <Snow inside />
            <Gift size={78} color="#E7BD72" ribbon="#C96B65" />
            <h1>{g.name}</h1>
            <Pill $v="light">● {statusText(g.status)}</Pill>
            <Invite>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  gap: 8,
                }}
              >
                <Eyebrow>CÓDIGO DE CONVITE</Eyebrow>
                <Button
                  $v="ghost"
                  $sm
                  onClick={() => {
                    void navigator.clipboard?.writeText(g.inviteCode);
                    setCopied(true);
                  }}
                >
                  {copied ? "Copiado ✓" : "Copiar"}
                </Button>
              </div>
              <Code $light>{g.inviteCode}</Code>
            </Invite>
          </HeroCard>
          <Msg m={msg} />
          {!drawn && isAdmin && (
            <Button onClick={() => void draw()} disabled={drawing || g.participants.length < 2}>
              {drawing ? "Realizando sorteio..." : "🎲 Realizar sorteio"}
            </Button>
          )}
          <ButtonLink $v="ghost" to={`/${id}/lista`}>
            Minha lista de desejos
          </ButtonLink>
          {drawn && <ButtonLink to={`/${id}/resultado`}>Ver meu resultado</ButtonLink>}
        </div>
        <div>
          <Sec>
            Participantes <Count>{g.participants.length}</Count>
          </Sec>
          <PList>
            {g.participants.map((p) => (
              <Row key={p.userId}>
                <Avatar>{(p.name ?? "?")[0].toUpperCase()}</Avatar>
                <div>
                  <b>{p.name ?? "Nome não informado"}</b>
                  {p.role === "admin" && <Muted>Administrador</Muted>}
                </div>
              </Row>
            ))}
          </PList>
        </div>
      </Cols>
    </>
  );
}
