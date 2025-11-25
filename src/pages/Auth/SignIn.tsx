import { useLocation } from "react-router";
import PageMeta from "../../components/common/PageMeta";
import ThemeTogglerTwo from "../../components/common/ThemeTogglerTwo";
import SignInForm from "./components/SignInForm";

export default function SignIn() {

  const location = useLocation();

  return (
    <>
      <PageMeta
        key={location.pathname}
        title="تسجيل الدخول | نظام التقييم"
        description="تسجيل الدخول | نظام التقييم"
      />
      <div className="relative p-6 bg-white z-1 dark:bg-bgDarkColor sm:p-0">
        <div className="relative flex flex-col justify-center w-full h-screen lg:flex-row dark:bg-bgDarkColor sm:p-0">
          <SignInForm />
          <div className="items-center hidden w-full h-full lg:w-1/2 bg-brand-950 dark:bg-white/5 lg:grid">
            <div className="relative flex items-center justify-center z-1">
              <div className="absolute right-0 top-0 -z-1 w-full max-w-[250px] xl:max-w-[450px]">
                <img src="/images/shape/grid-01.svg" alt="grid" />
              </div>
              <div className="absolute bottom-0 left-0 -z-1 w-full max-w-[250px] rotate-180 xl:max-w-[450px]">
                <img src="/images/shape/grid-01.svg" alt="grid" />
              </div>
              <div className="flex flex-col items-center max-w-xs">
                <p className="text-center text-gray-400 dark:text-white/60">
                  نظام التقييم
                </p>
              </div>
            </div>
          </div>
          <div className="fixed z-50 hidden bottom-6 end-6 sm:block">
            <ThemeTogglerTwo />
          </div>
        </div>
      </div>
    </>
  );
}
