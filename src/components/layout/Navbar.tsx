import Link from "next/link";
import { auth } from "@/auth";
import LogoutButton from "../auth/LogoutButton";

export default async function Navbar() {
  const session = await auth();

  return (
    <nav className="flex items-center justify-between bg-gray-900 px-8 py-4 text-white shadow">
      <Link href="/" className="text-2xl font-bold text-blue-500">
        DevFlow AI
      </Link>

      <div className="flex items-center gap-6">
        {session ? (
          <>
            <Link
              href="/dashboard"
              className="hover:text-blue-400 transition"
            >
              Dashboard
            </Link>

            <LogoutButton />
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="hover:text-blue-400 transition"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="rounded bg-blue-600 px-4 py-2 hover:bg-blue-700 transition"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}