/* eslint-disable @typescript-eslint/no-explicit-any */
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/table";
import { Spinner } from "@heroui/spinner";
import { useDisclosure } from "@heroui/use-disclosure";
import { Suspense, useState } from "react";
import { lazy } from 'react'
import EditIcon from "../../../../icons/EditIcon";
import DeleteIcon from "../../../../icons/DeleteIcon";
import { Tooltip } from "@heroui/tooltip";
import { useGetBehaviorsQuery } from "../../../../store/API";
import Loader from "../../../../router/Loader";
const Scores = lazy(() => import('./Scores/Scores'))
const AddBehavior = lazy(() => import('./Behaviors/AddBehavior'))
const DeleteCompetency = lazy(() => import('./deleteCompetency'))
const EditCompetency = lazy(() => import('./EditCompetency'))
const DeleteBehavior = lazy(() => import('./Behaviors/deleteBehavior'))
const EditBehavior = lazy(() => import('./Behaviors/EditBehavior'))

interface CompetencyItem {
  id: number;
  name: string;
  role: any;
  group: any;
  createdAt: string;
  updatedAt: string;
}

interface BehaviorItem {
  id: number;
  title: string;
  note: string;
  score: number;
  scores?: any;
  createdAt: string;
  updatedAt: string;
}

interface CompetenciesTableProps {
  response: CompetencyItem[]
  isLoading: boolean
}

