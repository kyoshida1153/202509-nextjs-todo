import { supabase } from "@/utils/supabaseClient";

type OrderParams = {
  created_at_asc?: boolean;
  status_id?: number;
};

export async function dbRead(params: OrderParams) {
  const { status_id, created_at_asc } = params;

  let query = supabase.from("todos").select(
    `
      id,
      created_at,
      title,
      memo,
      status_id,
      todo_status (label)
    `
  );

  if (status_id) {
    query = query.match({ status_id });
  }

  query = query.order("created_at", { ascending: created_at_asc });

  return await query;
}
