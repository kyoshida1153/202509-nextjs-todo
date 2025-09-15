"use server";

import { redirect } from "next/navigation";
import { dbUpdate } from "./db";

export async function actionSubmit(formData: FormData) {
  const id = formData.get("id") as string;
  const title = formData.get("title") as string;
  const memo = formData.get("memo") as string;
  const status_id = parseInt(formData.get("status_id") as string);

  const { error } = await dbUpdate({ id, title, memo, status_id });

  if (error) {
    console.error("Error:", error);
  } else {
    redirect("/");
  }
}
