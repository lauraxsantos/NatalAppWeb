import { CSSProperties, useMemo } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./auth";
import { supabase } from "./lib/supabase";
import {
  Avatar,
  BackLink,
  Brand,
  Button,
  Err,
  Flake,
  LoadingBox,
  Lid,
  Muted,
  Ok,
  SnowWrap,
  Svg,
  TopBar,
  TopIn,
  UserBox,
  UserName,
} from "./styles";

export type Message = { text: string; bad?: boolean } | null;

export const Loading = ({ text = "Carregando…" }: { text?: string }) => (
  <LoadingBox>
    <Gift size={72} />
    <Muted $center>{text}</Muted>
  </LoadingBox>
);
export const Msg = ({ m }: { m: Message }) =>
  m ? m.bad ? <Err>{m.text}</Err> : <Ok>{m.text}</Ok> : null;
export const Back = ({ to }: { to: string }) => <BackLink to={to}>← Voltar</BackLink>;

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

/** Presente SVG animado. Dentro de <Reveal $open> a tampa se abre. */
export function Gift({
  size = 64,
  color = "#C96B65",
  ribbon = "#E7BD72",
  shake = false,
}: {
  size?: number;
  color?: string;
  ribbon?: string;
  shake?: boolean;
}) {
  return (
    <Svg $shake={shake} width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <rect x="8" y="26" width="48" height="32" rx="4" fill={color} />
      <rect x="28" y="26" width="8" height="32" fill={ribbon} />
      <Lid>
        <rect x="5" y="18" width="54" height="11" rx="3" fill={color} />
        <rect x="28" y="18" width="8" height="11" fill={ribbon} />
        <path
          d="M32 18c-6-13-19-7-12 0zM32 18c6-13 19-7 12 0z"
          fill="none"
          stroke={ribbon}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </Lid>
    </Svg>
  );
}

export function Snow({ inside = false }: { inside?: boolean }) {
  const flakes = useMemo(
    () =>
      Array.from(
        { length: inside ? 22 : 30 },
        () =>
          ({
            "--x": `${rnd(0, 100)}%`,
            "--s": `${rnd(3, 8)}px`,
            "--o": rnd(0.4, 0.9),
            "--d": `${rnd(9, 20)}s`,
            "--l": `${-rnd(0, 20)}s`,
            "--dx": `${rnd(-60, 60)}px`,
          }) as CSSProperties,
      ),
    [inside],
  );
  return (
    <SnowWrap $in={inside} aria-hidden>
      {flakes.map((f, i) => (
        <Flake key={i} style={f} />
      ))}
    </SnowWrap>
  );
}

export function Header() {
  const { profile } = useAuth();
  return (
    <TopBar>
      <TopIn>
        <Brand as={Link} to="/">
          <Gift size={36} />
          <span>Natal em família</span>
        </Brand>
        <UserBox>
          <Avatar>{profile?.name?.[0]?.toUpperCase()}</Avatar>
          <UserName>{profile?.name}</UserName>
          <Button $v="ghost" $sm onClick={() => void supabase.auth.signOut()}>
            Sair
          </Button>
        </UserBox>
      </TopIn>
    </TopBar>
  );
}
