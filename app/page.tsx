import { redirect } from "next/navigation";
import {toast} from "react-toastify";

export default function Home() {
    redirect("/register");
    toast.success("Haylinka i love you");

    // return (
    //     <main className={'min-h-screen'}>
    //         <Header />
    //         <Banner />
    //     </main>
    // );
}