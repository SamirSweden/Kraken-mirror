import { User , ApiError } from "../types/user";


const API_URL = "http://localhost:8080/api"



export async function fetchUsers(): Promise<User[]>{
    const response = await fetch(`${API_URL}/users`)

    if (!response.ok){
        throw new Error("failed to fetch backend api")
    }

    return response.json()
}


export async function fetchUserById(id: number): Promise<User[]>{
    const request = await fetch(`${API_URL}/users/${id}`)

    if(!request.ok){
        const error: ApiError = await request.json()
        throw new Error(error.message)
    }
    
    return request.json()

}


