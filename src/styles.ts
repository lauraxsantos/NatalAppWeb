import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import styled, { createGlobalStyle, css, keyframes } from "styled-components";

export const colors = {
  bg: "#FFF9F0",
  pri: "#315C4C",
  pri2: "#1F3F33",
  sec: "#A8BDA8",
  acc: "#C96B65",
  txt: "#34423B",
  mut: "#69766D",
  soft: "#F6F1E7",
  gold: "#E7BD72",
  red: "#c0392b",
};
const shadow = "0 8px 28px rgba(49,92,76,.10)";
const desktop = "@media (min-width: 900px)";

// ---------- animações ----------
const bob = keyframes`0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-9px) rotate(3deg)}`;
const shake = keyframes`0%,100%{transform:rotate(0)}10%,30%{transform:rotate(-7deg)}20%,40%{transform:rotate(7deg)}50%{transform:rotate(0) scale(1.05)}`;
const rise = keyframes`from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}`;
const pop = keyframes`from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}`;
const fall = keyframes`to{transform:translate3d(var(--dx),110vh,0)}`;

const riseAnim = css`
  animation: ${rise} 0.55s cubic-bezier(0.2, 0.8, 0.3, 1) both;
  &:nth-child(2) {
    animation-delay: 0.07s;
  }
  &:nth-child(3) {
    animation-delay: 0.14s;
  }
  &:nth-child(4) {
    animation-delay: 0.21s;
  }
  &:nth-child(5) {
    animation-delay: 0.28s;
  }
`;
const popAnim = css`
  animation: ${pop} 0.6s cubic-bezier(0.2, 1.6, 0.4, 1) both;
`;

export const GlobalStyle = createGlobalStyle`
  *{box-sizing:border-box}
  html{scroll-behavior:smooth}
  body{margin:0;color:${colors.txt};font:16px/1.45 Nunito,system-ui,sans-serif;min-height:100vh;
    background:radial-gradient(1200px 600px at 100% -10%,#F3E4C9 0,transparent 60%),radial-gradient(900px 500px at -10% 110%,#DDE8DC 0,transparent 60%) fixed,${colors.bg}}
  h1,h2,h3{font-family:Fredoka,Nunito,sans-serif}
  h1{font-size:clamp(26px,4vw,36px);margin:0 0 4px}
  h2{font-size:22px;margin:24px 0 12px}
  h3{margin:0 0 4px;font-size:18px}
  p{margin:4px 0}
  a{color:${colors.pri};font-weight:700}
  @media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}
`;

// ---------- texto ----------
export const Muted = styled.p<{ $center?: boolean }>`
  color: ${colors.mut};
  font-size: 14px;
  ${(p) => p.$center && "text-align:center;"}
`;
export const Err = styled.p`
  color: ${colors.red};
  font-size: 14px;
`;
export const Ok = styled.p`
  color: ${colors.pri};
  font-size: 14px;
`;
export const Centered = styled.div`
  text-align: center;
`;
export const Eyebrow = styled.small`
  color: ${colors.gold};
  letter-spacing: 2px;
  font-weight: 700;
  font-size: 11px;
`;
export const Code = styled.div<{ $light?: boolean }>`
  font:
    700 26px Fredoka,
    sans-serif;
  letter-spacing: 4px;
  color: ${(p) => (p.$light ? "#fff" : colors.pri)};
`;
export const Big = styled.div`
  font:
    700 clamp(32px, 7vw, 48px) Fredoka,
    sans-serif;
  color: ${colors.pri};
  margin: 6px 0;
  overflow-wrap: anywhere;
`;
export const Sec = styled.h2<{ $center?: boolean }>`
  margin-top: 0;
  ${(p) => p.$center && "text-align:center;"}
`;
export const Count = styled.span`
  background: ${colors.gold};
  color: ${colors.pri2};
  border-radius: 99px;
  padding: 1px 10px;
  font-size: 15px;
  margin-left: 6px;
`;
export const Pill = styled.span<{ $v?: "ok" | "light" }>`
  display: inline-block;
  margin-top: 6px;
  font-size: 12px;
  font-weight: 700;
  border-radius: 99px;
  padding: 3px 10px;
  color: ${(p) => (p.$v === "ok" ? colors.pri : p.$v === "light" ? "#fff" : "#C58D42")};
  background: ${(p) => (p.$v === "ok" ? "#E4EEE4" : p.$v === "light" ? "rgba(255,255,255,.18)" : "#FBF1DE")};
`;

// ---------- formulário ----------
const fieldCss = css`
  width: 100%;
  padding: 14px 16px;
  margin: 0 0 12px;
  border: 2px solid transparent;
  border-radius: 14px;
  background: ${colors.soft};
  font: inherit;
  color: inherit;
  transition: 0.2s;
  &:focus {
    outline: 0;
    border-color: ${colors.sec};
    background: #fff;
    box-shadow: 0 0 0 4px rgba(168, 189, 168, 0.3);
  }
`;
export const Input = styled.input`
  ${fieldCss}
`;
export const Textarea = styled.textarea`
  ${fieldCss}
`;

