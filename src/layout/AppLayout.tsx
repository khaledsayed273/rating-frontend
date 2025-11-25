import AppHeader from "./AppHeader";
import Backdrop from "./Backdrop";
import AppSidebar from "./AppSidebar";
import { useSelector } from "react-redux";
import { RootState } from "../store/Store";
import { ReactNode } from "react";

const AppLayout = ({ children }: { children: ReactNode }) => {
  const { isExpanded, isMobileOpen } = useSelector((state: RootState) => state.sidebar);

  return (
    <main className="min-h-screen ">
      <AppSidebar />
      <Backdrop />

      <div
        className={`flex-1 transition-all duration-300 ease-in-out ${isExpanded ? "lg:ms-[290px]" : "lg:ms-[90px]"
          } ${isMobileOpen ? "ms-0" : ""}`}
      >
        <AppHeader />
        <div className="py-4 mx-auto  md:py-6 px-3">
          {children}
        </div>
      </div>
    </main>
  );
};

export default AppLayout;


