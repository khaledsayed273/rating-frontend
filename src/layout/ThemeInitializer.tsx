// ThemeInitializer.tsx
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { initTheme } from "../store/features/Theme";

export default function ThemeInitializer() {
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(initTheme());
    }, [dispatch]);
    return null;
}
