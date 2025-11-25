import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/table";
import { Spinner } from "@heroui/spinner";
import { useDisclosure } from "@heroui/use-disclosure";
import { Suspense, useState } from "react";
import { lazy } from 'react'
import EditIcon from "../../../../icons/EditIcon";
import DeleteIcon from "../../../../icons/DeleteIcon";
import { Tooltip } from "@heroui/tooltip";
import Loader from "../../../../router/Loader";
const DeletePermission = lazy(() => import('./deletePermission'))
const EditPermission = lazy(() => import('./EditPermission'))

interface PermissionItem {
  id: number;
  name: string;
  editor: boolean;
  createdAt: string;
  updatedAt: string;
}

interface PermissionsTableProps {
  response: PermissionItem[]
  isLoading: boolean
}

export default function PermissionsTable({ response, isLoading }: PermissionsTableProps) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isOpen: isOpenEdit, onOpen: onOpenEdit, onClose: onCloseEdit } = useDisclosure();
  const [id, setId] = useState<number | null>(null)

  const handleDeletePermission = ({ idPrams }: { idPrams: number }) => {
    onOpen()
    setId(idPrams)
  }

  const handleEditPermission = ({ idPrams }: { idPrams: number }) => {
    if (idPrams === id) {
      onOpenEdit();
      return;
    }
    setId(idPrams)
    onOpenEdit()
  }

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
        aria-label="Permissions table"
        maxTableHeight={600}
        rowHeight={50}
      >
        <TableHeader>
          <TableColumn>#</TableColumn>
          <TableColumn>اسم الصلاحية</TableColumn>
          <TableColumn>مطور</TableColumn>
          <TableColumn>تاريخ الاضافة</TableColumn>
          <TableColumn>تاريخ التعديل</TableColumn>
          <TableColumn >الاوامر</TableColumn>
        </TableHeader>
        <TableBody
          emptyContent={"لا يوجد صلاحيات"}
          isLoading={isLoading}
          loadingContent={<Spinner />}
        >
          {
            response?.map((item: {
              id: number;
              name: string;
              editor: boolean;
              createdAt: string;
              updatedAt: string;
            }, index: number) => (
              <TableRow key={item.id}>
                <TableCell>
                  {index + 1}
                </TableCell>
                <TableCell>
                  {item.name}
                </TableCell>
                <TableCell>
                  {item.editor === true ? "نعم" : "لا"}
                </TableCell>
                <TableCell> <span className="text-nowrap">{new Date(item.createdAt).toLocaleString('en-GB')}</span></TableCell>
                <TableCell> <span className="text-nowrap">{new Date(item.updatedAt).toLocaleString('en-GB')}</span></TableCell>
                <TableCell>
                  <div className="relative flex items-center gap-3">
                    <Tooltip content="تعديل">
                      <span onClick={() => handleEditPermission({ idPrams: item.id })} className="text-lg text-default-400 cursor-pointer active:opacity-50">
                        <EditIcon />
                      </span>
                    </Tooltip>
                    {item.id !== 3 && (
                      <Tooltip color="danger" content="حذف">
                        <span onClick={() => handleDeletePermission({ idPrams: item.id })} className="text-lg text-danger cursor-pointer active:opacity-50">
                          <DeleteIcon />
                        </span>
                      </Tooltip>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>

      {isOpen && (
        <Suspense fallback={<Loader />}>
          <DeletePermission
            id={id}
            setId={setId}
            isOpen={isOpen}
            onClose={onClose}
          />
        </Suspense>
      )}

      {isOpenEdit && (
        <Suspense fallback={<Loader />}>
          <EditPermission
            id={id}
            setId={setId}
            isOpen={isOpenEdit}
            onClose={onCloseEdit}
          />
        </Suspense>
      )}
    </>
  );
}
