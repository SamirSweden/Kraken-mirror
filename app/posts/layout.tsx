import { Metadata } from "next";
import Header from "../components/shared/header/Header";


export const metadata: Metadata = {
    title: 'SX.com - write your own posts every day',
    description: 'sx.com - its website where you can write your posts, enjoy'
}


export default function PostsLayout({children}: {children: React.ReactNode}){
    return<>
        <Header/>

        <main>
            {children}
        </main>
    </>
}



