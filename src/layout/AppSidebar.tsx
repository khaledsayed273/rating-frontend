import { useCallback, useEffect } from "react";
import { Link, matchPath, useLocation } from "react-router";
import {
  GridIcon,
  ListIcon,
  TableIcon,
} from "../icons";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/Store";
import { setIsMobile, toggleMobileSidebar } from "../store/features/sidebarSlice";
import CompetenciesIcon from "../icons/CompetenciesIcon";
import { rolePermissions } from "../router/Roles";

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  roleId?: number[];
  role?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

const navItems: NavItem[] = [
  { icon: <GridIcon />, name: "الرئيسية", path: "/" },
  { icon: <ListIcon />, name: "الصلاحيات", path: "/permissions", roleId: [1], role: "editor" },
  { icon: <CompetenciesIcon />, name: "الجدارات", path: "/competencies", roleId: [1], role: "editor" },
  { icon: <TableIcon />, name: "المستخدمين", path: "/users", role: "editor" },
];

const AppSidebar: React.FC = () => {
  const dispatch = useDispatch();
  const { isExpanded, isMobileOpen, isMobile } = useSelector(
    (state: RootState) => state.sidebar
  );
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      dispatch(setIsMobile(mobile));
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [dispatch]);

  const isActive = useCallback(
    (path: string) => location.pathname === path,
    [location.pathname]
  );

  const showText = isExpanded || isMobileOpen;
  const userRoleId = Number(localStorage.getItem("roleId"));
  const userRole = localStorage.getItem("role");

  const allowedPaths = [
    ...(rolePermissions[userRoleId] || []),
    ...(rolePermissions[userRole || ""] || []),
  ];

  const effectivePaths =
    allowedPaths.length > 0 ? allowedPaths : rolePermissions.default;

  return (
    <aside
      className={`
        fixed top-0 start-0 z-50 flex flex-col border-e border-gray-200 
        bg-white text-gray-900 dark:border-gray-900 dark:bg-[#0e1527]
        h-screen px-5 transition-all duration-300 ease-in-out
        ${!isMobileOpen && isMobile && "rtl:translate-x-full"}
        ${isExpanded || isMobileOpen ? "w-[290px] rtl:translate-x-0" : "w-[90px] "}
      `}
    >
      {/* Header / Logo */}
      <div className={`py-8 flex ${showText ? "justify-start" : "lg:justify-center"}`}>
        <Link to="/" className="dark:text-white">
          {showText ? "نظام التقييم" : (
            <img src="/images/logo/logo-icon.svg" alt="Logo" width={32} height={32} />
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="mb-6 flex flex-col gap-4 overflow-y-auto no-scrollbar">

        <ul className="flex mt-6 flex-col gap-4">
          {navItems.map((item: NavItem) => {
            if (!item.path) return null;

            if (!effectivePaths.some((p) => matchPath({ path: p, end: true }, item.path!))) {
              return null;
            }

            const active = isActive(item.path);

            return (
              <li key={item.name}>
                <Link
                  to={`${item.path}`}
                  onClick={() => {
                    if (window.innerWidth < 1024) {
                      dispatch(toggleMobileSidebar());
                    }
                  }}
                  className={`menu-item group ${active ? "menu-item-active" : "menu-item-inactive"}`}
                >
                  <span
                    className={`menu-item-icon-size ${active ? "menu-item-icon-active" : "menu-item-icon-inactive"
                      }`}
                  >
                    {item.icon}
                  </span>
                  {showText && <span className="menu-item-text">{item.name}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default AppSidebar;