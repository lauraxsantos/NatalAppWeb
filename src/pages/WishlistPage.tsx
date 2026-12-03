import { FormEvent, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useParams } from "react-router-dom";
import { useAuth } from "../auth";
import { Back, Gift, Loading, Message, Msg } from "../components";
import {
  Err,
  Button,
  Card,
  Cols,
  Empty,
  Input,
  ItemRow,
  Muted,
  PList,
  Textarea,
  itemMotion,
} from "../styles";
import { useAsync } from "../hooks";
import { safeUrl } from "../lib/utils";
import { deleteItem, fetchGroupDetails, fetchItems, saveItem } from "../services";
import type { WishlistItem } from "../types";

export default function WishlistPage() {
  const { id = "" } = useParams();
  const { session } = useAuth();
  const uid = session!.user.id;
  const { data, error, loading, reload } = useAsync(
    async () => ({ group: await fetchGroupDetails(id), items: await fetchItems(id, uid) }),
    [id, uid],
  );
  const [editing, setEditing] = useState<WishlistItem | null>(null);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [link, setLink] = useState("");
  const [msg, setMsg] = useState<Message>(null);
  const [busy, setBusy] = useState(false);

  if (loading && !data) return <Loading text="Carregando sua lista…" />;
  if (error || !data)
    return (
      <>
        <Back to={`/${id}`} />
        <Err>{error}</Err>
      </>
    );

  const drawn = data.group.status === "drawn";

  function reset() {
    setEditing(null);
    setName("");
    setDesc("");
    setLink("");
  }
  function startEdit(i: WishlistItem) {
    setEditing(i);
    setName(i.gift_name);
    setDesc(i.description ?? "");
    setLink(i.link ?? "");
    setMsg(null);
    window.scrollTo(0, 0);
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const n = name.trim(),
      l = link.trim();
    if (!n) return setMsg({ text: "Informe o nome do presente.", bad: true });
    if (n.length > 100)
      return setMsg({ text: "O nome deve ter no máximo 100 caracteres.", bad: true });
    if (l && !safeUrl(l))
      return setMsg({
        text: "Informe um link válido começando com http:// ou https://.",
        bad: true,
      });
    setBusy(true);
    try {
      await saveItem({
        id: editing?.id,
        groupId: id,
        userId: uid,
        giftName: n,
        description: desc.trim() || null,
        link: l || null,
      });
      reset();
      setMsg(null);
      reload();
    } catch (err) {
      setMsg({ text: (err as Error).message, bad: true });
    } finally {
      setBusy(false);
    }
  }

  async function remove(i: WishlistItem) {
    if (!confirm("Excluir presente?\n\nEsse presente será removido permanentemente da sua lista."))
      return;
    try {
      await deleteItem(i.id, id);
      if (editing?.id === i.id) reset();
      reload();
    } catch (err) {
      setMsg({ text: (err as Error).message, bad: true });
    }
  }

  return (
    <>
      <Back to={`/${id}`} />
      <h1>Minha lista de desejos</h1>
      <Muted style={{ marginBottom: 18 }}>{data.group.name}</Muted>
      <Cols $rev>
        {!drawn ? (
          <Card as="form" $sticky onSubmit={submit}>
            <h3 style={{ marginBottom: 12 }}>{editing ? " Editar presente" : "Novo presente"}</h3>
            <Input
              placeholder="Nome do presente"
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Textarea
              rows={3}
              placeholder="Descrição (opcional)"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
            <Input
              placeholder="Link https:// (opcional)"
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
            <Msg m={msg} />
            <Button disabled={busy}>Salvar</Button>
            {editing && (
              <Button
                type="button"
                $v="ghost"
                onClick={() => {
                  reset();
                  setMsg(null);
                }}
              >
                Cancelar
              </Button>
            )}
          </Card>
        ) : (
          <Card>
            <Muted> O sorteio já foi realizado: a lista está bloqueada.</Muted>
          </Card>
        )}
        <div>
          {!data.items.length ? (
            <Empty>
              <Gift size={80} />
              <Muted $center>
                Sua lista está vazia.
                <br />
                Adicione os presentes que gostaria de ganhar neste Natal.
              </Muted>
            </Empty>
          ) : (
            <PList>
              <AnimatePresence initial={false}>
                {data.items.map((gifts) => {
                  const url = safeUrl(gifts.link);
                  return (
                    <ItemRow {...itemMotion} $top key={gifts.id}>
                      <Gift size={38} color="#A8BDA8" />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h3>{gifts.gift_name}</h3>
                        {gifts.description && <Muted>{gifts.description}</Muted>}
                        {url && (
                          <p>
                            <a href={url} target="_blank" rel="noopener noreferrer">
                              🔗 Ver presente
                            </a>
                          </p>
                        )}
                        {!drawn && (
                          <p style={{ marginTop: 10 }}>
                            <Button $v="link" onClick={() => startEdit(gifts)}>
                              Editar
                            </Button>{" "}
                            &nbsp;
                            <Button $v="danger" onClick={() => void remove(gifts)}>
                              Excluir
                            </Button>
                          </p>
                        )}
                      </div>
                    </ItemRow>
                  );
                })}
              </AnimatePresence>
            </PList>
          )}
        </div>
      </Cols>
    </>
  );
}
