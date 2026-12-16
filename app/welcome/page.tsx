"use client"


import { useState } from "react"


type User = {
    name: string,
    email: string
}


export default function Welcome(){
    const [user , setUser] = useState<User | null>(null)
    const [email , setEmail] = useState("")
    const [loading , setLoading] = useState(false)
    const [error , setError] = useState("")


    async function register(){
        setLoading(true)
        setError("")

        try {
            const res = await fetch("http://localhost:8080/api/register", {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email
                })
            })

            const data = await res.json();

            if(!res.ok) {
                throw new Error("failed to register", data.error)
            }

            setUser(data)
        }catch(err){
            setError(err instanceof Error ? err.message : "Something went wrong")
        }finally{
            setLoading(false);
        }
    }


    return <>
        <main className="min-h-screen bg-black text-white flex items-center justify-center p-5">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/5 p-6">

        <h1 className="text-2xl font-bold mb-2">
          Mini Bot App
        </h1>

        <p className="text-gray-400 mb-6">
          Create your profile
        </p>

        {!user ? (
          <div className="space-y-4">

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl bg-white/10 p-4 outline-none"
            />

            <button
              onClick={register}
              disabled={loading || !email}
              className="w-full rounded-xl bg-white text-black p-4 font-bold disabled:opacity-50"
            >
              {loading ? "Loading..." : "Continue"}
            </button>

            {error && (
              <p className="text-red-400 text-sm">{error}</p>
            )}

          </div>
        ) : (
          <div className="space-y-4">

            <div className="rounded-xl bg-white/10 p-5">
              <div className="text-gray-400 text-sm">
                Username
              </div>

              <div className="text-xl font-bold">
                {user.name}
              </div>
            </div>

            <div className="rounded-xl bg-white/10 p-5">
              <div className="text-gray-400 text-sm">
                Email
              </div>

              <div className="font-medium break-all">
                {user.email}
              </div>
            </div>

          </div>
        )}

      </div>
    </main>
    </>
}


