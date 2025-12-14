"use client"

import { signIn, signOut, useSession } from "next-auth/react"

export default function Home() {
  const { data: session } = useSession()

  if (!session) {
    return (
      <main className="flex items-center justify-center h-screen">
        <button
          className="bg-green-500 px-4 py-2 rounded text-white"
          onClick={() => signIn("spotify")}
        >
          Login with Spotify
        </button>
      </main>
    )
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl mb-4">
        Welcome, {session.user?.name}
      </h1>

      {session.user?.image && (
        <img
          src={session.user.image}
          alt="Profile"
          className="w-24 h-24 rounded-full"
        />
      )}

      <button
        className="mt-4 bg-red-500 px-4 py-2 rounded text-white"
        onClick={() => signOut()}
      >
        Logout
      </button>
    </main>
  )
}
