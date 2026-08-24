export type NoticeCategory = "academic" | "events" | "urgent" | "general";

export type Notice = {
  id: string;
  user_id: string;
  title: string;
  content: string;
  category: NoticeCategory;
  is_pinned: boolean;
  created_at: string;
  profiles: { full_name: string | null } | null;
};
