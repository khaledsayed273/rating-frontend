import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/Store";
import { toggleMobileSidebar } from "../store/features/sidebarSlice";

const Backdrop: React.FC = () => {
  const { isMobileOpen } = useSelector((state: RootState) => state.sidebar);
  const dispatch = useDispatch();

  if (!isMobileOpen) return null;

  return (
    <div
      className="fixed inset-0 z-40 bg-bgDarkColor/50 lg:hidden"
      onClick={() => dispatch(toggleMobileSidebar())}
    />
  );
};

export default Backdrop;
