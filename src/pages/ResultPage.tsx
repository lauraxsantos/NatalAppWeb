import { useState } from "react";
import { useParams } from "react-router-dom";
import { Back, Gift, Loading } from "../components";
import { celebrate } from "../lib/confetti";
import { useAsync } from "../hooks";
import { safeUrl } from "../lib/utils";
import { fetchDrawResult } from "../services";
import { Big, Card, Err, GGrid, GiftBtn, Muted, RevCard, Reveal, Sec } from "../styles";

export default function ResultPage() {
  const { id = "" } = useParams();
  const { data, error, loading } = useAsync(() => fetchDrawResult(id), [id]);
  const [opened, setOpened] = useState(false);

  if (loading) return <Loading text="Carregando resultado…" />;
  if (error || !data)
    return (
      <>
        <Back to={`/${id}`} />
        <Err>{error}</Err>
      </>
    );

  return (
    <>
      <Back to={`/${id}`} />
      <Reveal $open={opened}>
        <GiftBtn
          onClick={() => {
            setOpened(true);
            celebrate();
          }}
          disabled={opened}
          aria-label="Abrir presente"
        >
          <Gift size={opened ? 130 : 180} shake={!opened} />
        </GiftBtn>
        {!opened ? (
          <Muted $center>Toque no presente para descobrir quem você tirou 🤫</Muted>
        ) : (
          <RevCard>
            <Muted $center>Você tirou...</Muted>
            <Big>{data.receiverName}</Big>
          </RevCard>
        )}
      </Reveal>

      {opened && (
        <>
          <Sec $center>Lista de desejos</Sec>
          {!data.items.length ? (
            <Muted $center>Essa pessoa ainda não adicionou presentes à lista.</Muted>
          ) : (
            <GGrid>
              {data.items.map((gifts) => {
                const url = safeUrl(gifts.link);
                return (
                  <Card key={gifts.id}>
                    <h3>{gifts.giftName}</h3>
                    {gifts.description && <Muted>{gifts.description}</Muted>}
                    {url && (
                      <p>
                        <a href={url} target="_blank" rel="noopener noreferrer">
                          Ver presente
                        </a>
                      </p>
                    )}
                  </Card>
                );
              })}
            </GGrid>
          )}
        </>
      )}
    </>
  );
}