type BP = { $v?: "ghost" | "link" | "danger"; $sm?: boolean };
const buttonCss = (p: BP) => css`
  display: block;
  width: 100%;
  padding: 14px;
  border: 0;
  border-radius: 14px;
  background: ${colors.pri};
  color: #fff;
  font:
    700 16px Nunito,
    sans-serif;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  margin: 0 0 10px;
  transition:
    transform 0.15s,
    box-shadow 0.2s,
    background 0.2s;
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 18px rgba(49, 92, 76, 0.28);
    background: ${colors.pri2};
  }
  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
  ${
    p.$v === "ghost" &&
    css`
      background: #fff;
      color: ${colors.pri};
      box-shadow: inset 0 0 0 2px ${colors.sec};
      &:hover:not(:disabled) {
        background: ${colors.soft};
        box-shadow: inset 0 0 0 2px ${colors.sec};
      }
    `
  }
  ${
    (p.$v === "link" || p.$v === "danger") &&
    css`
      background: none;
      box-shadow: none;
      width: auto;
      display: inline;
      padding: 0;
      margin: 0;
      font-size: ${p.$v === "link" ? 14 : 13}px;
      color: ${p.$v === "link" ? colors.pri : colors.red};
      &:hover:not(:disabled) {
        transform: none;
        box-shadow: none;
        background: none;
        text-decoration: underline;
      }
    `
  }
  ${
    p.$sm &&
    css`
      width: auto;
      padding: 4px;
      margin: 0;
      font-size: 12px;
      border-radius: 8px;
    `
  }
`;
export const Button = styled.button<BP>`
  ${buttonCss}
`;
export const ButtonLink = styled(Link)<BP>`
  ${buttonCss}
`;
export const BackLink = styled(Link)`
  display: inline-block;
  margin-bottom: 14px;
  text-decoration: none;
  font-size: 14px;
  &:hover {
    text-decoration: underline;
  }
`;

// ---------- layout ----------
export const Wrap = styled.main`
  position: relative;
  z-index: 1;
  max-width: 1040px;
  margin: 0 auto;
  padding: 24px clamp(14px, 4vw, 20px) 72px;
`;
export const Screen = styled.div`
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 20px;
`;
export const LoadingBox = styled.div`
  padding: 40px;
  text-align: center;
`;
export const Cols = styled.div<{ $rev?: boolean }>`
  display: grid;
  gap: 28px;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  ${desktop} {
    grid-template-columns: ${(p) => (p.$rev ? "minmax(0,4fr) minmax(0,6fr)" : "minmax(0,5fr) minmax(0,7fr)")};
  }
`;
export const Stack = styled.div``;
export const GGrid = styled.div`
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr));
  & > * {
    margin: 0;
  }
`;
export const PList = styled.div`
  display: grid;
  gap: 12px;
  & > * {
    margin: 0;
  }
`;
export const Empty = styled.div`
  text-align: center;
  padding: 36px 12px;
`;

const cardBase = css`
  min-width: 0;
  background: #fff;
  border-radius: 20px;
  padding: 18px;
  margin-bottom: 14px;
  box-shadow: ${shadow};
  overflow-wrap: anywhere;
`;
const cardCss = css`
  ${cardBase}${riseAnim}
`;
export const Card = styled.div<{ $sticky?: boolean }>`
  ${cardCss}
  ${(p) =>
    p.$sticky &&
    css`
      ${desktop} {
        position: sticky;
        top: 86px;
      }
    `}
`;
export const FormCard = styled(Card)`
  width: 100%;
  max-width: 420px;
  padding: 28px;
`;
export const GCard = styled(Link)`
  ${cardCss} display:block;
  color: inherit;
  text-decoration: none;
  font-weight: 400;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
  &:hover {
    transform: translateY(-5px) rotate(-0.4deg);
    box-shadow: 0 14px 34px rgba(49, 92, 76, 0.18);
  }
  svg {
    margin-bottom: 8px;
  }
`;
export const Row = styled(Card)<{ $top?: boolean }>`
  display: flex;
  gap: 14px;
  align-items: ${(p) => (p.$top ? "flex-start" : "center")};
  & > div {
    min-width: 0;
  }
`;
export const Pop = styled.div`
  ${popAnim}
`;

/** Item de lista que entra, sai e se reposiciona com animação (use dentro de <AnimatePresence>). */
export const ItemRow = styled(motion.div)<{ $top?: boolean }>`
  ${cardBase} display:flex;
  gap: 14px;
  align-items: ${(p) => (p.$top ? "flex-start" : "center")};
`;
export const itemMotion = {
  layout: true as const,
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, x: -40 },
  transition: { duration: 0.25 },
};

