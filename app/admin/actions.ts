"use server";

import { revalidatePath } from "next/cache";
import { checkPassword, createSession, destroySession, isAdmin } from "@/lib/auth";
import { deleteEnquiry, setEnquiryStatus, STATUSES, type EnquiryStatus } from "@/lib/enquiries";

export async function loginAction(_prev: { error?: string } | undefined, formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return { error: "Wrong password." };
  }
  await createSession();
  revalidatePath("/admin");
  return {};
}

export async function logoutAction() {
  await destroySession();
  revalidatePath("/admin");
}

async function requireAdmin() {
  if (!(await isAdmin())) throw new Error("Not authorised");
}

export async function updateStatusAction(id: string, status: string) {
  await requireAdmin();
  if (!STATUSES.includes(status as EnquiryStatus)) return;
  await setEnquiryStatus(id, status as EnquiryStatus);
  revalidatePath("/admin");
}

export async function deleteEnquiryAction(id: string) {
  await requireAdmin();
  await deleteEnquiry(id);
  revalidatePath("/admin");
}
