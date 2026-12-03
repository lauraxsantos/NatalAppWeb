export interface Profile {
  id: string;
  name: string | null;
  created_at: string;
}

export interface GroupSummary {
  id: string;
  name: string;
  status: string;
  member_count: number;
  role: string;
  created_at: string;
}

export interface Participant {
  userId: string;
  name: string | null;
  role: string;
}

export interface GroupDetails {
  id: string;
  name: string;
  inviteCode: string;
  status: string;
  createdBy: string;
  participants: Participant[];
}

export interface WishlistItem {
  id: string;
  group_id: string;
  user_id: string;
  gift_name: string;
  description: string | null;
  link: string | null;
  created_at: string;
  updated_at: string;
}

export interface DrawResultItem {
  id: string;
  giftName: string;
  description: string | null;
  link: string | null;
}

export interface DrawResult {
  receiverName: string;
  items: DrawResultItem[];
}
