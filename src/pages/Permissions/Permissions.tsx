import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { Button } from "@heroui/button";
import { lazy, Suspense, useEffect, useState } from "react";
import { useDisclosure } from "@heroui/use-disclosure";
import PermissionsTable from "./components/table/PermissionsTable";
import { useGetPermissionsQuery } from "../../store/API";
import { useLocation } from "react-router";
import Loader from "../../router/Loader";
import { Input } from "@heroui/input";
const AddPermission = lazy(() => import('./AddPermission'))
export default function BasicTables() {
  const { data: Permissions, isLoading , isSuccess } = useGetPermissionsQuery({})
  const { isOpen, onOpen, onClose } = useDisclosure();
  const location = useLocation();

  const [query, setQuery] = useState("");

  const [permissions, setPermissions] = useState([])

  const handleSearch = (value: string) => {
    setQuery(value);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filteredCompetencies = Permissions?.roles.filter((permission: any) => permission.name.toLowerCase().includes(value.toLowerCase()));
    setPermissions(filteredCompetencies);
  };

  useEffect(() => {
    if (isSuccess) {
      setPermissions(Permissions?.roles)
    }

  }, [isSuccess, Permissions?.roles])

  return (
    <>
      <PageMeta
        key={location.pathname}
        title="الصلاحيات | نظام التقييم"
        description="صفحة الصلاحيات لنظام التقييم"
      />
      <PageBreadcrumb pageTitle="الصلاحيات" />

      <div className="flex gap-5 justify-between flex-wrap mb-6 mt-10 items-center">
        <span className="text-sm  block">عدد الصلاحيات {Permissions?.roles.length} </span>
        <Button onPress={onOpen} color="primary" endContent={
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        } variant="solid">
          اضاقة صلاحية
        </Button>
      </div>

      <div className="mb-5 max-w-sm">
        <Input
          size="md"
          variant="bordered"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="بحث"
        />
      </div>

      {/* Permissions Table */}
      <PermissionsTable response={permissions} isLoading={isLoading} />

      {/* Add Permission Modal */}
      {isOpen && (
        <Suspense fallback={<Loader />}>
          <AddPermission isOpen={isOpen} onClose={onClose} />
        </Suspense>
      )}
    </>
  );
}
