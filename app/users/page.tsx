
'use client'


import { useEffect , useState } from "react"
import { fetchUsers } from "../lib/UserApi"
import { User } from "../types/user"




export default function UserPage(){
    const [users , setUsers] = useState<User[]>([])
    const [loading , setLoading] = useState(true)
    const [error , setError] = useState(false)

    useEffect(() => {
        fetchUsers()
            .then(setUsers)
            .catch(e => setError(e.message))
            .finally(() => setLoading(false))
    },[])


    if(loading){
        return <div className="p-10 text-white">Loading users...</div>;
    }

    if (error){
        return <div className="p-10 text-red-500">{error}</div>;
    }

    return <>
        <main className="min-h-screen bg-[#09090b] text-white p-10">

            <h1 className="text-3xl font-bold mb-2">
                Users Dashboard
            </h1>

            <p className="text-gray-400 mb-8">
                Spring Boot REST API · {users.length} users
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                {users.map(user => (

                    <div
                        key={user.id}
                        className="bg-[#18181b] border border-[#27272a] rounded-xl p-6 hover:border-purple-500 transition"
                    >

                        <div className="flex justify-between mb-5">

                            <h2 className="text-xl font-semibold">
                                {user.name}
                            </h2>

                            <span className="text-purple-400">
                                #{user.id}
                            </span>

                        </div>

                        <div className="space-y-3 text-sm text-gray-400">
                            <p>Username: {user.name}</p>
                            <p>Email: {user.email}</p>
                        </div>

                    </div>

                ))}

            </div>

        </main>
    </>
}