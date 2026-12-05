'use server'

import {revalidatePath} from "next/cache";



export  async function createPost(formData: FormData){
    const title = formData.get("title");
    const content = formData.get("content");

    if(
        typeof title !== "string" || 
        typeof content !== "string" || 
        !title.trim() || !content.trim()
    ){
        throw new Error("title and content are required");
    }


    const url = `https://posts-backend-p041.onrender.com/api/post-create`
    console.log("API url " + url);


    const response = await fetch(url, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            title, 
            content
        }),

        cache: "no-store"
    })
    console.log('API STATUS:', response.status);

    if (!response.ok) {
        throw new Error("Failed to create post");
    }

    revalidatePath("/posts")

}



