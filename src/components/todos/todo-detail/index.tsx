"use client";

import { useEffect, useState } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { dbDelete, dbRead } from "./db";
import { Loading } from "@/components/common/loading";
import { Todo } from "@/types";

type Props = {
  id: string;
};

export default function TodoDetail({ id }: Props) {
  const [todo, setTodo] = useState<Todo>();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const getTodo = async () => {
      const { data, error } = await dbRead(id);
      setLoading(false);

      if (error) {
        console.log(`Error:`, error);
        return;
      }

      if (!error && data) {
        // @ts-ignore
        setTodo(data);
      }
    };

    getTodo();
  }, []);

  const handleDelete = async () => {
    const { error } = await dbDelete(id);

    if (error) {
      console.log(`Error:`, error);
      return;
    } else {
      redirect("/");
    }
  };

  return (
    <>
      {loading ? (
        <Loading />
      ) : todo ? (
        <div className="w-full">
          <div className="flex flex-wrap mb-6">
            <div className="w-full" id={todo.id}>
              <div className="block uppercase tracking-wide text-gray-700 text-base font-bold mb-2">
                タスク名
              </div>
              <div className="appearance-none block bg-white text-gray-700 py-3 px-4 leading-tight">
                {todo.title}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap mb-6">
            <div className="w-full">
              <div className="block uppercase tracking-wide text-gray-700 text-base font-bold mb-2">
                メモ
              </div>
              <div className="appearance-none block bg-white text-gray-700 py-3 px-4 leading-tight">
                {todo.memo}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap mb-6">
            <div className="w-full">
              <div className="block uppercase tracking-wide text-gray-700 text-base font-bold mb-2">
                ステータス
              </div>
              <div className="appearance-none block bg-white text-gray-700 py-3 px-4 leading-tight">
                {todo.todo_status.label}
              </div>
            </div>
          </div>
          <div className="flex -mx-3 mb-6 gap-x-2 justify-center">
            <Link
              href={`/todos/${id}/edit`}
              className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors"
            >
              編集
            </Link>

            <button
              className="bg-gray-100 hover:bg-gray-500 text-gray-700 hover:text-white border border-gray-200 py-2 px-4 rounded focus:outline-none focus:shadow-outline cursor-pointer transition-colors"
              onClick={handleDelete}
            >
              削除
            </button>
          </div>
        </div>
      ) : (
        <p>タスクがありません。</p>
      )}
    </>
  );
}