// ---------- cabeçalho ----------
export const TopBar = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(255, 249, 240, 0.82);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(49, 92, 76, 0.1);
`;
export const TopIn = styled.div`
  max-width: 1040px;
  margin: 0 auto;
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`;
export const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: ${colors.pri};
  font:
    600 21px Fredoka,
    sans-serif;
  @media (max-width: 560px) {
    span {
      display: none;
    }
  }
`;
export const UserBox = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;
export const UserName = styled.span`
  @media (max-width: 560px) {
    display: none;
  }
`;
export const Avatar = styled.span`
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: ${colors.sec};
  color: ${colors.pri2};
  font:
    600 17px Fredoka,
    sans-serif;
`;

// ---------- presente, neve e confete ----------
export const Lid = styled.g`
  transition: transform 0.6s cubic-bezier(0.2, 1.7, 0.4, 1);
  transform-box: fill-box;
  transform-origin: 20% 100%;
`;
export const Svg = styled.svg<{ $shake?: boolean }>`
  overflow: visible;
  transform-origin: 50% 100%;
  animation: ${(p) =>
    p.$shake
      ? css`
          ${shake} 1.4s ease-in-out infinite
        `
      : css`
          ${bob} 3s ease-in-out infinite
        `};
`;
export const SnowWrap = styled.div<{ $in?: boolean }>`
  position: ${(p) => (p.$in ? "absolute" : "fixed")};
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;
export const Flake = styled.i`
  position: absolute;
  top: -12px;
  left: var(--x);
  width: var(--s);
  height: var(--s);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.95);
  opacity: var(--o);
  box-shadow: 0 0 6px ${colors.sec};
  animation: ${fall} var(--d) linear var(--l) infinite;
`;

// ---------- banners ----------
const heroCss = css`
  position: relative;
  overflow: hidden;
  color: #fff;
  background: linear-gradient(150deg, ${colors.pri}, ${colors.pri2});
  border-radius: 26px;
  padding: 20px;
  margin-bottom: 14px;
  box-shadow: 0 14px 34px rgba(31, 63, 51, 0.3);
  & > *:not(${SnowWrap}) {
    position: relative;
  }
`;
export const Gifts = styled.div<{ $big?: boolean }>`
  display: flex;
  align-items: flex-end;
  margin-bottom: ${(p) => (p.$big ? 18 : 14)}px;
  gap: ${(p) => (p.$big ? 14 : 6)}px;
  ${(p) => p.$big && "justify-content:center;"}
  ${(p) =>
    p.$big &&
    css`
      @media (max-width: 560px) {
        ${Svg} {
          height: auto;
          min-width: 0;
        }
        ${Svg}:nth-child(1),
        ${Svg}:nth-child(3) {
          flex: 84 1 0;
          width: 0;
        }
        ${Svg}:nth-child(2) {
          flex: 116 1 0;
          width: 0;
        }
      }
    `}
  ${Svg}:nth-child(2) {
    animation-delay: -0.8s;
    animation-duration: 3.4s;
  }
  ${Svg}:nth-child(3) {
    animation-delay: -1.6s;
    animation-duration: 2.8s;
  }
`;
export const Banner = styled.div`
  ${heroCss}${riseAnim}h2 {
    color: #fff;
    margin: 8px 0;
  }
  p {
    opacity: 0.85;
    font-size: 14px;
  }
`;
export const HeroCard = styled.div`
  ${heroCss}${riseAnim}text-align:center;
  h1 {
    margin-top: 6px;
  }
`;
export const Invite = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 18px;
  padding: 14px 16px;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  text-align: left;
`;

// ---------- login ----------
export const AuthLayout = styled.div`
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr;
  ${desktop} {
    grid-template-columns: 1.1fr 1fr;
  }
`;
export const Hero = styled.section`
  position: relative;
  overflow: hidden;
  display: grid;
  place-items: center;
  text-align: center;
  color: #fff;
  padding: 44px 24px;
  background: linear-gradient(160deg, ${colors.pri}, ${colors.pri2});
  h1 {
    color: #fff;
    font-size: clamp(32px, 5vw, 48px);
  }
  p {
    opacity: 0.88;
    font-size: 17px;
  }
`;
export const HeroIn = styled.div`
  position: relative;
  max-width: 440px;
`;
export const Panel = styled.section`
  display: grid;
  place-items: center;
  padding: 32px 20px;
`;

// ---------- resultado ----------
export const Reveal = styled.div<{ $open?: boolean }>`
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 10px 0 20px;
  ${(p) =>
    p.$open &&
    css`
      ${Lid} {
        transform: translateY(-18px) rotate(-16deg);
      }
      ${Svg} {
        animation: none;
      }
    `}
`;
export const GiftBtn = styled.button`
  background: none;
  border: 0;
  padding: 8px;
  border-radius: 24px;
  cursor: pointer;
  transition: transform 0.15s;
  &:hover:not(:disabled) {
    transform: scale(1.06);
  }
`;
export const RevCard = styled(Card)`
  text-align: center;
  width: min(100%, 420px);
  padding: 24px clamp(18px, 6vw, 44px);
  ${popAnim}
`;