export default function CompetenciesTable({ response, isLoading }: CompetenciesTableProps) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isOpen: isOpenBehavior, onOpen: onOpenBehavior, onClose: onCloseBehavior } = useDisclosure();
  const { isOpen: isOpenScore, onOpen: onOpenScore, onClose: onCloseScore } = useDisclosure();
  const { isOpen: isOpenEdit, onOpen: onOpenEdit, onClose: onCloseEdit } = useDisclosure();
  const { isOpen: isOpenEditBehavior, onOpen: onOpenEditBehavior, onClose: onCloseEditBehavior } = useDisclosure();
  const { isOpen: isOpenDeleteBehavior, onOpen: onOpenDeleteBehavior, onClose: onCloseDeleteBehavior } = useDisclosure();

  const [behaviorId, setBehaviorId] = useState<number | null>(null)
  const [competencyId, setCompetencyId] = useState<number | null>(null)

  const { data: behaviorsData, isSuccess: isSuccessBehaviors, isFetching: isFetchBehaviors } =
    useGetBehaviorsQuery(competencyId, {
      skip: competencyId === null,
    });

  const handleAddBehavior = (id: number) => {
    onOpenBehavior()
    setCompetencyId(id)
  }

  const handleAddScore = (id: number) => {
    onOpenScore()
    setBehaviorId(id)
  }

  const handleDeleteCompetency = ({ idPrams }: { idPrams: number }) => {
    onOpen()
    setCompetencyId(idPrams)
  }

  const handleDeleteBehavior = ({ idPrams }: { idPrams: number }) => {
    onOpenDeleteBehavior()
    setBehaviorId(idPrams)
  }

  const handleEditCompetency = (Id: number) => {
    if (Id === competencyId) {
      onOpenEdit();
      return;
    }
    setCompetencyId(Id)
    onOpenEdit()
  }

  const handleEditBehavior = (Id: number) => {
    if (Id === behaviorId) {
      onOpenEditBehavior();
      return;
    }
    setBehaviorId(Id)
    onOpenEditBehavior()
  }

  const toggleExpand = async (rowId: number) => {
    if (rowId === competencyId) {
      setCompetencyId(null);
      return;
    }
    setCompetencyId(rowId);
  };

  return (
    <>
      <Table
        classNames={{
          wrapper: "p-0 dark:bg-darkColor/40",
          th: "p-4 rounded-none dark:bg-darkColor",
          td: "dark:bg-darkColor/70",
        }}
        isStriped
        isVirtualized
        aria-label="Users table"
        maxTableHeight={600}
        rowHeight={50}
      >
        <TableHeader>
          <TableColumn className="font-bold" children={undefined}></TableColumn>
          <TableColumn className="font-bold">#</TableColumn>
          <TableColumn className="font-bold">اسم الجدارة</TableColumn>
          <TableColumn className="font-bold">الصلاحية</TableColumn>
          <TableColumn className="font-bold">القسم</TableColumn>
          <TableColumn className="font-bold">تاريخ الانشاء</TableColumn>
          <TableColumn className="font-bold">تاريخ التعديل</TableColumn>
          <TableColumn className="font-bold text-center">الاوامر</TableColumn>
        </TableHeader>
        <TableBody
          emptyContent={"لا يوجد جدارات"}
          isLoading={isLoading}
          loadingContent={<Spinner />}
        >
          {response?.map((item: CompetencyItem, index: number) => (
            <>
              <TableRow key={item.id}>
                <TableCell>
                  <button
                    onClick={() => toggleExpand(item.id)}
                    className="text-gray-500 hover:text-gray-800 transition"
                  >
                    {competencyId === item.id ? (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                      </svg>
                    )}
                  </button>
                </TableCell>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item?.role?.name}</TableCell>
                <TableCell>{item?.group?.name}</TableCell>
                <TableCell> <span className="text-nowrap">{new Date(item.createdAt).toLocaleString('en-GB')}</span></TableCell>
                <TableCell> <span className="text-nowrap">{new Date(item.updatedAt).toLocaleString('en-GB')}</span></TableCell>
                <TableCell>
                  <div className="flex justify-center items-center gap-3">
                    <Tooltip content="اضافة سلوك">
                      <span onClick={() => handleAddBehavior(item.id)} className="text-lg text-default-400 cursor-pointer active:opacity-50">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                      </span>
                    </Tooltip>
                    <Tooltip content="تعديل">
                      <span
                        onClick={() => handleEditCompetency(item.id)}
                        className="text-lg text-default-400 cursor-pointer active:opacity-50"
                      >
                        <EditIcon />
                      </span>
                    </Tooltip>
                    <Tooltip color="danger" content="حذف">
                      <span
                        onClick={() => handleDeleteCompetency({ idPrams: item.id })}
                        className="text-lg text-danger cursor-pointer active:opacity-50"
                      >
                        <DeleteIcon />
                      </span>
                    </Tooltip>
                  </div>
                </TableCell>
              </TableRow>

              {competencyId === item.id && (
                <TableRow>
                  <TableCell className="p-0" colSpan={8}>
                    {isFetchBehaviors ? (
                      <div className="flex justify-center">
                        <Spinner className="mx-auto" />
                      </div>
                    ) : (
                      isSuccessBehaviors && (
                        behaviorsData.behaviors?.length === 0 ? (
                          <div className="flex justify-center">
                            <span className="text-gray-500">لا يوجد سلوكيات</span>
                          </div>
                        ) : (
                          <Table
                            aria-label="User details"
                            className="p-0"
                            classNames={{
                              wrapper: "p-0",
                              th: "p-3 bg-gray-100 dark:bg-darkColor",
                              td: "p-3 dark:bg-darkColor/60",
                            }}
                          >
                            <TableHeader>
                              <TableColumn children={null}></TableColumn>
                              <TableColumn className="font-bold">#</TableColumn>
                              <TableColumn children={null}></TableColumn>
                              <TableColumn>اسم السلوك</TableColumn>
                              <TableColumn>الدرجة</TableColumn>
                              <TableColumn>متعدد الدرجات</TableColumn>
                              <TableColumn>ملاحظة</TableColumn>
                              <TableColumn className="font-bold text-center">الاوامر</TableColumn>
                            </TableHeader>
                            <TableBody>
                              {behaviorsData.behaviors?.map((behavior: BehaviorItem, inx: number) => (
                                <TableRow>
                                  <TableCell children={null}></TableCell>
                                  <TableCell>{inx + 1}</TableCell>
                                  <TableCell children={null}></TableCell>
                                  <TableCell>{behavior.title}</TableCell>
                                  <TableCell>{behavior?.score}</TableCell>
                                  <TableCell>{behavior?.scores ? "نعم" : "لا"}</TableCell>
                                  <TableCell>{behavior.note}</TableCell>
                                  <TableCell>
                                    <div className="flex justify-center items-center gap-3">
                                      <Tooltip content="نسبة">
                                        <span
                                          onClick={() => handleAddScore(behavior.id)}
                                          className="text-lg text-default-400 cursor-pointer active:opacity-50"
                                        >
                                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="m8.99 14.993 6-6m6 3.001c0 1.268-.63 2.39-1.593 3.069a3.746 3.746 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043 3.745 3.745 0 0 1-3.068 1.593c-1.268 0-2.39-.63-3.068-1.593a3.745 3.745 0 0 1-3.296-1.043 3.746 3.746 0 0 1-1.043-3.297 3.746 3.746 0 0 1-1.593-3.068c0-1.268.63-2.39 1.593-3.068a3.746 3.746 0 0 1 1.043-3.297 3.745 3.745 0 0 1 3.296-1.042 3.745 3.745 0 0 1 3.068-1.594c1.268 0 2.39.63 3.068 1.593a3.745 3.745 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.297 3.746 3.746 0 0 1 1.593 3.068ZM9.74 9.743h.008v.007H9.74v-.007Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm4.125 4.5h.008v.008h-.008v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                                          </svg>
                                        </span>
                                      </Tooltip>
                                      <Tooltip content="تعديل">
                                        <span
                                          onClick={() => handleEditBehavior(behavior.id)}
                                          className="text-lg text-default-400 cursor-pointer active:opacity-50"
                                        >
                                          <EditIcon />
                                        </span>
                                      </Tooltip>
                                      <Tooltip color="danger" content="حذف">
                                        <span
                                          onClick={() => handleDeleteBehavior({ idPrams: behavior.id })}
                                          className="text-lg text-danger cursor-pointer active:opacity-50"
                                        >
                                          <DeleteIcon />
                                        </span>
                                      </Tooltip>
                                    </div>
                                  </TableCell>
                                </TableRow>
                              )
                              )}
                            </TableBody>
                          </Table>
                        )
                      )
                    )}
                  </TableCell>
                </TableRow>
              )}
            </>
          ))}
        </TableBody>
      </Table>

      {isOpen && (
        <Suspense fallback={<Loader />}>
          <DeleteCompetency
            competencyId={competencyId}
            setCompetencyId={setCompetencyId}
            isOpen={isOpen}
            onClose={onClose}
          />
        </Suspense>
      )}

      {/* Add Behavior Modal */}
      {isOpenBehavior && (
        <Suspense fallback={<Loader />}>
          <AddBehavior
            isOpen={isOpenBehavior}
            competencyId={competencyId}
            onClose={onCloseBehavior}
          />
        </Suspense>
      )}

      {isOpenEdit && (
        <Suspense fallback={<Loader />}>
          <EditCompetency
            isOpen={isOpenEdit}
            onClose={onCloseEdit}
            competencyId={competencyId}
            setCompetencyId={setCompetencyId}
          />
        </Suspense>
      )}

      {isOpenEditBehavior && (
        <Suspense fallback={<Loader />}>
          <EditBehavior
            isOpen={isOpenEditBehavior}
            onClose={onCloseEditBehavior}
            behaviorId={behaviorId}
            setBehaviorId={setBehaviorId}
          />
        </Suspense>
      )}

      {isOpenDeleteBehavior && (
        <Suspense fallback={<Loader />}>
          <DeleteBehavior
            behaviorId={behaviorId}
            setBehaviorId={setBehaviorId}
            isOpen={isOpenDeleteBehavior}
            onClose={onCloseDeleteBehavior}
          />
        </Suspense>
      )}

      {isOpenScore && (
        <Suspense fallback={<Loader />}>
          <Scores
            isOpen={isOpenScore}
            onClose={onCloseScore}
            behaviorId={behaviorId}
          />
        </Suspense>
      )}
    </>
  );
}
