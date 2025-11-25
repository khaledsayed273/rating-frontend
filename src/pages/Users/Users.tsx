import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { Button } from "@heroui/button";
import { lazy, Suspense, useEffect, useState } from "react";
import { useDisclosure } from "@heroui/use-disclosure";
import { Select, SelectItem } from "@heroui/select";
import UsersTable from "./components/table/UsersTable";
import { useGetHospitalsQuery, useGetPermissionsQuery, useGetUsersQuery } from "../../store/API";
import { useLocation } from "react-router";
import Loader from "../../router/Loader";
import { Input } from "@heroui/input";
const AddUser = lazy(() => import('./AddUser'))

export default function BasicTables() {
  const [userRoleId, setUserRoleId] = useState<number | null>(null)
  const [hospitalId, setHospitalId] = useState<number | null>(null)
  const { data: Users, isLoading, isSuccess } = useGetUsersQuery({ userRoleId, hospitalId })  
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { data: Permissions, refetch } = useGetPermissionsQuery({})
  const { data: Hospitals, refetch: refetchHospitals } = useGetHospitalsQuery({})
  const roleId = Number(localStorage.getItem("roleId"));
  const location = useLocation();
  const columns = [
    {
      name: "اسم المستخدم",
      key: "fullName",
    },
    {
      name: "الايميل",
      key: "email",
    },
    {
      name: "الهاتف",
      key: "phone",
    },
    {
      name: "المسمى الوظيفي",
      key: "position",
    },
    {
      name: "العنوان",
      key: "address",
    },
    {
      name: "النوع",
      key: "gender",
    },
    {
      name: "الصلاحية",
      key: "role",
    },
  ]

  const [searchType, setSearchType] = useState("fullName");
  const [query, setQuery] = useState("");

  const [users, setUsers] = useState([])

  const handleSearch = (value: string) => {
    setQuery(value);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filteredUsers = Users?.users.filter((user: any) => user[searchType].toLowerCase().includes(value.toLowerCase()));
    setUsers(filteredUsers);
  };

  useEffect(() => {
    if (isSuccess) {
      setUsers(Users?.users)
    }

  }, [isSuccess, Users?.users])

  return (
    <>
      <PageMeta
        key={location.pathname}
        title="المستخدمين | نظام التقييم"
        description="صفحة المستخدمين لنظام التقييم"
      />
      <PageBreadcrumb pageTitle={`المستخدمين`} />
      <div className="flex gap-5 justify-between flex-wrap md:flex-nowrap mb-6 mt-10 items-center">
        <span className="text-sm block">عدد المستخدمين {Users?.users.length} </span>
        <div className={`${(roleId == 1 || roleId == 2) ? "grid md:grid-cols-4 w-full md:w-fit" : "flex md:w-sm w-full"}  gap-5`}>
          <Select
            onClick={refetch}
            size="sm"
            name="roleId"
            variant="bordered"
            label="الصلاحيات"
            className="w-full"
            defaultSelectedKeys={["null"]}
            onChange={(e) => setUserRoleId(Number(e.target.value))}
          >
            <SelectItem key={null}>الكل</SelectItem>
            {roleId === 1 && <SelectItem key={2}>MANAGER</SelectItem>}
            {Permissions?.roles?.map((perm: { id: number; name: string }) => (
              <SelectItem key={perm.id}>{perm.name}</SelectItem>
            ))}
          </Select>
          {(roleId === 1 || roleId === 2) && (
            <Select
              onClick={refetchHospitals}
              size="sm"
              name="hospitalId"
              variant="bordered"
              label="المستشفيات"
              className="w-full md:col-span-2"
              defaultSelectedKeys={["null"]}
              onChange={(e) => setHospitalId(Number(e.target.value))}
            >
              <SelectItem key={null}>الكل</SelectItem>
              {Hospitals?.hospitals?.map((perm: { id: number; name: string }) => (
                <SelectItem key={perm.id}>{perm.name}</SelectItem>
              ))}
            </Select>
          )}

          {(roleId === 1 || roleId === 2 || roleId === 3) &&
            <Button className="w-fit md:w-full " size="md" onPress={onOpen} color="primary" endContent={
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            } variant="solid">
              <span className="hidden md:block">
                اضاقة مستخدم
              </span>
            </Button>
          }
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-4 items-center w-full md:max-w-lg mb-5">
        <Select
          size="sm"
          label="البحث بواسطة"
          variant="bordered"
          defaultSelectedKeys={["fullName"]}
          onChange={(e) => setSearchType(e.target.value)}
          className="flex-1"
        >
          {columns.map((column) => (
            <SelectItem key={column.key}>{column.name}</SelectItem>
          ))}
        </Select>

        <Input
          size="lg"
          variant="bordered"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="بحث"
          className="flex-2"
        />
      </div>

      {/* Users Table */}
      <UsersTable response={users} isLoading={isLoading} />

      {/* Add User Modal */}
      {isOpen && (
        <Suspense fallback={<Loader />}>
          <AddUser isOpen={isOpen} onClose={onClose} />
        </Suspense>
      )}
    </>
  );
}