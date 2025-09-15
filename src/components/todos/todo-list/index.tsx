"use client";

import { useEffect, useState } from "react";
import { useTodosStore } from "../stores";
import { dbRead } from "./db";
import Link from "next/link";
import { Loading } from "@/components/common/loading";
import formatDate from "@/utils/formatDate";

export default function TodoList() {
  const { todos, setTodos } = useTodosStore();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const getTodos = async () => {
      setLoading(true);
      const { data, error } = await dbRead();
      setLoading(false);

      if (error) {
        console.log(`Error:`, error);
        return;
      }

      if (!error && data) {
        // @ts-ignore
        setTodos(data);
      }
      // console.log(data);
    };

    getTodos();
  }, []);

  return (
    <>
      {loading ? (
        <Loading />
      ) : todos && todos.length > 0 ? (
        <ul className="w-full flex flex-col gap-y-2">
          {todos?.map((todo) => (
            <Link
              href={`/todos/${todo.id}`}
              key={todo.id}
              className="flex flex-wrap items-center flex-row gap-y-1 px-4 py-2 border-solid border border-[#ccc] rounded-md bg-[#fff] no-underline hover:bg-blue-50 hover:border-blue-300 transition-colors"
            >
              <div className="w-full text-lg">{todo.title}</div>
              <div
                data-status={todo.status_id}
                className="w-[6em] text-xs text-center text-gray-700 rounded-full px-[6px] py-[2px] data-[status=1]:bg-[#D4E4ED] data-[status=2]:bg-[#FFF8B8] data-[status=3]:bg-[#FAAFA8]"
              >
                {todo.todo_status.label}
              </div>
              <div className="ml-auto text-sm text-gray-500">
                {formatDate(todo.created_at)}
              </div>
            </Link>
          ))}
        </ul>
      ) : (
        <p>タスクがありません。</p>
      )}
    </>
  );
}
