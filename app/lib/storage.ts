
export type User = {
    name: string,
    email: string,
    photo: string,
}


const USER_KEY = "registered_user";


export  function saveUser(user: User){
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}



export function getUser(): User | null{
    const data = localStorage.getItem(USER_KEY);

    if(!data)
        return null;

    return  JSON.parse(data);
}

