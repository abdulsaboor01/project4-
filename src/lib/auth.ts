import { auth } from "@/auth";

type SessionUser = {
  role?: string;
};

export async function getSession() {
  return await auth();
}

export async function requireAdmin() {
  const session = await getSession();
  const user = session?.user as SessionUser | undefined;
  if (!session || user?.role !== "admin") {
    throw new Error("Unauthorized");
  }
  return session;
}
