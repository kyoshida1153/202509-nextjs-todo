import { supabase } from "@/utils/supabaseClient";

export async function dbRead(id: string) {
  return await supabase
    .from("todos")
    .select(
      `
        id,
        created_at,
        title,
        memo,
        status_id,
        todo_status!inner (label)
      `
    )
    .eq("id", id)
    .single();
}

export async function dbDelete(id: string) {
  return await supabase.from("todos").delete().match({ id }).select();
}
