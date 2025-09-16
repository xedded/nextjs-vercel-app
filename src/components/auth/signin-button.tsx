"use client"

import { signIn, signOut, useSession } from "next-auth/react"

export default function SignInButton() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return <p>Loading...</p>
  }

  if (session) {
    return (
      <div className="flex items-center gap-4">
        <p className="text-sm">
          Inloggad som <strong>{session.user?.email}</strong>
        </p>
        <button
          onClick={() => signOut()}
          className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
        >
          Logga ut
        </button>
      </div>
    )
  }

  return (
    <div className="space-x-4">
      <button
        onClick={() => signIn("google")}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Logga in med Google
      </button>
      <button
        onClick={() => signIn("github")}
        className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded"
      >
        Logga in med GitHub
      </button>
    </div>
  )
}