import { supabase } from "@/utils/supabaseClient";

export async function dbRead() {
  return await supabase
    .from("todos")
    .select(
      `
      id,
      created_at,
      title,
      memo,
      status_id,
      todo_status (label)
    `
    )
    .order("created_at", { ascending: false });
}
