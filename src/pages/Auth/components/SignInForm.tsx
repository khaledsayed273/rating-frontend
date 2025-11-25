import { useState } from "react";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Form } from "@heroui/form";
import { addToast } from "@heroui/toast";
import { Select, SelectItem } from "@heroui/select";
import { EyeCloseIcon, EyeIcon } from "../../../icons";
import { useGetPermissionsQuery } from "../../../store/API";
import { router } from "../../../router/router";

interface FormData {
  email: string;
  password: string;
  roleId: string;
}

export default function SignInForm() {
  const { data: Permissions, isLoading, refetch } = useGetPermissionsQuery({})

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(e.target as HTMLFormElement)) as unknown as FormData;
    const params = {
      ...formData,
      roleId: Number(formData.roleId),
    };

    setLoading(true)
    if (!params.email || !params.password || !params.roleId) {
      addToast({
        title: "برجاء ادخال البيانات",
        description: "برجاء ادخال البيانات",
        color: "danger",
      });
      setLoading(false)
      return;
    }

    try {
      const req = await fetch(`${import.meta.env.VITE_BASEURL}/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(params),
      });

      if (!req.ok) {
        addToast({
          title: "Login Failed",
          description: "username or Password is not valid",
          color: "danger",
        });
      }
      const data = await req.json();

      if (data.user) {
        addToast({
          title: "تم تسجيل الدخول بنجاح",
          description: "تم تسجيل الدخول بنجاح",
          color: "success",
        });
        localStorage.setItem("account_email", data.user.email);
        localStorage.setItem("roleId", data.user.role.id);
        localStorage.setItem("role", data.user.role.editor ? "editor" : "user");
        if (data.user.role.id === 1 || data.user.role.id === 2) {
          router.navigate("/")
        }
        else if (data.user.role.id === 3) {
          router.navigate("/users")
        }
        else {
          router.navigate("/profile")
        }
      }
    } catch {
      addToast({
        title: "خطأ في تسجيل الدخول",
        description: "خطأ في تسجيل الدخول",
        color: "danger",
      });
      ;
    } finally {
      setLoading(false)
    }
  };

  return (
    <div className="flex flex-col flex-1">
      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-center text-3xl text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              تسجيل دخول
            </h1>
          </div>
          <div>
            <Form onSubmit={onSubmit}>
              <div className="space-y-6 w-full">
                <Input variant="bordered" radius="sm" size="lg" name="email" placeholder="ادخل البريد الالكتروني" />
                <div>
                  <div className="relative mb-5">
                    <Input
                      variant="bordered"
                      radius="sm"
                      size="lg"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="ادخل كلمة المرور"
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute z-30 -translate-y-1/2 cursor-pointer end-4 top-1/2"
                    >
                      {showPassword ? (
                        <EyeIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                      ) : (
                        <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                      )}
                    </span>
                  </div>
                  <Select onClick={refetch} isDisabled={isLoading} name="roleId" variant="bordered" size="sm" label="الصلاحيات">
                    <SelectItem key={1}>{"ADMIN"}</SelectItem>
                    <SelectItem key={2}>{"MANAGER"}</SelectItem>
                    {Permissions?.roles?.map((permition: { id: number; name: string }) => (
                      <SelectItem key={permition.id}>{permition.name}</SelectItem>
                    ))}
                  </Select>
                </div>
                <div>
                  <Button color="primary" isLoading={loading} type="submit" className="w-full" size="lg">
                    تسجيل الدخول
                  </Button>
                </div>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
