"use server";

import { redirect } from "next/navigation";
import { dbCreate } from "./db";

export async function actionSubmit(formData: FormData) {
  const title = formData.get("title") as string;
  const memo = formData.get("memo") as string;
  const status_id = parseInt(formData.get("status_id") as string);

  const { error } = await dbCreate({ title, memo, status_id });

  if (error) {
    console.error("Error:", error);
  } else {
    redirect("/");
  }
}
