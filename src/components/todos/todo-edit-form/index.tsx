"use client";

import { redirect } from "next/navigation";
import { useEffect, useState } from "react";
import { dbRead } from "./db";
import { actionSubmit } from "./actions";
import { Loading } from "@/components/common/loading";
import { Todo } from "@/types";

type Props = {
  id: string;
};

export default function TodoEditForm({ id }: Props) {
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

  return (
    <>
      {loading ? (
        <Loading />
      ) : todo ? (
        <form className="w-full" action={actionSubmit}>
          <input type="hidden" name="id" value={todo.id} />
          <div className="flex flex-wrap mb-6">
            <div className="w-full">
              <label
                htmlFor="title"
                className="block uppercase tracking-wide text-gray-700 text-base font-bold mb-2"
              >
                タスク名
              </label>
              <input
                type="text"
                name="title"
                id="title"
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                defaultValue={todo.title}
              />
            </div>
          </div>
          <div className="flex flex-wrap mb-6">
            <div className="w-full">
              <label
                htmlFor="memo"
                className="block uppercase tracking-wide text-gray-700 text-base font-bold mb-2"
              >
                メモ
              </label>
              <textarea
                name="memo"
                id="memo"
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                defaultValue={todo?.memo ?? ""}
              ></textarea>
            </div>
          </div>
          <div className="flex flex-wrap mb-6">
            <div className="w-full">
              <label
                htmlFor=""
                className="block uppercase tracking-wide text-gray-700 text-base font-bold mb-2"
              >
                ステータス
              </label>
              <div className="relative">
                <select
                  name="status_id"
                  defaultValue={todo.status_id}
                  className="block appearance-none w-full bg-gray-200 border border-gray-200 text-gray-700 py-3 px-4 pr-8 rounded leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                >
                  <option className="dark:bg-dark-2" value="1">
                    優先度小
                  </option>
                  <option className="dark:bg-dark-2" value="2">
                    優先度中
                  </option>
                  <option className="dark:bg-dark-2" value="3">
                    優先度大
                  </option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap mb-6 gap-x-2 justify-center">
            <input
              type="submit"
              value="保存"
              className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded focus:outline-none focus:shadow-outline cursor-pointer transition-colors"
            />
          </div>
        </form>
      ) : (
        <p>タスクがありません。</p>
      )}
    </>
  );
}
