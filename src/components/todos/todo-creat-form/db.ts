import { supabase } from "@/utils/supabaseClient";
import { Todo } from "@/types";

export async function dbCreate(
  todo: Pick<Todo, "title" | "memo" | "status_id">
) {
  return await supabase.from("todos").insert({
    title: todo.title,
    memo: todo.memo,
    status_id: todo.status_id,
  });
}
