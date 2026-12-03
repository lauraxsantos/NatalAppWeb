import { supabase } from "./lib/supabase";
import type { DrawResult, GroupDetails, GroupSummary, Profile, WishlistItem } from "./types";

type Res<T> = { data: T | null; error: { message: string } | null };

function unwrap<T>(r: Res<T>): T {
  if (r.error) throw new Error(r.error.message);
  return r.data as T;
}

function check(r: { error: { message: string } | null }) {
  if (r.error) throw new Error(r.error.message);
}

// ---------- Perfil ----------
export async function fetchProfile(userId: string) {
  return unwrap<Profile>(await supabase.from("profiles").select().eq("id", userId).single());
}

export async function updateName(userId: string, name: string) {
  check(await supabase.from("profiles").update({ name }).eq("id", userId));
}

// ---------- Grupos ----------
export async function fetchGroups() {
  return unwrap<GroupSummary[]>(await supabase.rpc("get_my_groups"));
}

export async function createGroup(name: string) {
  const rows = unwrap<{ group_id: string; invite_code: string }[]>(
    await supabase.rpc("create_group", { _name: name }),
  );
  if (!rows?.[0]) throw new Error("Não foi possível criar o grupo.");
  return { groupId: rows[0].group_id, inviteCode: rows[0].invite_code };
}

export async function joinGroup(inviteCode: string) {
  return unwrap<string>(await supabase.rpc("join_group", { _invite_code: inviteCode }));
}

export async function fetchGroupDetails(groupId: string): Promise<GroupDetails> {
  const g = unwrap<{
    id: string;
    name: string;
    invite_code: string;
    status: string;
    created_by: string;
  }>(
    await supabase
      .from("groups")
      .select("id, name, invite_code, status, created_by")
      .eq("id", groupId)
      .single(),
  );
  const members = unwrap<{ user_id: string; role: string }[]>(
    await supabase.from("group_members").select("user_id, role").eq("group_id", groupId),
  );
  const ids = members.map((m) => m.user_id);
  const profiles = ids.length
    ? unwrap<{ id: string; name: string | null }[]>(
        await supabase.from("profiles").select("id, name").in("id", ids),
      )
    : [];
  const names = new Map(profiles.map((p) => [p.id, p.name]));
  return {
    id: g.id,
    name: g.name,
    inviteCode: g.invite_code,
    status: g.status,
    createdBy: g.created_by,
    participants: members.map((m) => ({
      userId: m.user_id,
      name: names.get(m.user_id) ?? null,
      role: m.role,
    })),
  };
}

export async function performDraw(groupId: string) {
  check(await supabase.rpc("perform_draw", { _group_id: groupId }));
}

export async function fetchDrawResult(groupId: string): Promise<DrawResult> {
  type Rec = {
    receiver_name: string;
    item_id: string | null;
    gift_name: string | null;
    gift_description: string | null;
    gift_link: string | null;
  };
  const rows = unwrap<Rec[]>(await supabase.rpc("get_my_draw_result", { _group_id: groupId }));
  if (!rows?.length) throw new Error("Não foi possível recuperar os dados do grupo.");
  return {
    receiverName: rows[0].receiver_name,
    items: rows
      .filter((r) => r.item_id && r.gift_name)
      .map((r) => ({
        id: r.item_id as string,
        giftName: r.gift_name as string,
        description: r.gift_description,
        link: r.gift_link,
      })),
  };
}

// ---------- Lista de desejos ----------
export async function fetchItems(groupId: string, userId: string) {
  return unwrap<WishlistItem[]>(
    await supabase
      .from("wishlist_items")
      .select()
      .eq("group_id", groupId)
      .eq("user_id", userId)
      .order("created_at", { ascending: true }),
  );
}

export async function saveItem(p: {
  id?: string;
  groupId: string;
  userId: string;
  giftName: string;
  description: string | null;
  link: string | null;
}) {
  const row = { gift_name: p.giftName, description: p.description, link: p.link };
  if (p.id) {
    check(
      await supabase
        .from("wishlist_items")
        .update({ ...row, updated_at: new Date().toISOString() })
        .eq("id", p.id)
        .eq("group_id", p.groupId),
    );
  } else {
    check(
      await supabase
        .from("wishlist_items")
        .insert({ ...row, group_id: p.groupId, user_id: p.userId }),
    );
  }
}

export async function deleteItem(itemId: string, groupId: string) {
  check(await supabase.from("wishlist_items").delete().eq("id", itemId).eq("group_id", groupId));
}
