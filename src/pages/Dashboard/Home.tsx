import { Button } from "@heroui/button";
import { Suspense, useState } from "react";
import Loader from "../../router/Loader";
import { useDisclosure } from "@heroui/use-disclosure";
import AddHospital from "./components/AddHospital";
import { useGetHospitalsQuery } from "../../store/API";
import DeleteHospital from "./components/DeleteHospital";
import EditHospital from "./components/EditHospital";

type Hospital = {
  id: number;
  name: string;
  description: string;
}

export default function Home() {
  const { isOpen: isOpenAdd, onOpen: onOpenAdd, onClose: onCloseAdd } = useDisclosure();
  const { isOpen: isOpenDelete, onOpen: onOpenDelete, onClose: onCloseDelete } = useDisclosure();
  const { isOpen: isOpenEdit, onOpen: onOpenEdit, onClose: onCloseEdit } = useDisclosure();
  const { data, isSuccess } = useGetHospitalsQuery({})
  const [hospitalId, setHospitalId] = useState(null as number | null);

  return (
    <main>
      {isOpenAdd && (
        <Suspense fallback={<Loader />}>
          <AddHospital isOpen={isOpenAdd} onClose={onCloseAdd} />
        </Suspense>
      )}
      {isOpenDelete && (
        <Suspense fallback={<Loader />}>
          <DeleteHospital isOpen={isOpenDelete} onClose={onCloseDelete} id={hospitalId} />
        </Suspense>
      )}
      {isOpenEdit && (
        <Suspense fallback={<Loader />}>
          <EditHospital isOpen={isOpenEdit} onClose={onCloseEdit} id={hospitalId} />
        </Suspense>
      )}
      <div className="flex gap-5 justify-between flex-wrap mb-10 items-center">
        <h1 className="text-xl font-semibold">المستشفيات</h1>
        <Button onPress={onOpenAdd} color="primary" endContent={
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        } variant="solid">
          اضاقة مستشفي
        </Button>
      </div>

      {isSuccess && (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 md:gap-6">
          {data.hospitals.map((hospital: Hospital) => (
            <div key={hospital.id} className="bg-white dark:bg-[#0e1527] p-3 md:p-6 border border-gray-200 dark:border-gray-800 rounded-2xl">
              <div className="flex justify-end gap-4">
                <button className="text-emerald-400 hover:text-emerald-600" onClick={() => { onOpenEdit(); setHospitalId(hospital.id) }}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                  </svg>
                </button>
                <button className="text-red-500 hover:text-red-600" onClick={() => { setHospitalId(hospital.id); onOpenDelete() }}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                  </svg>
                </button>

              </div>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819" />
              </svg>
              <h3 className="my-4 font-semibold">{hospital.name}</h3>
              <p className="text-sm">{hospital.description}</p>
            </div>
          ))}
        </div>
      )}
    </main>

  );
}
