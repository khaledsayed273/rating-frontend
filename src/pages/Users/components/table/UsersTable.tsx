/* eslint-disable @typescript-eslint/no-explicit-any */
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/table";
import { Spinner } from "@heroui/spinner";
import { useDisclosure } from "@heroui/use-disclosure";
import { Suspense, useState } from "react";
import { lazy } from 'react'
import EditIcon from "../../../../icons/EditIcon";
import DeleteIcon from "../../../../icons/DeleteIcon";
import { Tooltip } from "@heroui/tooltip";
import EyeIcon from "../../../../icons/EyeIcon";
import { Link } from "react-router";
import Loader from "../../../../router/Loader";
const DeleteUser = lazy(() => import('./deleteUser'));
const EditUser = lazy(() => import('./EditUser'));

interface UserItem {
  id: number;
  fullName: string;
  email: string;
  hospital: any;
  phone: string;
  position: string;
  address: string;
  gender: string;
  role: any;
  createdAt: string;
  updatedAt: string;
}

interface UsersTableProps {
  response: UserItem[]
  isLoading: boolean
}

export default function UsersTable({ response, isLoading }: UsersTableProps) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isOpen: isOpenEdit, onOpen: onOpenEdit, onClose: onCloseEdit } = useDisclosure();
  const [id, setId] = useState<number | null>(null)
  const roleId = Number(localStorage.getItem("roleId"));

  const handleDeleteUser = (idPrams: number) => {
    onOpen()
    setId(idPrams)
  }

  const handleEditUser = (userId: number) => {
    if (userId === id) {
      onOpenEdit();
      return;
    }
    setId(userId)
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
        aria-label="Users table"
        maxTableHeight={600}
        rowHeight={50}
      >
        <TableHeader>
          <TableColumn className="font-bold">#</TableColumn>
          <TableColumn className="font-bold">اسم المستخدم</TableColumn>
          <TableColumn className="font-bold">الايميل</TableColumn>
          <TableColumn className="font-bold">المستشفي</TableColumn>
          <TableColumn className="font-bold">الهاتف</TableColumn>
          <TableColumn className="font-bold">المسمي الوظيفي</TableColumn>
          <TableColumn className="font-bold">العنوان</TableColumn>
          <TableColumn className="font-bold">النوع</TableColumn>
          <TableColumn className="font-bold">الصلاحية</TableColumn>
          <TableColumn className="font-bold text-center">الاوامر</TableColumn>
        </TableHeader>
        <TableBody
          emptyContent={"لا يوجد مستخدمين"}
          isLoading={isLoading}
          loadingContent={<Spinner />}
        >
          {
            response?.map((item: UserItem, index: number) => (
              <TableRow key={item.id}>
                <TableCell>
                  {index + 1}
                </TableCell>
                <TableCell>
                  {item?.fullName}
                </TableCell>
                <TableCell>
                  {item?.email}
                </TableCell>
                <TableCell>
                  {item?.hospital?.name}
                </TableCell>
                <TableCell>
                  {item.phone}
                </TableCell>
                <TableCell>
                  {item.position}
                </TableCell>
                <TableCell>
                  <span className="text-nowrap">
                    {item.address}
                  </span>
                </TableCell>
                <TableCell>
                  {item.gender}
                </TableCell>
                <TableCell>
                  {item.role?.name}
                </TableCell>
                <TableCell>
                  <div className="relative flex justify-center items-center gap-3">
                    <Tooltip content="تفاصيل">
                      <Link to={`${item.id}`} className="text-lg text-default-400">
                        <EyeIcon />
                      </Link>
                    </Tooltip>
                    {(roleId === 1 || roleId === 2 || roleId === 3) && (
                      <>
                        <Tooltip content="تعديل">
                          <span onClick={() => handleEditUser(item.id)} className="text-lg text-default-400 cursor-pointer active:opacity-50">
                            <EditIcon />
                          </span>
                        </Tooltip>
                        <Tooltip color="danger" content="حذف">
                          <span onClick={() => handleDeleteUser(item.id)} className="text-lg text-danger cursor-pointer active:opacity-50">
                            <DeleteIcon />
                          </span>
                        </Tooltip>
                      </>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>


      {isOpen && (
        <Suspense fallback={<Loader />}>
          <DeleteUser
            id={id}
            setId={setId}
            isOpen={isOpen}
            onClose={onClose}
          />
        </Suspense>
      )}

      {isOpenEdit && (
        <Suspense fallback={<Loader />}>
          <EditUser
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