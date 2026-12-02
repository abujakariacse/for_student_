

'use server';

import { headers } from "next/headers";
import { getAuth } from "../auth";
import { notFound, redirect } from "next/navigation";

export const getSession = async () => {
    const auth = await getAuth();
    const session = await auth.api.getSession({
        headers: await headers()
    })
    return session;
}


export const requireRole = async (role: string) => {
    const session = await getSession();
    if (!session || session?.user.userRole !== role) {
        redirect("/unauthorized");
    }
    return session;
}


export const getJwtToken = async () => {
    const auth = await getAuth();
    let jwtToken: { token?: string } | null = null;
    try {
        jwtToken = await auth.api.getToken({
            headers: await headers()
        });
    } catch {
        redirect("/unauthorized");
    }

    if (!jwtToken?.token) {
        redirect("/unauthorized");
    }

    return jwtToken.token;
}


const parseJsonSafe = async (res: Response) => {
    const text = await res.text();
    if (!text) {
        return null;
    }
    return JSON.parse(text);
}


export const authMutate = async (api: string, method: string, data?: unknown) => {
    const token = await getJwtToken();
    const res = await fetch(api, {
        method: method,
        headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`
        },
        body: data ? JSON.stringify(data) : null,
    });

    if (res.status === 401 || res.status === 403) {
        redirect("/unauthorized");
    }
    if (!res.ok) {
        throw new Error(`API mutation failed with status ${res.status} for ${api}`);
    }
    return parseJsonSafe(res);
}


export const authFetch = async (api: string, isPrivate = true) => {
    let token: string | undefined;

    if (isPrivate) {
        token = await getJwtToken();
    }

    const res = await fetch(api, {
        headers: token
            ? { authorization: `Bearer ${token}` }
            : undefined
    });

    if (res.status === 401 || res.status === 403) {
        redirect("/unauthorized");
    }
    console.log("res authFetch", res)
    if (res.status === 404) {
        notFound();
    }
    if (!res.ok) {
        throw new Error(`API request failed with status ${res.status} for ${api}`);
    }
    return parseJsonSafe(res);
}
