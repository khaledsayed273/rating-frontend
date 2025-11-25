import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { Button } from "@heroui/button";
import { lazy, Suspense, useEffect, useState } from "react";
import { useDisclosure } from "@heroui/use-disclosure";
import CompetenciesTable from "./components/table/CompetenciesTable";
import { useGetCompetenciesQuery } from "../../store/API";
import { useLocation } from "react-router";
import Loader from "../../router/Loader";
import { Input } from "@heroui/input";
const AddCompetency = lazy(() => import('./AddCompetency'))

export default function BasicTables() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const roleId = Number(localStorage.getItem("roleId"));
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [competencies, setCompetencies] = useState([])
  const { data: Competencies, isLoading, isSuccess } = useGetCompetenciesQuery({})

  const handleSearch = (value: string) => {
    setQuery(value);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filteredCompetencies = Competencies?.competencies.filter((competency: any) => competency.name.toLowerCase().includes(value.toLowerCase()));
    setCompetencies(filteredCompetencies);
  };

  useEffect(() => {
    if (isSuccess) {
      setCompetencies(Competencies?.competencies)
    }
  }, [isSuccess, Competencies?.competencies])

  return (
    <>
      <PageMeta
        key={location.pathname}
        title="الجدارات | نظام التقييم"
        description="صفحة الجدارات لنظام التقييم"
      />
      <PageBreadcrumb pageTitle={`الجدارات`} />

      <div className="flex gap-5 justify-between flex-wrap md:flex-nowrap mb-6 mt-10 items-center">
        <span className="text-sm block">عدد الجدارات {Competencies?.competencies?.length}</span>
        <div className="flex justify-end gap-5">
          {(roleId === 1 || roleId === 2 || roleId === 3) &&
            <Button  onPress={onOpen} color="primary" endContent={
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            } variant="solid">
              <span className="hidden sm:block">اضاقة جدارة</span>
            </Button>
          }
        </div>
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

      {/* Competencies Table */}
      <CompetenciesTable response={competencies} isLoading={isLoading} />

      {/* Add Competency Modal */}
      {isOpen && (
        <Suspense fallback={<Loader />}>
          <AddCompetency isOpen={isOpen} onClose={onClose} />
        </Suspense>
      )}
    </>
  );
}
