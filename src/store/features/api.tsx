import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseQuery = fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BASEURL,
    prepareHeaders: (headers) => {
        const account_email = localStorage.getItem("account_email");
        if (account_email) headers.set("account_email", account_email);
        return headers;
    },
});

