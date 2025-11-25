import { createSlice } from '@reduxjs/toolkit'

export interface ThemeState {
    theme: string
}

const initialState: ThemeState = {
    theme: "light",
};

export const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.theme = state.theme === "light" ? "dark" : "light"
            localStorage.setItem("theme", state.theme);
            if (state.theme === "dark") {
                document.documentElement.classList.add("dark");
            } else {
                document.documentElement.classList.remove("dark");
            }
        },
        initTheme: (state) => {
            const savedTheme = localStorage.getItem("theme") || "light";
            state.theme = savedTheme;
            if (savedTheme === "dark") {
                document.documentElement.classList.add("dark");
            } else {
                document.documentElement.classList.remove("dark");
            }
        },
    },
})

export const { toggleTheme, initTheme } = themeSlice.actions

export default themeSlice.reducer