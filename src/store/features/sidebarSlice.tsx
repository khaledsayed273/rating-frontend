import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface SidebarState {
    isExpanded: boolean;
    isMobileOpen: boolean;
    isMobile: boolean;
    activeItem: string | null;
    openSubmenu: string | null;
}

const initialState: SidebarState = {
    isExpanded: true,
    isMobileOpen: false,
    isMobile: false,
    activeItem: null,
    openSubmenu: null,
};

export const sidebarSlice = createSlice({
    name: "sidebar",
    initialState,
    reducers: {
        toggleSidebar: (state) => {
            state.isExpanded = !state.isExpanded;
        },
        toggleMobileSidebar: (state) => {
            state.isMobileOpen = !state.isMobileOpen;
        },
        setIsMobile: (state, action: PayloadAction<boolean>) => {
            state.isMobile = action.payload;
            if (!action.payload) state.isMobileOpen = false;
        },
        setActiveItem: (state, action: PayloadAction<string | null>) => {
            state.activeItem = action.payload;
        },
    },
});

export const {
    toggleSidebar,
    toggleMobileSidebar,
    setIsMobile,
    setActiveItem,
} = sidebarSlice.actions;

export default sidebarSlice.reducer;