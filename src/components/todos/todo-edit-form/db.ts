import { supabase } from "@/utils/supabaseClient";
import { Todo } from "@/types";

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
        todo_status (label)
      `
    )
    .match({ id })
    .single();
}

export async function dbUpdate(
  todo: Pick<Todo, "id" | "title" | "memo" | "status_id">
) {
  return await supabase
    .from("todos")
    .update({
      title: todo.title,
      memo: todo.memo,
      status_id: todo.status_id,
    })
    .match({ id: todo.id });
}
