"use client";

import { useEffect } from "react";
import { getUser } from "../lib/storage";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        const name = getUser()?.name;
        if (name) document.title = `Привет, ${name}!`;
    }, []);

    return children;
}